const PAGE = String.raw`<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<meta name="description" content="A private, browser-based student planner for courses, assignments, exams, and attendance.">
	<meta name="theme-color" content="#f4f7fb">
	<title>StudyDesk - Student Planner</title>
	<style>
		:root{color-scheme:light;--ink:#17243b;--muted:#66748b;--line:#e2e8f0;--blue:#356cf6;--purple:#7454e8;--green:#168b52;--amber:#9a5b00;--red:#a93227;--surface:#fff;--wash:#f4f7fb}
		*{box-sizing:border-box}
		html{scroll-behavior:smooth}
		body{margin:0;background:linear-gradient(180deg,#f1f5ff 0,#f8faff 360px,#fff 780px);color:var(--ink);font:16px/1.5 Inter,ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
		button,input,select,textarea{font:inherit}
		button,a{touch-action:manipulation}
		a{color:inherit}
		.shell{width:min(1160px,calc(100% - 36px));margin:auto}
		.topbar{min-height:74px;display:flex;align-items:center;justify-content:space-between;gap:18px;border-bottom:1px solid rgba(226,232,240,.9)}
		.brand{display:flex;align-items:center;gap:10px;text-decoration:none;font-weight:850;font-size:19px;letter-spacing:-.04em}
		.brand-mark{width:37px;height:37px;display:grid;place-items:center;border-radius:12px;background:linear-gradient(135deg,var(--blue),var(--purple));color:#fff;font-size:19px}
		.header-actions{display:flex;align-items:center;flex-wrap:wrap;justify-content:flex-end;gap:8px}
		.button,.file-button{border:1px solid #dce4f2;background:#fff;color:#354b70;border-radius:9px;padding:8px 11px;font-size:12px;font-weight:750;cursor:pointer;text-decoration:none}
		.button:hover,.file-button:hover{border-color:#9bb2f4;color:#244fc1}
		.button.danger{color:#963e39}
		.hero{text-align:center;padding:46px 0 25px}
		.eyebrow{display:inline-flex;align-items:center;gap:8px;padding:6px 12px;border:1px solid #e3dfff;border-radius:999px;background:#efedff;color:#4f48b7;font-size:11px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
		.eyebrow-dot{width:7px;height:7px;border-radius:50%;background:var(--purple)}
		h1{margin:16px auto 10px;font-size:clamp(34px,5vw,52px);line-height:1.08;letter-spacing:-.055em}
		.hero p{max-width:700px;margin:0 auto;color:var(--muted)}
		.privacy-banner{margin:0 auto 18px;padding:12px 15px;border:1px solid #d7e5fb;border-radius:11px;background:#f2f7ff;color:#435875;font-size:12px}
		.warning{margin:0 auto 14px;padding:12px 15px;border:1px solid #f1d4a3;border-radius:11px;background:#fff8e9;color:#704d17;font-size:13px}
		.warning.error{border-color:#e9b7b1;background:#fff0ee;color:#a93227}
		.notice{min-height:24px;margin:0 auto 12px;font-size:13px}
		.notice.error{color:var(--red)}
		.notice.success{color:var(--green)}
		nav{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin:0 auto 26px}
		nav a{padding:8px 12px;border:1px solid transparent;border-radius:999px;color:#52637d;font-size:13px;font-weight:700;text-decoration:none}
		nav a:hover,nav a:focus-visible{border-color:#dbe4f3;background:#fff;color:#244fc1}
		.stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px;margin-bottom:26px}
		.stat,.panel,.course-card,.record-card{border:1px solid var(--line);border-radius:16px;background:var(--surface);box-shadow:0 10px 28px rgba(38,57,91,.055)}
		.stat{padding:17px 19px}
		.stat-label{color:var(--muted);font-size:12px;font-weight:700}
		.stat-value{margin-top:5px;font-size:28px;font-weight:850;letter-spacing:-.04em}
		.stat-detail{color:var(--muted);font-size:11px}
		.workspace{display:grid;grid-template-columns:1fr 1fr;gap:18px;align-items:start}
		.panel{padding:21px;margin-bottom:18px;scroll-margin-top:16px}
		.panel.wide{grid-column:1/-1}
		.panel-heading{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;margin-bottom:17px}
		h2{margin:0;font-size:19px;letter-spacing:-.03em}
		h3{margin:0;font-size:15px;letter-spacing:-.02em}
		.panel-heading p,.subtle{margin:4px 0 0;color:var(--muted);font-size:12px}
		.badge{white-space:nowrap;padding:5px 9px;border:1px solid #e6e9f0;border-radius:999px;background:#f8f9fc;color:#68758a;font-size:10px;font-weight:800}
		.form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
		.field{display:block;margin:0 0 12px}
		.field.full{grid-column:1/-1}
		.field span{display:block;margin-bottom:5px;font-size:12px;font-weight:750}
		input,select,textarea{width:100%;border:1px solid #dfe5ef;border-radius:9px;background:#fff;color:var(--ink);padding:10px 11px;font-size:13px;outline:none}
		input:focus,select:focus,textarea:focus{border-color:#829ff9;box-shadow:0 0 0 3px #356cf61b}
		textarea{min-height:76px;resize:vertical}
		.actions{display:flex;align-items:center;flex-wrap:wrap;gap:8px;margin-top:3px}
		.primary{border:0;border-radius:9px;padding:10px 14px;background:linear-gradient(100deg,var(--blue),var(--purple));color:#fff;font-size:13px;font-weight:800;cursor:pointer}
		.secondary{border:1px solid #dce4f2;border-radius:9px;padding:9px 12px;background:#fff;color:#435875;font-size:12px;font-weight:750;cursor:pointer}
		.primary:disabled,.secondary:disabled{opacity:.55;cursor:not-allowed}
		.item-list{display:grid;gap:10px;margin-top:15px}
		.course-card,.record-card{padding:14px 15px;box-shadow:none}
		#import-preview-rows{max-height:260px;overflow:auto;padding-left:22px}
		.course-top,.record-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
		.course-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-top:12px}
		.mini-stat{padding:8px;border-radius:9px;background:#f7f9fd}
		.mini-stat strong{display:block;font-size:14px}
		.mini-stat span{display:block;color:var(--muted);font-size:10px}
		.progress{height:7px;margin-top:11px;overflow:hidden;border-radius:99px;background:#edf0f5}
		.progress span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,#35ad77,#38a2c9)}
		.progress span.low{background:linear-gradient(90deg,#e1a13d,#de6555)}
		.pill{display:inline-block;padding:4px 8px;border-radius:999px;background:#edf2ff;color:#465ba4;font-size:10px;font-weight:800}
		.pill.good{background:#e8f7ef;color:#187449}
		.pill.low{background:#fff1e5;color:#96530b}
		.pill.done{background:#e8f7ef;color:#187449}
		.pill.inprogress{background:#fff4df;color:#88540d}
		.pill.absent{background:#fff0ee;color:#a93227}
		.pill.canceled{background:#f0f2f5;color:#626d7d}
		.record-meta{display:flex;flex-wrap:wrap;gap:7px;margin-top:8px;color:var(--muted);font-size:11px}
		.record-actions{display:flex;gap:6px;flex-shrink:0}
		.small-button{border:1px solid #e0e6f0;border-radius:7px;padding:5px 8px;background:#fff;color:#51627a;font-size:10px;font-weight:750;cursor:pointer}
		.small-button:hover{border-color:#aab9d4}
		.empty{padding:17px;border:1px dashed #dbe3ee;border-radius:11px;color:var(--muted);text-align:center;font-size:12px}
		.help{margin:10px 0 0;color:var(--muted);font-size:11px}
		.footer{margin:15px 0 35px;padding:18px 0;border-top:1px solid var(--line);color:#738097;font-size:11px}
		.footer strong{color:#35435b}
		.footer-links{display:flex;gap:12px;margin-top:8px}
		.ad-slot{margin:18px auto 24px;padding:12px;border:1px solid var(--line);border-radius:12px;background:#fff;text-align:center}
		.ad-label{margin:0 0 8px;color:var(--muted);font-size:10px;font-weight:700;letter-spacing:.08em;text-transform:uppercase}
		[hidden]{display:none!important}
		:focus-visible{outline:3px solid #8da7ff;outline-offset:2px}
		@media(max-width:760px){.workspace{grid-template-columns:1fr}.panel.wide{grid-column:auto}.stats{gap:9px}.stat{padding:13px}.stat-value{font-size:23px}}
		@media(max-width:520px){.shell{width:calc(100% - 24px)}.topbar{align-items:stretch;flex-direction:column;padding:15px 0}.header-actions{max-width:none;width:100%;justify-content:flex-start}.header-actions .button{flex:1 1 auto}.hero{padding:34px 0 20px}.hero p{font-size:14px}.stats{grid-template-columns:1fr}.form-grid{grid-template-columns:1fr}.field.full{grid-column:auto}.panel{padding:16px}.course-stats{gap:5px}.mini-stat{padding:6px}.record-top{flex-direction:column}.record-actions{align-self:flex-end}}
	</style>
	<!--ADSENSE_SCRIPT-->
</head>
<body>
	<div class="shell">
		<header class="topbar">
			<a class="brand" href="#top"><span class="brand-mark" aria-hidden="true">S</span><span>StudyDesk</span></a>
			<div class="header-actions">
				<button class="button" id="export-button" type="button">Export backup</button>
				<button class="button" id="import-button" type="button">Import backup</button>
				<input id="import-file" type="file" accept="application/json,.json" hidden>
				<button class="button danger" id="reset-button" type="button">Reset data</button>
			</div>
		</header>
		<main id="top">
			<section class="hero">
				<span class="eyebrow"><span class="eyebrow-dot"></span> STUDENT PLANNER</span>
				<h1>Your courses, deadlines, exams, and attendance in one place.</h1>
				<p>Plan your workload and keep a clear record of every lecture. Your records stay in this browser; nothing is sent to a server.</p>
			</section>
			<div class="privacy-banner"><strong>Private by design:</strong> data is saved in this browser on this device only. Export backups regularly. Avoid using this planner on a shared device or entering sensitive personal information.</div>
			<div id="storage-warning" class="warning" role="alert" hidden></div>
			<div id="notice" class="notice" role="status" aria-live="polite"></div>
			<nav aria-label="Planner sections">
				<a href="#overview">Overview</a><a href="#import-data">Import data</a><a href="#courses">Courses</a><a href="#attendance">Attendance</a><a href="#assignments">Assignments</a><a href="#exams">Exams</a>
			</nav>
			<section class="stats" id="overview" aria-label="Academic overview">
				<article class="stat"><div class="stat-label">Assignments due in 7 days</div><div class="stat-value" id="stat-assignments">0</div><div class="stat-detail">Incomplete assignments</div></article>
				<article class="stat"><div class="stat-label">Upcoming exams</div><div class="stat-value" id="stat-exams">0</div><div class="stat-detail">Scheduled in the next 30 days</div></article>
				<article class="stat"><div class="stat-label">Overall attendance</div><div class="stat-value" id="stat-attendance">--</div><div class="stat-detail" id="stat-attendance-detail">No lectures recorded</div></article>
			</section>
			<div class="workspace">
				<section class="panel wide" id="import-data">
					<div class="panel-heading"><div><h2>Import your records</h2><p>Paste course and attendance tables to add your records.</p></div><span class="badge">Browser-only</span></div>
					<p class="subtle">Paste copied table text below. It is parsed and saved in this browser; no file upload or account credentials are needed.</p>
					<form id="paste-import-form">
						<label class="field full"><span>Paste copied table data</span><textarea id="import-text" rows="7" maxlength="1000000" required placeholder="Course&#9;Total Lectures&#9;Attended&#9;Absent&#10;Biology 101&#9;20&#9;17&#9;3"></textarea></label>
						<div class="actions"><button class="primary" type="submit">Preview data</button></div>
					</form>
					<p class="help">First row must contain headers. Supported: course lists (Course/Subject), attendance summaries (Course, Total Lectures, Attended/Present, optional Absent), or lecture logs (Course, Date, Status). Paste text only; no file upload is needed. Re-importing a lecture log adds those rows again.</p>
					<div id="import-preview" class="record-card" hidden aria-live="polite">
						<h3 id="import-preview-title"></h3>
						<ul id="import-preview-rows"></ul>
						<div class="actions"><button class="primary" id="confirm-import" type="button">Import records</button><button class="secondary" id="cancel-import" type="button">Cancel</button></div>
					</div>
				</section>
				<section class="panel" id="courses">
					<div class="panel-heading"><div><h2>Courses</h2><p>Set an attendance target for each course.</p></div><span class="badge" id="course-count">0 courses</span></div>
					<form id="course-form">
						<input type="hidden" name="id">
						<div class="form-grid">
							<label class="field"><span>Course name</span><input name="name" maxlength="80" required placeholder="e.g. Biology 101"></label>
							<label class="field"><span>Attendance target (%)</span><input name="threshold" type="number" min="0" max="100" step="1" value="75" required></label>
						</div>
						<div class="actions"><button class="primary" type="submit">Add course</button><button class="secondary" type="button" data-cancel="course" hidden>Cancel edit</button></div>
					</form>
					<div class="item-list" id="course-list"></div>
				</section>
				<section class="panel" id="attendance">
					<div class="panel-heading"><div><h2>Record a lecture</h2><p>Mark each held lecture attended or absent. Canceled lectures are excluded.</p></div></div>
					<form id="lecture-form">
						<input type="hidden" name="id">
						<div class="form-grid">
							<label class="field"><span>Course</span><select name="courseId" required></select></label>
							<label class="field"><span>Date</span><input name="date" type="date" required></label>
							<label class="field full"><span>Attendance</span><select name="status" required><option value="attended">Attended</option><option value="absent">Absent</option><option value="canceled">Canceled (not counted)</option></select></label>
						</div>
						<div class="actions"><button class="primary" type="submit">Record lecture</button><button class="secondary" type="button" data-cancel="lecture" hidden>Cancel edit</button></div>
					</form>
					<p class="help">Attendance = attended lectures / held lectures x 100. Your target can differ by course.</p>
					<div class="item-list" id="attendance-list"></div>
				</section>
				<section class="panel" id="assignments">
					<div class="panel-heading"><div><h2>Assignments</h2><p>Keep due dates and progress in view.</p></div></div>
					<form id="assignment-form">
						<input type="hidden" name="id">
						<div class="form-grid">
							<label class="field full"><span>Assignment</span><input name="title" maxlength="120" required placeholder="e.g. Lab report 2"></label>
							<label class="field"><span>Course (optional)</span><select name="courseId"></select></label>
							<label class="field"><span>Due date</span><input name="dueDate" type="date" required></label>
							<label class="field"><span>Priority</span><select name="priority"><option value="normal">Normal</option><option value="high">High</option><option value="low">Low</option></select></label>
							<label class="field"><span>Status</span><select name="status"><option value="todo">To do</option><option value="inprogress">In progress</option><option value="done">Completed</option></select></label>
							<label class="field full"><span>Notes (optional)</span><textarea name="notes" maxlength="500" placeholder="Add a short reminder"></textarea></label>
						</div>
						<div class="actions"><button class="primary" type="submit">Add assignment</button><button class="secondary" type="button" data-cancel="assignment" hidden>Cancel edit</button></div>
					</form>
					<div class="item-list" id="assignment-list"></div>
				</section>
				<section class="panel" id="exams">
					<div class="panel-heading"><div><h2>Exams</h2><p>Track exam date, time, and location.</p></div></div>
					<form id="exam-form">
						<input type="hidden" name="id">
						<div class="form-grid">
							<label class="field full"><span>Exam name</span><input name="title" maxlength="120" required placeholder="e.g. Biology midterm"></label>
							<label class="field"><span>Course (optional)</span><select name="courseId"></select></label>
							<label class="field"><span>Date</span><input name="date" type="date" required></label>
							<label class="field"><span>Time (optional)</span><input name="time" type="time"></label>
							<label class="field"><span>Room or location (optional)</span><input name="location" maxlength="100" placeholder="Room 204"></label>
						</div>
						<div class="actions"><button class="primary" type="submit">Add exam</button><button class="secondary" type="button" data-cancel="exam" hidden>Cancel edit</button></div>
					</form>
					<div class="item-list" id="exam-list"></div>
				</section>
			</div>
		</main>
		<!--ADSENSE_PLACEMENT-->
		<footer class="footer"><strong>StudyDesk</strong> stores records only in this browser. Clearing browser data or changing devices can remove them; use Export backup to keep a copy. Created by Suraj Chaudhary.<div class="footer-links"><a href="/privacy">Privacy</a></div></footer>
	</div>
	<script>
	(function(){
		"use strict";
		/*ATTENDANCE_CORE*/
		/*IMPORT_CORE*/
		const STORAGE_KEY = "studydesk.records.v1";
		const MAX_FILE_BYTES = 2000000;
		const initialState = function(){return {version:1,courses:[],lectures:[],assignments:[],exams:[]};};
		let state = initialState();
		let storageReadError = false;
		const $ = function(selector){return document.querySelector(selector);};
		const notice = $("#notice");
		const warning = $("#storage-warning");
		const courseForm = $("#course-form");
		const lectureForm = $("#lecture-form");
		const assignmentForm = $("#assignment-form");
		const examForm = $("#exam-form");
		const importForm = $("#paste-import-form");
		const importText = $("#import-text");
		const importPreview = $("#import-preview");
		let pendingImport = null;
		const field = function(form,name){return form.elements.namedItem(name);};
		const safeText = function(value,max){
			if(typeof value!=="string") return "";
			return Array.from(value.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g,"").trim()).slice(0,max).join("");
		};
		const validId = function(value){return typeof value==="string" && /^[A-Za-z0-9_-]{1,100}$/.test(value);};
		const validDate = function(value){
			if(typeof value!=="string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
			const date=new Date(value+"T00:00:00Z");
			return !Number.isNaN(date.getTime()) && date.toISOString().slice(0,10)===value;
		};
		const escapeHtml = function(value){
			return String(value).replace(/[&<>"']/g,function(char){
				return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char];
			});
		};
		const assertRecordId = function(record,ids){
			if(!record || typeof record!=="object" || !validId(record.id) || ids.has(record.id)) throw new Error("The backup contains an invalid or duplicate record ID.");
			ids.add(record.id);
			return record.id;
		};
		const normalizeState = function(input){
			if(!input || typeof input!=="object" || input.version!==1) throw new Error("This backup format is not supported.");
			const keys=["courses","lectures","assignments","exams"];
			for(const key of keys){
				if(!Array.isArray(input[key]) || input[key].length>2000) throw new Error("The backup has an invalid "+key+" list.");
			}
			const allIds=new Set();
			const courses=input.courses.map(function(item){
				assertRecordId(item,allIds);
				const name=safeText(item.name,80);
				const threshold=Number(item.threshold);
				if(item.attendanceSummary!==undefined && (!item.attendanceSummary || typeof item.attendanceSummary!=="object" || Array.isArray(item.attendanceSummary))) throw new Error("A course in the backup is invalid.");
				const summary=item.attendanceSummary||{};
				const held=summary.held===undefined?0:Number(summary.held);
				const attended=summary.attended===undefined?0:Number(summary.attended);
				if(!name || !Number.isFinite(threshold) || threshold<0 || threshold>100 || !Number.isInteger(held) || !Number.isInteger(attended) || held<0 || attended<0 || attended>held || held>100000) throw new Error("A course in the backup is invalid.");
				return {id:item.id,name:name,threshold:threshold,attendanceSummary:{held:held,attended:attended}};
			});
			const courseIds=new Set(courses.map(function(item){return item.id;}));
			const linkedCourse=function(value){return typeof value==="string" && courseIds.has(value)?value:"";};
			const lectures=input.lectures.map(function(item){
				assertRecordId(item,allIds);
				if(!validDate(item.date) || !["attended","absent","canceled"].includes(item.status)) throw new Error("An attendance record in the backup is invalid.");
				return {id:item.id,courseId:linkedCourse(item.courseId),date:item.date,status:item.status};
			});
			const assignments=input.assignments.map(function(item){
				assertRecordId(item,allIds);
				const title=safeText(item.title,120);
				if(!title || !validDate(item.dueDate) || !["todo","inprogress","done"].includes(item.status) || !["low","normal","high"].includes(item.priority)) throw new Error("An assignment in the backup is invalid.");
				return {id:item.id,title:title,courseId:linkedCourse(item.courseId),dueDate:item.dueDate,priority:item.priority,status:item.status,notes:safeText(item.notes,500)};
			});
			const exams=input.exams.map(function(item){
				assertRecordId(item,allIds);
				const title=safeText(item.title,120);
				const time=safeText(item.time,5);
				if(!title || !validDate(item.date) || (time && !/^([01]\d|2[0-3]):[0-5]\d$/.test(time))) throw new Error("An exam in the backup is invalid.");
				return {id:item.id,title:title,courseId:linkedCourse(item.courseId),date:item.date,time:time,location:safeText(item.location,100)};
			});
			return {version:1,courses:courses,lectures:lectures,assignments:assignments,exams:exams};
		};
		const localIsoDate=function(){
			const date=new Date();
			const y=date.getFullYear();
			const m=String(date.getMonth()+1).padStart(2,"0");
			const d=String(date.getDate()).padStart(2,"0");
			return y+"-"+m+"-"+d;
		};
		const makeId=function(){
			if(window.crypto && typeof window.crypto.randomUUID==="function") return window.crypto.randomUUID();
			return "r"+Date.now().toString(36)+Math.random().toString(36).slice(2,12);
		};
		const showNotice=function(message,type){
			notice.textContent=message;
			notice.className="notice"+(type?" "+type:"");
		};
		const cloneState=function(){return JSON.parse(JSON.stringify(state));};
		const commit=function(next,message){
			if(storageReadError){
				showNotice("Saved data could not be read. Import a valid backup or use Reset data before making changes.","error");
				return false;
			}
			try{
				localStorage.setItem(STORAGE_KEY,JSON.stringify(next));
			}catch(error){
				showNotice("Could not save in this browser. Export any available backup and check browser storage settings.","error");
				return false;
			}
			state=next;
			render();
			showNotice(message||"Saved on this device.","success");
			return true;
		};
		const loadState=function(){
			try{
				const saved=localStorage.getItem(STORAGE_KEY);
				if(saved) state=normalizeState(JSON.parse(saved));
			}catch(error){
				storageReadError=true;
				state=initialState();
			}
		};
		const dateLabel=function(value){
			if(!value) return "No date";
			const date=new Date(value+"T12:00:00");
			return new Intl.DateTimeFormat(undefined,{year:"numeric",month:"short",day:"numeric"}).format(date);
		};
		const dateDistance=function(value){
			const target=new Date(value+"T00:00:00");
			const today=new Date();
			today.setHours(0,0,0,0);
			return Math.round((target.getTime()-today.getTime())/86400000);
		};
		const courseName=function(id){
			const course=state.courses.find(function(item){return item.id===id;});
			return course?course.name:"Unassigned";
		};
		const attendanceStats=function(courseId){
			const course=state.courses.find(function(item){return item.id===courseId;});
			return calculateAttendance(state.lectures.filter(function(item){return item.courseId===courseId;}),course?course.attendanceSummary:{held:0,attended:0});
		};
		const populateCourseSelect=function(select,includeUnassigned){
			const previous=select.value;
			select.replaceChildren();
			if(includeUnassigned){
				const option=document.createElement("option");
				option.value="";
				option.textContent="No course";
				select.append(option);
			}
			for(const course of state.courses){
				const option=document.createElement("option");
				option.value=course.id;
				option.textContent=course.name;
				select.append(option);
			}
			if(previous && state.courses.some(function(item){return item.id===previous;})) select.value=previous;
			else if(!includeUnassigned && state.courses.length) select.value=state.courses[0].id;
			select.disabled=state.courses.length===0 && !includeUnassigned;
		};
		const actionButtons=function(id){
			const safeId=escapeHtml(id);
			return '<div class="record-actions"><button class="small-button" type="button" data-action="edit" data-id="'+safeId+'">Edit</button><button class="small-button" type="button" data-action="delete" data-id="'+safeId+'">Delete</button></div>';
		};
		const renderCourses=function(){
			$("#course-count").textContent=state.courses.length+" course"+(state.courses.length===1?"":"s");
			if(!state.courses.length){
				$("#course-list").innerHTML='<div class="empty">Add a course to start tracking attendance.</div>';
				return;
			}
			$("#course-list").innerHTML=state.courses.map(function(course){
				const stats=attendanceStats(course.id);
				const percent=stats.percent===null?null:Math.round(stats.percent*10)/10;
				const isLow=percent!==null && percent<course.threshold;
				const width=percent===null?0:Math.max(0,Math.min(100,percent));
				return '<article class="course-card"><div class="course-top"><div><h3>'+escapeHtml(course.name)+'</h3><p class="subtle">Target: '+escapeHtml(course.threshold)+'%</p></div>'+actionButtons(course.id,"course")+'</div><div class="course-stats"><div class="mini-stat"><strong>'+stats.held+'</strong><span>Lectures held</span></div><div class="mini-stat"><strong>'+stats.attended+'</strong><span>Attended</span></div><div class="mini-stat"><strong>'+stats.absent+'</strong><span>Absent</span></div></div><div class="progress" aria-label="Attendance '+(percent===null?"not calculated":percent+" percent")+'"><span class="'+(isLow?"low":"")+'" style="width:'+width+'%"></span></div><div class="record-meta"><span class="pill '+(isLow?"low":"good")+'">'+(percent===null?"No attendance yet":percent+"% attendance"+(isLow?" - below target":""))+'</span>'+(course.attendanceSummary.held?'<span class="subtle">Includes imported summary</span>':"")+'</div></article>';
			}).join("");
		};
		const renderAttendance=function(){
			if(!state.lectures.length){
				$("#attendance-list").innerHTML='<div class="empty">No lecture records yet.</div>';
				return;
			}
			const rows=state.lectures.slice().sort(function(a,b){return b.date.localeCompare(a.date);});
			$("#attendance-list").innerHTML=rows.map(function(item){
				const label=item.status==="attended"?"Attended":item.status==="absent"?"Absent":"Canceled";
				const pill=item.status==="absent"?"absent":item.status==="canceled"?"canceled":"good";
				return '<article class="record-card"><div class="record-top"><div><h3>'+escapeHtml(courseName(item.courseId))+'</h3><div class="record-meta"><span>'+escapeHtml(dateLabel(item.date))+'</span><span class="pill '+pill+'">'+label+'</span></div></div>'+actionButtons(item.id,"lecture")+'</div></article>';
			}).join("");
		};
		const statusLabel=function(status){
			return status==="done"?"Completed":status==="inprogress"?"In progress":"To do";
		};
		const renderAssignments=function(){
			if(!state.assignments.length){
				$("#assignment-list").innerHTML='<div class="empty">No assignments yet.</div>';
				return;
			}
			const rows=state.assignments.slice().sort(function(a,b){return a.dueDate.localeCompare(b.dueDate);});
			$("#assignment-list").innerHTML=rows.map(function(item){
				const due=dateDistance(item.dueDate);
				const dueText=due<0?"Overdue by "+Math.abs(due)+" day"+(Math.abs(due)===1?"":"s"):due===0?"Due today":due+" day"+(due===1?"":"s")+" left";
				const dueClass=due<0 && item.status!=="done"?"low":"";
				return '<article class="record-card"><div class="record-top"><div><h3>'+escapeHtml(item.title)+'</h3><div class="record-meta"><span>'+escapeHtml(courseName(item.courseId))+'</span><span>'+escapeHtml(dateLabel(item.dueDate))+'</span><span class="pill '+(item.status==="done"?"done":item.status==="inprogress"?"inprogress":"")+'">'+statusLabel(item.status)+'</span><span class="pill '+(item.priority==="high"?"low":"")+'">'+escapeHtml(item.priority)+' priority</span></div></div>'+actionButtons(item.id,"assignment")+'</div>'+(item.status!=="done"?'<div class="record-meta"><span class="'+dueClass+'">'+escapeHtml(dueText)+'</span></div>':"")+(item.notes?'<p class="subtle">'+escapeHtml(item.notes)+'</p>':"")+'</article>';
			}).join("");
		};
		const renderExams=function(){
			if(!state.exams.length){
				$("#exam-list").innerHTML='<div class="empty">No exams scheduled yet.</div>';
				return;
			}
			const rows=state.exams.slice().sort(function(a,b){return (a.date+a.time).localeCompare(b.date+b.time);});
			$("#exam-list").innerHTML=rows.map(function(item){
				const distance=dateDistance(item.date);
				const when=distance<0?"Past date":distance===0?"Today":distance+" day"+(distance===1?"":"s")+" away";
				return '<article class="record-card"><div class="record-top"><div><h3>'+escapeHtml(item.title)+'</h3><div class="record-meta"><span>'+escapeHtml(courseName(item.courseId))+'</span><span>'+escapeHtml(dateLabel(item.date))+(item.time?" at "+escapeHtml(item.time):"")+'</span><span class="pill">'+escapeHtml(when)+'</span></div>'+(item.location?'<p class="subtle">'+escapeHtml(item.location)+'</p>':"")+'</div>'+actionButtons(item.id,"exam")+'</div></article>';
			}).join("");
		};
		const renderOverview=function(){
			const today=localIsoDate();
			const nextWeek=new Date();
			nextWeek.setHours(23,59,59,999);
			nextWeek.setDate(nextWeek.getDate()+7);
			const nextWeekIso=nextWeek.getFullYear()+"-"+String(nextWeek.getMonth()+1).padStart(2,"0")+"-"+String(nextWeek.getDate()).padStart(2,"0");
			const due=state.assignments.filter(function(item){return item.status!=="done" && item.dueDate>=today && item.dueDate<=nextWeekIso;}).length;
			const nextMonth=new Date();
			nextMonth.setHours(23,59,59,999);
			nextMonth.setDate(nextMonth.getDate()+30);
			const nextMonthIso=nextMonth.getFullYear()+"-"+String(nextMonth.getMonth()+1).padStart(2,"0")+"-"+String(nextMonth.getDate()).padStart(2,"0");
			const exams=state.exams.filter(function(item){return item.date>=today && item.date<=nextMonthIso;}).length;
			const allHeld=state.lectures.filter(function(item){return item.status!=="canceled";});
			const summary=state.courses.reduce(function(total,course){
				total.held+=course.attendanceSummary.held;
				total.attended+=course.attendanceSummary.attended;
				return total;
			},{held:0,attended:0});
			const overall=calculateAttendance(allHeld,summary);
			$("#stat-assignments").textContent=String(due);
			$("#stat-exams").textContent=String(exams);
			$("#stat-attendance").textContent=overall.held?(Math.round(overall.percent*10)/10)+"%":"--";
			$("#stat-attendance-detail").textContent=overall.held?overall.attended+" attended of "+overall.held+" held":"No lectures recorded";
		};
		const render=function(){
			warning.hidden=!storageReadError;
			if(storageReadError) warning.textContent="Saved data could not be read. For safety, changes are disabled until you import a valid backup or choose Reset data.";
			$("#export-button").disabled=storageReadError;
			populateCourseSelect(field(lectureForm,"courseId"),false);
			populateCourseSelect(field(assignmentForm,"courseId"),true);
			populateCourseSelect(field(examForm,"courseId"),true);
			for(const form of [courseForm,lectureForm,assignmentForm,examForm]){
				form.querySelector("button[type=submit]").disabled=storageReadError || (form===lectureForm && state.courses.length===0);
			}
			renderCourses();
			renderAttendance();
			renderAssignments();
			renderExams();
			renderOverview();
		};
		const resetForm=function(form,kind,label){
			form.reset();
			field(form,"id").value="";
			if(kind==="lecture") field(form,"date").value=localIsoDate();
			const button=form.querySelector("button[type=submit]");
			button.textContent=label;
			form.querySelector('[data-cancel="'+kind+'"]').hidden=true;
		};
		const startEdit=function(form,kind,item,label){
			field(form,"id").value=item.id;
			for(const key of Object.keys(item)){
				if(form.elements.namedItem(key)) field(form,key).value=item[key]===null?"":item[key];
			}
			form.querySelector("button[type=submit]").textContent=label;
			form.querySelector('[data-cancel="'+kind+'"]').hidden=false;
			form.scrollIntoView({behavior:"smooth",block:"center"});
		};
		const clickInList=function(container,kind){
			container.addEventListener("click",function(event){
				const button=event.target.closest("button[data-action]");
				if(!button) return;
				const id=button.dataset.id;
				const action=button.dataset.action;
				const list=kind==="course"?"courses":kind==="lecture"?"lectures":kind==="assignment"?"assignments":"exams";
				const item=state[list].find(function(record){return record.id===id;});
				if(!item) return;
				const forms={course:courseForm,lecture:lectureForm,assignment:assignmentForm,exam:examForm};
				const labels={course:"Save course",lecture:"Save lecture",assignment:"Save assignment",exam:"Save exam"};
				if(action==="edit"){
					startEdit(forms[kind],kind,item,labels[kind]);
					return;
				}
				let message="Record deleted.";
				if(kind==="course"){
					const related=state.lectures.filter(function(row){return row.courseId===id;}).length;
					if(!window.confirm("Delete this course? Its "+related+" attendance record(s) will be removed; linked assignments and exams will become unassigned.")) return;
				}else if(!window.confirm("Delete this "+kind+" record?")) return;
				const next=cloneState();
				if(kind==="course"){
					next.courses=next.courses.filter(function(row){return row.id!==id;});
					next.lectures=next.lectures.filter(function(row){return row.courseId!==id;});
					next.assignments.forEach(function(row){if(row.courseId===id) row.courseId="";});
					next.exams.forEach(function(row){if(row.courseId===id) row.courseId="";});
					message="Course and related attendance removed.";
				}else{
					next[list]=next[list].filter(function(row){return row.id!==id;});
				}
				commit(next,message);
			});
		};
		const bindForm=function(form,kind,saveRecord,successLabel){
			form.addEventListener("submit",function(event){
				event.preventDefault();
				if(!form.reportValidity()) return;
				const values=Object.fromEntries(new FormData(form).entries());
				const id=values.id||makeId();
				const record=saveRecord(values,id);
				const next=cloneState();
				const list=kind==="course"?"courses":kind==="lecture"?"lectures":kind==="assignment"?"assignments":"exams";
				const existing=next[list].findIndex(function(item){return item.id===id;});
				if(existing>=0) next[list][existing]=record;
				else next[list].push(record);
				if(commit(next,successLabel)) resetForm(form,kind,kind==="course"?"Add course":kind==="lecture"?"Record lecture":kind==="assignment"?"Add assignment":"Add exam");
			});
			form.querySelector('[data-cancel="'+kind+'"]').addEventListener("click",function(){
				resetForm(form,kind,kind==="course"?"Add course":kind==="lecture"?"Record lecture":kind==="assignment"?"Add assignment":"Add exam");
			});
		};
		bindForm(courseForm,"course",function(values,id){
			const existing=state.courses.find(function(item){return item.id===id;});
			return {id:id,name:safeText(values.name,80),threshold:Number(values.threshold),attendanceSummary:existing?existing.attendanceSummary:{held:0,attended:0}};
		},"Course saved.");
		bindForm(lectureForm,"lecture",function(values,id){
			return {id:id,courseId:values.courseId,date:values.date,status:values.status};
		},"Lecture saved.");
		bindForm(assignmentForm,"assignment",function(values,id){
			return {id:id,title:safeText(values.title,120),courseId:values.courseId,dueDate:values.dueDate,priority:values.priority,status:values.status,notes:safeText(values.notes,500)};
		},"Assignment saved.");
		bindForm(examForm,"exam",function(values,id){
			return {id:id,title:safeText(values.title,120),courseId:values.courseId,date:values.date,time:values.time,location:safeText(values.location,100)};
		},"Exam saved.");
		clickInList($("#course-list"),"course");
		clickInList($("#attendance-list"),"lecture");
		clickInList($("#assignment-list"),"assignment");
		clickInList($("#exam-list"),"exam");
		importForm.addEventListener("submit",function(event){
			event.preventDefault();
			try{
				pendingImport=parsePastedAttendance(importText.value);
				const labels={courses:"course",summary:"attendance summary",log:"lecture log"};
				$("#import-preview-title").textContent="Ready to import "+pendingImport.rows.length+" "+labels[pendingImport.type]+" row(s).";
				const samples=$("#import-preview-rows");
				samples.replaceChildren();
				pendingImport.rows.forEach(function(row){
					const item=document.createElement("li");
					if(pendingImport.type==="courses") item.textContent=row.name+(row.threshold===null?"":" - target "+row.threshold+"%");
					else if(pendingImport.type==="summary") item.textContent=row.name+" - "+row.attended+" attended of "+row.held+" held"+(row.threshold===null?"":" - target "+row.threshold+"%");
					else item.textContent=row.name+" - "+row.date+" - "+row.status;
					samples.append(item);
				});
				importPreview.hidden=false;
				showNotice("Check the preview before importing.","success");
			}catch(error){
				pendingImport=null;
				importPreview.hidden=true;
				showNotice(error instanceof Error?error.message:"Could not parse the pasted table.","error");
			}
		});
		importText.addEventListener("input",function(){
			pendingImport=null;
			importPreview.hidden=true;
		});
		$("#cancel-import").addEventListener("click",function(){
			pendingImport=null;
			importPreview.hidden=true;
		});
		$("#confirm-import").addEventListener("click",function(){
			if(!pendingImport) return;
			const next=cloneState();
			const coursesByName=new Map(next.courses.map(function(course){return [course.name.toLowerCase(),course];}));
			let addedCourses=0;
			let addedLectures=0;
			for(const row of pendingImport.rows){
				let course=coursesByName.get(row.name.toLowerCase());
				if(!course){
					course={id:makeId(),name:row.name,threshold:row.threshold===null?75:row.threshold,attendanceSummary:{held:0,attended:0}};
					next.courses.push(course);
					coursesByName.set(course.name.toLowerCase(),course);
					addedCourses++;
				}else if(row.threshold!==null){
					course.threshold=row.threshold;
				}
				if(pendingImport.type==="summary"){
					course.attendanceSummary={held:row.held,attended:row.attended};
				}else if(pendingImport.type==="log"){
					next.lectures.push({id:makeId(),courseId:course.id,date:row.date,status:row.status});
					addedLectures++;
				}
			}
			if(next.courses.length>2000 || next.lectures.length>2000){
				showNotice("This import would exceed the 2,000-course or 2,000-lecture limit. Import fewer rows.","error");
				return;
			}
			const type=pendingImport.type;
			const importedRows=pendingImport.rows.length;
			const message=type==="summary"
				?"Imported "+importedRows+" attendance summary row(s); matching summary totals were replaced and combined with any lecture records."
				:type==="log"
					?"Imported "+addedLectures+" lecture record(s) and added "+addedCourses+" course(s)."
					:"Imported "+importedRows+" course row(s); added "+addedCourses+" new course(s).";
			if(commit(next,message)){
				pendingImport=null;
				importPreview.hidden=true;
				importText.value="";
			}
		});
		$("#export-button").addEventListener("click",function(){
			if(storageReadError){showNotice("Import a valid backup or reset unreadable saved data before exporting.","error");return;}
			const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});
			const url=URL.createObjectURL(blob);
			const link=document.createElement("a");
			link.href=url;
			link.download="studydesk-backup-"+localIsoDate()+".json";
			document.body.append(link);
			link.click();
			link.remove();
			URL.revokeObjectURL(url);
			showNotice("Backup downloaded.","success");
		});
		$("#import-button").addEventListener("click",function(){$("#import-file").click();});
		$("#import-file").addEventListener("change",async function(event){
			const file=event.target.files && event.target.files[0];
			event.target.value="";
			if(!file) return;
			if(file.size>MAX_FILE_BYTES){showNotice("Backup file is too large (maximum 2 MB).","error");return;}
			try{
				const imported=normalizeState(JSON.parse(await file.text()));
				if(!window.confirm("Import this backup and replace the records currently saved in this browser?")) return;
				localStorage.setItem(STORAGE_KEY,JSON.stringify(imported));
				state=imported;
				storageReadError=false;
				for(const [form,kind,label] of [[courseForm,"course","Add course"],[lectureForm,"lecture","Record lecture"],[assignmentForm,"assignment","Add assignment"],[examForm,"exam","Add exam"]]) resetForm(form,kind,label);
				render();
				showNotice("Backup imported successfully.","success");
			}catch(error){
				showNotice(error instanceof Error?error.message:"Could not read this backup file.","error");
			}
		});
		$("#reset-button").addEventListener("click",function(){
			if(!window.confirm("Delete all StudyDesk records saved in this browser? Export a backup first if you may need them later.")) return;
			try{
				localStorage.removeItem(STORAGE_KEY);
				state=initialState();
				storageReadError=false;
				for(const [form,kind,label] of [[courseForm,"course","Add course"],[lectureForm,"lecture","Record lecture"],[assignmentForm,"assignment","Add assignment"],[examForm,"exam","Add exam"]]) resetForm(form,kind,label);
				render();
				showNotice("All local records were cleared.","success");
			}catch(error){
				showNotice("Could not clear browser storage. Check your browser settings and try again.","error");
			}
		});
		loadState();
		field(lectureForm,"date").value=localIsoDate();
		render();
	})();
	</script>
</body>
</html>`;

