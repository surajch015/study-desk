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
	assert.match(html, /Import from your college/);
	assert.match(html, /Paste copied table data/);
	assert.match(html, /Browser-only/);
	assert.doesNotMatch(html, /IMSEC ERP connection|id="erp-file"|Choose ERP CSV/);
	assert.match(html, /Canceled \(not counted\)/);
	assert.doesNotMatch(html, /<script[^>]+src=/i);
	assert.doesNotMatch(html, /googlesyndication|adsbygoogle|google-analytics/i);
	assert.ok(script, "the page should include its local application script");
	assert.doesNotThrow(() => new Function(script[1]), "the application script should parse");
	assert.doesNotMatch(script[1], /\bfetch\s*\(/, "browser-side imports should not send data to a service");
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
