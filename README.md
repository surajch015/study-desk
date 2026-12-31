# StudyDesk Student Planner

StudyDesk is a standalone Cloudflare Worker app for one student's courses, lecture attendance, assignments, and exam schedule.

## Features

- Create courses with an editable attendance target (75% by default).
- Record lectures as attended, absent, or canceled. Attendance is attended lectures divided by held lectures; canceled lectures are excluded.
- Add, edit, and remove assignments, including due date, priority, status, and a short note.
- Add, edit, and remove exam dates, times, locations, and course links.
- Review due-soon assignments, upcoming exams, and overall/per-course attendance.
- Paste course lists, attendance summaries, or lecture logs as text; review parsed rows before importing.
- Export and import a JSON backup; clear all locally saved records.

## Import copied records

Copy a course or attendance table and paste its text into StudyDesk. Parsing, preview, and saving happen in the browser; the importer does not require a file upload or account credentials.

The pasted table needs a header row and can use tabs, commas, or semicolons:

| Data | Required columns | Optional columns |
|---|---|---|
| Course list | Course, Subject, Class, or Module | Attendance Target, Target, or Threshold |
| Attendance summary | Course and Attended/Present, plus Total Lectures or Absent | Attendance Target |
| Lecture log | Course, Date, and Status | Attendance Target |

Common statuses include Present/P, Absent/A, and Canceled. Dates can be `YYYY-MM-DD` or `DD/MM/YYYY`. Preview the detected rows before confirming. Re-importing the same lecture log adds duplicate lecture records, so do not import the same log twice. An attendance-summary import replaces the summary totals for matching courses; those totals are combined with manually recorded lectures. Export a backup before large imports.

## Privacy and limitations

StudyDesk stores records in browser local storage and its Worker has no records API, database, or account system. Changing browsers, devices, or the app's origin does not move the saved records; import an exported backup to restore them. Clearing browser data removes local records. The app is designed for one student's personal use, not shared class rosters or multi-user synchronization.

When AdSense is enabled, Google's advertising script runs in the app page and may use cookies, web beacons, IP addresses, or other identifiers for ad delivery and measurement. Do not enter sensitive information. The `/privacy` page describes the app's current behavior, but the site operator must add applicable contact details and any other site-specific disclosures before launch.

## AdSense

Ad code is disabled unless explicitly configured. After adding a domain you own to AdSense, add these Cloudflare Worker variables:

| Variable | Value |
|---|---|
| `ADSENSE_ENABLED` | `true` |
| `ADSENSE_CLIENT_ID` | Your publisher ID, in the form `ca-pub-...` |
| `ADSENSE_SLOT_ID` | The numeric ID of an ad unit created in AdSense |

With valid values, StudyDesk loads Google's AdSense script, places one responsive ad below the planner, and serves `/ads.txt` using the configured publisher ID. Ad-enabled responses use a per-response nonce-based CSP following [Google's CSP guidance](https://support.google.com/adsense/answer/16283098). Without all three settings, the app stays ad-free and `/ads.txt` is unavailable. The local preview does not set these variables, so it remains ad-free.

Add a custom domain you own to your AdSense account and complete Google's site verification and approval steps before expecting ads to display. Google's guides: [connect a site](https://support.google.com/adsense/answer/7584263), [add a site and configure ads.txt](https://support.google.com/adsense/answer/12169212), and [consent management platform requirements](https://support.google.com/adsense/answer/7670013). Publish the required privacy disclosures and configure an eligible consent flow for visitors in the EEA, UK, or Switzerland. The included privacy page is a starting point, not legal advice; update its contact and site-specific details. Approval and earnings are not guaranteed.

## Deploy

Deploy `worker.mjs` as a separate Cloudflare Worker script named `study-desk`, with its `workers.dev` route enabled. No AI, secrets, KV namespace, or database bindings are required. AdSense values are optional Worker variables. The deployed root serves the app; `GET /health` returns `{"status":"ok","storage":"browser-only"}`. If embedding the app in Blogger, use an HTTPS iframe and adjust its height for the page layout.

## Checks

From the repository root, run:

```powershell
node --test tests\student-planner-smoke.mjs
```
