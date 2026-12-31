import test from "node:test";
import assert from "node:assert/strict";
import worker, { calculateAttendance } from "../worker.mjs";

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
	assert.match(html, /IMSEC ERP connection/);
	assert.match(html, /Live online import is not available/);
	assert.doesNotMatch(html, /id="erp-file"|id="erp-type"|Choose ERP CSV|Import rows/);
	assert.match(html, /Canceled \(not counted\)/);
	assert.doesNotMatch(html, /<script[^>]+src=/i);
	assert.doesNotMatch(html, /googlesyndication|adsbygoogle|google-analytics/i);
	assert.ok(script, "the page should include its local application script");
	assert.doesNotThrow(() => new Function(script[1]), "the application script should parse");
	assert.doesNotMatch(script[1], /\bfetch\s*\(/, "browser-side imports should not send data to a service");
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
