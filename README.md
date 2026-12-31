# StudyDesk Student Planner

StudyDesk is a standalone Cloudflare Worker app for one student's courses, lecture attendance, assignments, and exam schedule.

## Features

- Create courses with an editable attendance target (75% by default).
- Record lectures as attended, absent, or canceled. Attendance is attended lectures divided by held lectures; canceled lectures are excluded.
- Add, edit, and remove assignments, including due date, priority, status, and a short note.
- Add, edit, and remove exam dates, times, locations, and course links.
- Review due-soon assignments, upcoming exams, and overall/per-course attendance.
- Paste course lists, attendance summaries, or lecture logs copied from a college portal; review parsed rows before importing.
- Export and import a JSON backup; clear all locally saved records.

## Import from a college portal

There is no shared ERP standard that lets one website securely sign in to every college. StudyDesk does not collect college passwords or scrape signed-in portal pages. Instead, students can copy a table from their portal and paste it into StudyDesk; parsing, preview, and saving happen in their browser, and no data file is uploaded.

The pasted table needs a header row and can use tabs, commas, or semicolons:

| Data | Required columns | Optional columns |
|---|---|---|
| Course list | Course, Subject, Class, or Module | Attendance Target, Target, or Threshold |
| Attendance summary | Course and Attended/Present, plus Total Lectures or Absent | Attendance Target |
| Lecture log | Course, Date, and Status | Attendance Target |

Common statuses include Present/P, Absent/A, and Canceled. Dates can be `YYYY-MM-DD` or `DD/MM/YYYY`. Preview the detected rows before confirming. Re-importing the same lecture log adds duplicate lecture records, so do not import the same log twice. An attendance-summary import replaces the summary totals for matching courses; those totals are combined with manually recorded lectures. Export a backup before large imports.

Automatic, one-click connection to a specific institution would require that college or its ERP vendor to provide a supported read-only API and authorization flow. Support must be verified separately for each institution; the paste importer is the cross-college option available now.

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