export function calculateAttendance(records, summary = { held: 0, attended: 0 }) {
	const held = records.filter((record) => record.status !== "canceled");
	const recordAttended = held.filter((record) => record.status === "attended").length;
	const totalHeld = held.length + summary.held;
	const attended = recordAttended + summary.attended;
	return {
		held: totalHeld,
		attended,
		absent: totalHeld - attended,
		percent: totalHeld ? (attended / totalHeld) * 100 : null,
	};
}

export function parsePastedAttendance(input) {
	if (typeof input !== "string" || input.length > 1_000_000) {
		throw new Error("Paste table text under 1 MB.");
	}
	const firstLine = input.split(/\r?\n/, 1)[0] || "";
	const counts = ["\t", ",", ";"].map((delimiter) => {
		let count = 0;
		for (const character of firstLine) if (character === delimiter) count++;
		return count;
	});
	const delimiter = counts[0] > 0 && counts[0] >= counts[1] && counts[0] >= counts[2]
		? "\t"
		: counts[2] > counts[1] ? ";" : ",";
	const table = [];
	let row = [];
	let cell = "";
	let quoted = false;
	for (let index = 0; index < input.length; index++) {
		const character = input[index];
		if (character === '"') {
			if (quoted && input[index + 1] === '"') {
				cell += '"';
				index++;
			} else {
				quoted = !quoted;
			}
		} else if (!quoted && character === delimiter) {
			row.push(cell.trim());
			cell = "";
		} else if (!quoted && (character === "\n" || character === "\r")) {
			if (character === "\r" && input[index + 1] === "\n") index++;
			row.push(cell.trim());
			if (row.some(Boolean)) table.push(row);
			row = [];
			cell = "";
		} else {
			cell += character;
		}
	}
	if (quoted) throw new Error("The pasted table contains an unclosed quoted value.");
	row.push(cell.trim());
	if (row.some(Boolean)) table.push(row);
	if (table.length < 2) throw new Error("Paste a header row and at least one data row.");
	if (table.length > 2001) throw new Error("Paste no more than 2,000 data rows at a time.");
	const normalizeHeader = (value) => value.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
	const headers = table[0].map(normalizeHeader);
	const find = (aliases) => headers.findIndex((header) => aliases.includes(header));
	const indexes = {
		name: find(["course", "coursename", "subject", "subjectname", "class", "classname", "module", "paper"]),
		threshold: find(["attendancetarget", "target", "threshold", "minimumattendance", "requiredattendance"]),
		held: find(["totallectures", "totalclasses", "heldlectures", "lecturesconducted", "classesconducted", "total"]),
		attended: find(["attended", "present", "presentlectures", "lecturesattended", "classesattended"]),
		absent: find(["absent", "absentlectures", "lecturesabsent", "classesabsent"]),
		date: find(["date", "lecturedate", "classdate", "sessiondate"]),
		status: find(["status", "attendancestatus", "presencestatus"]),
	};
	if (indexes.name < 0) throw new Error("A Course, Subject, Class, or Module column is required.");
	if ((indexes.date >= 0) !== (indexes.status >= 0)) throw new Error("Lecture logs need both Date and Status columns.");
	const hasAttendanceColumns = indexes.held >= 0 || indexes.attended >= 0 || indexes.absent >= 0;
	if (hasAttendanceColumns && indexes.attended < 0) throw new Error("Attendance data needs an Attended or Present column.");
	if (indexes.attended >= 0 && indexes.held < 0 && indexes.absent < 0) throw new Error("Attendance summaries need Total Lectures or Absent counts.");
	const type = indexes.date >= 0 && indexes.status >= 0
		? "log"
		: indexes.attended >= 0 && (indexes.held >= 0 || indexes.absent >= 0) ? "summary" : "courses";
	const readCount = (value, label, rowNumber) => {
		if (!/^\d+$/.test(value)) throw new Error("Row " + rowNumber + ": " + label + " must be a whole number.");
		const count = Number(value);
		if (!Number.isSafeInteger(count) || count > 100000) throw new Error("Row " + rowNumber + ": " + label + " is out of range.");
		return count;
	};
	const readDate = (value, rowNumber) => {
		let date = value;
		const slash = /^(\d{1,2})[/-](\d{1,2})[/-](\d{4})$/.exec(value);
		if (slash) date = slash[3] + "-" + slash[2].padStart(2, "0") + "-" + slash[1].padStart(2, "0");
		if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error("Row " + rowNumber + ": Date must be YYYY-MM-DD or DD/MM/YYYY.");
		const parsed = new Date(date + "T00:00:00Z");
		if (Number.isNaN(parsed.getTime()) || parsed.toISOString().slice(0, 10) !== date) throw new Error("Row " + rowNumber + ": Date is not valid.");
		return date;
	};
	const rows = table.slice(1).map((values, index) => {
		const rowNumber = index + 2;
		const value = (column) => column < 0 ? "" : (values[column] || "").trim();
		const name = value(indexes.name).replace(/[\u0000-\u001f\u007f]/g, "").slice(0, 80).trim();
		if (!name) throw new Error("Row " + rowNumber + ": Course name is required.");
		let threshold = null;
		if (indexes.threshold >= 0 && value(indexes.threshold)) {
			const rawThreshold = value(indexes.threshold).replace(/%/g, "").trim();
			threshold = Number(rawThreshold);
			if (!Number.isFinite(threshold) || threshold < 0 || threshold > 100) throw new Error("Row " + rowNumber + ": Attendance target must be from 0 to 100.");
		}
		if (type === "log") {
			const statuses = {present: "attended", p: "attended", attended: "attended", absent: "absent", a: "absent", canceled: "canceled", cancelled: "canceled", c: "canceled"};
			const status = statuses[value(indexes.status).toLowerCase()];
			if (!status) throw new Error("Row " + rowNumber + ": Status must be Present, Absent, or Canceled.");
			return {name, threshold, date: readDate(value(indexes.date), rowNumber), status};
		}
		if (type === "summary") {
			const attended = readCount(value(indexes.attended), "Attended/Present", rowNumber);
			const absent = indexes.absent < 0 || !value(indexes.absent) ? null : readCount(value(indexes.absent), "Absent", rowNumber);
			if ((indexes.held < 0 || !value(indexes.held)) && absent === null) throw new Error("Row " + rowNumber + ": provide Total Lectures or an Absent count.");
			const held = indexes.held < 0 || !value(indexes.held) ? attended + (absent || 0) : readCount(value(indexes.held), "Total Lectures", rowNumber);
			if (held < 1 || attended > held || (absent !== null && attended + absent !== held)) throw new Error("Row " + rowNumber + ": attendance totals must agree and attended cannot exceed held.");
			return {name, threshold, held, attended};
		}
		return {name, threshold};
	});
	if (type !== "log") {
		const names = new Set();
		for (const row of rows) {
			const key = row.name.toLowerCase();
			if (names.has(key)) throw new Error("A course may appear only once in a course list or attendance summary.");
			names.add(key);
		}
	}
	return {type, rows};
}

