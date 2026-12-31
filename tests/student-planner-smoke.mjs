import test from "node:test";
import assert from "node:assert/strict";
import worker, { calculateAttendance, parsePastedAttendance } from "../worker.mjs";

function makeRequest(path, { method = "GET" } = {}) {
	return new Request(`https://study.example${path}`, { method });
}

test("serves the standalone planner with browser-only privacy and backup controls", async () => {
	const response = await worker.fetch(makeRequest("/"), {});
	const html = await response.text();
	const script = html.match(/<script>([\s\S]*?)<\/script>/);
	assert.equal(response.status, 200);
	assert.match(response.headers.get("content-type"), /text\/html/);
	assert.match(response.headers.get("content-security-policy"), /connect-src 'none'/);
	assert.match(html, /StudyDesk/);
	assert.match(html, /Created by Suraj Chaudhary/);
	assert.match(html, /localStorage/);
	assert.match(html, /Export backup/);
	assert.match(html, /Import backup/);
	assert.match(html, /Import your records/);
	assert.match(html, /Paste copied table data/);
	assert.match(html, /Browser-only/);
	assert.doesNotMatch(html, /ERP|IMSEC|college portal|student portal|erpImports/i);
	assert.match(html, /href="\/privacy"/);
	assert.match(html, /Canceled \(not counted\)/);
	assert.doesNotMatch(html, /<script[^>]+src=/i);
	assert.doesNotMatch(html, /googlesyndication|adsbygoogle|google-analytics/i);
	assert.ok(script, "the page should include its local application script");
	assert.doesNotThrow(() => new Function(script[1]), "the application script should parse");
	assert.doesNotMatch(script[1], /\bfetch\s*\(/, "browser-side imports should not send data to a service");
});

test("serves a privacy disclosure page without third-party scripts", async () => {
	const response = await worker.fetch(makeRequest("/privacy"), {});
	const html = await response.text();
	assert.equal(response.status, 200);
	assert.match(html, /Google's advertising code runs/);
	assert.match(html, /eligible consent flow/);
	assert.match(response.headers.get("content-security-policy"), /default-src 'none'/);
	assert.doesNotMatch(html, /<script/i);
});

test("adds AdSense code and ads.txt only when valid Worker configuration enables it", async () => {
	const env = {
		ADSENSE_ENABLED: "true",
		ADSENSE_CLIENT_ID: "ca-pub-1234567890123456",
		ADSENSE_SLOT_ID: "1234567890",
	};
	const page = await worker.fetch(makeRequest("/"), env);
	const html = await page.text();
	assert.equal(page.status, 200);
	assert.match(html, /pagead2\.googlesyndication\.com\/pagead\/js\/adsbygoogle\.js\?client=ca-pub-1234567890123456/);
	assert.match(html, /data-ad-slot="1234567890"/);
	assert.match(html, /aria-label="Advertisement"/);
	const csp = page.headers.get("content-security-policy");
	assert.match(csp, /'strict-dynamic'/);
	const nonce = csp.match(/script-src 'nonce-([0-9a-f]{32})'/)?.[1];
	assert.ok(nonce, "the ad-enabled page should use a per-response script nonce");
	const scriptTags = html.match(/<script\b[^>]*>/g) || [];
	assert.ok(scriptTags.length >= 3);
	assert.ok(scriptTags.every((tag) => tag.includes(`nonce="${nonce}"`)));

	const adsTxt = await worker.fetch(makeRequest("/ads.txt"), env);
	assert.equal(adsTxt.status, 200);
	assert.equal(await adsTxt.text(), "google.com, pub-1234567890123456, DIRECT, f08c47fec0942fa0\n");

	const disabledAdsTxt = await worker.fetch(makeRequest("/ads.txt"), {});
	assert.equal(disabledAdsTxt.status, 404);
});

test("reports invalid AdSense configuration instead of silently enabling incomplete ads", async () => {
	const response = await worker.fetch(makeRequest("/"), { ADSENSE_ENABLED: "true" });
	assert.equal(response.status, 503);
	assert.match(await response.text(), /ADSENSE_CLIENT_ID and ADSENSE_SLOT_ID/);
});

test("parses pasted course lists, attendance summaries, and lecture logs", () => {
	assert.deepEqual(parsePastedAttendance(
		"Subject\tTarget\tTotal Classes\tPresent\tAbsent\r\n\"Biology, Cell Studies\"\t80%\t10\t8\t2\r\n",
	), {
		type: "summary",
		rows: [{ name: "Biology, Cell Studies", threshold: 80, held: 10, attended: 8 }],
	});
	assert.deepEqual(parsePastedAttendance(
		"Course,Attendance Target\nPhysics,75\nChemistry,80\n",
	), {
		type: "courses",
		rows: [
			{ name: "Physics", threshold: 75 },
			{ name: "Chemistry", threshold: 80 },
		],
	});
	assert.deepEqual(parsePastedAttendance(
		"Class\tLecture Date\tAttendance Status\nPhysics\t31/12/2026\tP\nPhysics\t2026-12-30\tAbsent\n",
	), {
		type: "log",
		rows: [
			{ name: "Physics", threshold: null, date: "2026-12-31", status: "attended" },
			{ name: "Physics", threshold: null, date: "2026-12-30", status: "absent" },
		],
	});
});

test("rejects pasted attendance with inconsistent totals, invalid dates, or unclear headers", () => {
	assert.throws(
		() => parsePastedAttendance("Course,Total Lectures,Attended,Absent\nPhysics,10,8,1\n"),
		/attendance totals must agree/,
	);
	assert.throws(
		() => parsePastedAttendance("Course,Date,Status\nPhysics,31\/02\/2026,Present\n"),
		/Date is not valid/,
	);
	assert.throws(
		() => parsePastedAttendance("Department,Value\nPhysics,10\n"),
		/Course, Subject, Class, or Module column is required/,
	);
	assert.throws(
		() => parsePastedAttendance("Course,Attended,Absent\nPhysics,8,\n"),
		/provide Total Lectures or an Absent count/,
	);
	assert.throws(
		() => parsePastedAttendance("Course,Date,Attended\nPhysics,2026-12-31,8\n"),
		/need both Date and Status columns/,
	);
});

test("calculates attendance from held lectures and excludes canceled lectures", () => {
	assert.deepEqual(calculateAttendance([]), {
		held: 0,
		attended: 0,
		absent: 0,
		percent: null,
	});
	assert.deepEqual(calculateAttendance([{ status: "attended" }], { held: 9, attended: 6 }), {
		held: 10,
		attended: 7,
		absent: 3,
		percent: 70,
	});
	const stats = calculateAttendance([
		{ status: "attended" },
		{ status: "absent" },
		{ status: "canceled" },
		{ status: "attended" },
	]);
	assert.deepEqual({
		held: stats.held,
		attended: stats.attended,
		absent: stats.absent,
	}, {
		held: 3,
		attended: 2,
		absent: 1,
	});
	assert.ok(Math.abs(stats.percent - (200 / 3)) < 1e-10);
});

test("serves a health check without exposing or accepting student records", async () => {
	const health = await worker.fetch(makeRequest("/health"), {});
	assert.equal(health.status, 200);
	assert.deepEqual(await health.json(), { status: "ok", storage: "browser-only" });

	const api = await worker.fetch(makeRequest("/api/records", { method: "POST" }), {});
	assert.equal(api.status, 404);
	assert.deepEqual(await api.json(), { error: "Not found." });
});
