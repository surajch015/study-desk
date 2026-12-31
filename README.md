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

All records are stored in the browser's local storage. The Worker serves the app but has no records API, database, account system, analytics, or third-party scripts. Changing browsers, devices, or the app's origin does not move the saved records; import an exported backup to restore them. Clearing browser data removes local records. The app is designed for one student's personal use, not shared class rosters or multi-user synchronization. Do not use it on a shared device or enter sensitive information.

The app loads without AdSense or other advertising code. A site/domain may need its own AdSense site submission, privacy disclosures, and Google's approval before ads can be enabled; approval or earnings are not guaranteed.

## Deploy

Deploy `worker.mjs` as a separate Cloudflare Worker script named `study-desk`, with its `workers.dev` route enabled. No AI, secrets, KV namespace, database, or other bindings are required. The deployed root serves the app; `GET /health` returns `{"status":"ok","storage":"browser-only"}`. If embedding the app in Blogger, use an HTTPS iframe and adjust its height for the page layout.

## Checks

From the repository root, run:

```powershell
node --test tests\student-planner-smoke.mjs
```