function jsonResponse(data, status = 200) {
	return new Response(JSON.stringify(data), {
		status,
		headers: {
			"content-type": "application/json; charset=utf-8",
			"cache-control": "no-store",
			"x-content-type-options": "nosniff",
		},
	});
}

function getAdSenseConfig(env) {
	if (env.ADSENSE_ENABLED !== "true") return null;
	const clientId = typeof env.ADSENSE_CLIENT_ID === "string" ? env.ADSENSE_CLIENT_ID.trim() : "";
	const slotId = typeof env.ADSENSE_SLOT_ID === "string" ? env.ADSENSE_SLOT_ID.trim() : "";
	if (!/^ca-pub-\d{16}$/.test(clientId) || !/^\d{6,20}$/.test(slotId)) {
		return { error: "AdSense is enabled but its configuration is invalid. Set a valid ADSENSE_CLIENT_ID and ADSENSE_SLOT_ID." };
	}
	return { clientId, slotId, publisherId: clientId.slice(3) };
}

function createCspNonce() {
	const bytes = new Uint8Array(16);
	crypto.getRandomValues(bytes);
	return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function htmlResponse(ads) {
	const nonce = ads ? createCspNonce() : "";
	const adScript = ads
		? '<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+ads.clientId+'" crossorigin="anonymous"></script>'
		: "";
	const adPlacement = ads
		? '<section class="ad-slot" aria-label="Advertisement"><p class="ad-label">Advertisement</p><ins class="adsbygoogle" style="display:block" data-ad-client="'+ads.clientId+'" data-ad-slot="'+ads.slotId+'" data-ad-format="auto" data-full-width-responsive="true"></ins><script>(window.adsbygoogle=window.adsbygoogle||[]).push({});</script></section>'
		: "";
	let html = PAGE
		.replace("<!--ADSENSE_SCRIPT-->", adScript)
		.replace("<!--ADSENSE_PLACEMENT-->", adPlacement)
		.replace("/*ATTENDANCE_CORE*/", calculateAttendance.toString())
		.replace("/*IMPORT_CORE*/", parsePastedAttendance.toString());
	if (ads) html = html.replace(/<script(?=\s|>)/g, '<script nonce="'+nonce+'"');
	const csp = ads
		? "default-src 'none'; object-src 'none'; script-src 'nonce-"+nonce+"' 'unsafe-inline' 'unsafe-eval' 'strict-dynamic' https: http:; style-src 'unsafe-inline'; connect-src 'self' https:; img-src 'self' data: https:; frame-src https:; font-src https://fonts.gstatic.com data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://*.blogspot.com"
		: "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; connect-src 'none'; img-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://*.blogspot.com";
	return new Response(html, {
		headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-store",
			"x-content-type-options": "nosniff",
			"referrer-policy": "strict-origin-when-cross-origin",
			"permissions-policy": "camera=(), microphone=(), geolocation=()",
			"content-security-policy": csp,
		},
	});
}

