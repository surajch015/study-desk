# StudyDesk Student Planner

StudyDesk is a standalone Cloudflare Worker app for one student's courses, lecture attendance, assignments, and exam schedule.

## Features

- Create courses with an editable attendance target (75% by default).
- Record lectures as attended, absent, or canceled. Attendance is attended lectures divided by held lectures; canceled lectures are excluded.
- Add, edit, and remove assignments, including due date, priority, status, and a short note.
- Add, edit, and remove exam dates, times, locations, and course links.
- Review due-soon assignments, upcoming exams, and overall/per-course attendance.
- Export and import a JSON backup; clear all locally saved records.

## IMSEC ERP connectivity

Live online import from IMSEC ERP is currently unsupported. The public [IMSEC ERP portal](https://erp.imsec.ac.in/) presents a sign-in/reset-password page, and the [official college site](https://imsec.ac.in/) links to its student portal; I could not verify an official, supported read-only API or authorization flow from public documentation. StudyDesk does not collect ERP passwords, scrape signed-in pages, or relay student records through a server. Manual entry and StudyDesk JSON backups remain available. A direct connection should only be added if IMSEC or its ERP vendor provides a supported read-only API and authorization method.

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