function privacyResponse() {
	const html = "<!doctype html><html lang=\"en\"><head><meta charset=\"utf-8\"><meta name=\"viewport\" content=\"width=device-width, initial-scale=1\"><title>StudyDesk Privacy</title><style>body{max-width:760px;margin:40px auto;padding:0 20px;color:#17243b;font:16px/1.6 system-ui,sans-serif}a{color:#356cf6}h1{line-height:1.2}</style></head><body><p><a href=\"/\">Back to StudyDesk</a></p><h1>Privacy</h1><p>StudyDesk stores courses, attendance, assignments, and exams in local storage in the browser you are using. The Worker does not provide an account or records API. Clearing browser data or changing devices can remove these records; use the in-app backup controls.</p><p>When AdSense is enabled, Google's advertising code runs on the StudyDesk page. Google and other ad technology providers may use cookies, web beacons, IP addresses, or other identifiers to collect information and serve or measure ads. The advertising script runs in the page, so do not store sensitive information in StudyDesk. Read <a href=\"https://policies.google.com/technologies/ads\">Google's advertising privacy information</a> and manage ad personalization in <a href=\"https://adssettings.google.com/\">Google Ads Settings</a>.</p><p>The site operator must update this notice with any additional data practices and contact details that apply to the deployed site. For users in the EEA, UK, or Switzerland, Google's consent policy requires an eligible consent flow; see <a href=\"https://support.google.com/adsense/answer/7670013\">Google's CMP requirements</a>.</p></body></html>";
	return new Response(html, {
		headers: {
			"content-type": "text/html; charset=utf-8",
			"cache-control": "no-store",
			"x-content-type-options": "nosniff",
			"referrer-policy": "strict-origin-when-cross-origin",
			"content-security-policy": "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; form-action 'none'; frame-ancestors 'self' https://*.blogspot.com",
		},
	});
}

export default {
	async fetch(request, env = {}) {
		const url = new URL(request.url);
		const ads = getAdSenseConfig(env);
		if (ads && ads.error) {
			return new Response(ads.error, {
				status: 503,
				headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
			});
		}
		if (request.method === "GET" && (url.pathname === "/" || url.pathname === "/index.html")) {
			return htmlResponse(ads);
		}
		if (request.method === "GET" && url.pathname === "/privacy") {
			return privacyResponse();
		}
		if (request.method === "GET" && url.pathname === "/ads.txt") {
			if (!ads) return jsonResponse({ error: "Not found." }, 404);
			return new Response("google.com, "+ads.publisherId+", DIRECT, f08c47fec0942fa0\n", {
				headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store" },
			});
		}
		if (request.method === "GET" && url.pathname === "/health") {
			return jsonResponse({ status: "ok", storage: "browser-only" });
		}
		return jsonResponse({ error: "Not found." }, 404);
	},
};
