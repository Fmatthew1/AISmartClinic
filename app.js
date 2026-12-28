const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const state = {
  role: "patient",
  section: "overview",
  authMode: "login",
  queue: 3
};

const icons = {
  grid: '<svg viewBox="0 0 24 24"><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24"><path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 011 1v13a1 1 0 01-1 1H5a1 1 0 01-1-1V6a1 1 0 011-1z"/></svg>',
  users: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM22 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75"/></svg>',
  doctor: '<svg viewBox="0 0 24 24"><path d="M9 3h6v3a3 3 0 01-6 0V3zM12 9v3M8 15a4 4 0 018 0M12 19v2M5 22h14"/></svg>',
  queue: '<svg viewBox="0 0 24 24"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  records: '<svg viewBox="0 0 24 24"><path d="M9 3h6l1 3h4v15H4V6h4l1-3z"/><path d="M8 12h8M8 16h5"/></svg>',
  chart: '<svg viewBox="0 0 24 24"><path d="M3 3v18h18M7 16l4-5 3 3 5-7"/></svg>',
  ai: '<svg viewBox="0 0 24 24"><path d="M12 3l2.4 4.9L20 9l-4 3.9.9 5.5L12 16l-4.9 2.4.9-5.5L4 9l5.6-1.1L12 3z"/></svg>',
  building: '<svg viewBox="0 0 24 24"><path d="M3 21h18M5 21V7l7-4 7 4v14M9 10h2M13 10h2M9 14h2M13 14h2M9 18h6"/></svg>',
  prescription: '<svg viewBox="0 0 24 24"><path d="M6 3h9a4 4 0 010 8H9v10H6V3zM9 7h6M9 11l9 9"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg>'
};

const people = {
  patient: { name: "Olivia Martin", role: "Patient", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80" },
  doctor: { name: "Dr. Ada Rivers", role: "Doctor", avatar: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=100&q=80" },
  admin: { name: "Marcus Cole", role: "Administrator", avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=100&q=80" }
};

const navByRole = {
  patient: [
    ["overview","Overview",icons.grid],["appointments","Appointments",icons.calendar],["queue","Live queue",icons.queue],
    ["records","Medical history",icons.records],["assistant","AI assistant",icons.ai]
  ],
  doctor: [
    ["overview","Overview",icons.grid],["schedule","Appointments",icons.calendar],["queue","Patient queue",icons.queue],
    ["records","Medical records",icons.records],["consultation","Consultations",icons.prescription]
  ],
  admin: [
    ["overview","Overview",icons.grid],["patients","Patients",icons.users],["doctors","Doctors",icons.doctor],
    ["departments","Departments",icons.building],["appointments","Appointments",icons.calendar],["queue","Queue monitor",icons.queue],
    ["analytics","AI analytics",icons.chart],["reports","Reports",icons.records]
  ]
};

const patients = [
  ["Olivia Martin","PT-10248","Cardiology","10:30 AM","Confirmed","https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=80&q=80"],
  ["James Wilson","PT-10247","Neurology","11:00 AM","Waiting","https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=80&q=80"],
  ["Sophia Chen","PT-10246","Pediatrics","11:20 AM","In consultation","https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=80&q=80"],
  ["Noah Bennett","PT-10245","General Medicine","12:05 PM","Pending","https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=80&q=80"]
];

function showPublic() {
  $("#publicView").classList.remove("hidden");
  $("#authView").classList.add("hidden");
  $("#dashboardView").classList.add("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function showAuth(mode = "login") {
  state.authMode = mode;
  $("#publicView").classList.add("hidden");
  $("#dashboardView").classList.add("hidden");
  $("#authView").classList.remove("hidden");
  updateAuthUI();
}

function updateAuthUI() {
  const register = state.authMode === "register";
  $("#authView").classList.toggle("register-mode", register);
  $("#authTitle").textContent = register ? "Create your account" : "Welcome back";
  $("#authSubtitle").textContent = register ? "Start a simpler, healthier journey" : "Sign in to continue to your clinic";
  $("#authSubmit").innerHTML = (register ? "Create account" : "Sign in") + ' <svg viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  $("#authSwitchText").textContent = register ? "Already have an account?" : "New to Claris AI?";
  $("#authSwitch").textContent = register ? "Sign in" : "Create account";
}

function showDashboard(role = state.role) {
  state.role = role;
  state.section = "overview";
  const person = people[role];
  $("#profileName").textContent = person.name;
  $("#profileRole").textContent = person.role;
  $("#profileAvatar").src = person.avatar;
  $("#publicView").classList.add("hidden");
  $("#authView").classList.add("hidden");
  $("#dashboardView").classList.remove("hidden");
  renderSideNav();
  renderDashboard();
}

function renderSideNav() {
  $("#sideNav").innerHTML = navByRole[state.role].map(([id,label,icon]) =>
    `<button class="${state.section === id ? "active" : ""}" data-section="${id}">${icon}<span>${label}</span></button>`
  ).join("");
  $$("#sideNav button").forEach(button => button.addEventListener("click", () => {
    state.section = button.dataset.section;
    renderSideNav();
    renderDashboard();
    $("#sidebar").classList.remove("open");
  }));
}

function renderDashboard() {
  const renderers = {
    patient: { overview: patientOverview, appointments: patientAppointments, queue: patientQueue, records: patientRecords, assistant: patientAssistant, settings: settingsPage },
    doctor: { overview: doctorOverview, schedule: doctorSchedule, queue: doctorQueue, records: doctorRecords, consultation: consultationWorkspace, settings: settingsPage },
    admin: { overview: adminOverview, patients: adminPatients, doctors: adminDoctors, departments: adminDepartments, appointments: adminAppointments, queue: adminQueue, analytics: adminAnalytics, reports: adminReports, settings: settingsPage }
  };
  const renderer = renderers[state.role][state.section] || renderers[state.role].overview;
  $("#dashboardMain").innerHTML = renderer();
  bindDashboardEvents();
}

function pageHeading(title, subtitle, action = "") {
  return `<div class="page-heading"><div><h1>${title}</h1><p>${subtitle}</p></div>${action}</div>`;
}

function metricCard(label, value, trend, icon, down = false) {
  return `<article class="metric-card"><div><small>${label}</small><strong>${value}</strong><span class="trend ${down ? "down" : ""}">${trend}</span></div><div class="metric-icon">${icon}</div></article>`;
}

function panelHeader(title, action = "View all") {
  return `<div class="panel-header"><h3>${title}</h3><button>${action}</button></div>`;
}

function patientOverview() {
  return `
    ${pageHeading(`Good morning, ${state.role === "patient" ? "Olivia" : ""}`, "Here is your health overview for today.", '<button class="btn btn-primary" data-action="book"><span>＋</span> Book appointment</button>')}
    <div class="metric-grid">
      ${metricCard("Upcoming visits","2","Next: Today, 10:30 AM",icons.calendar)}
      ${metricCard("Queue position",`#${state.queue}`,"Est. wait 12 minutes",icons.queue)}
      ${metricCard("Medical records","12","Updated 2 days ago",icons.records)}
      ${metricCard("Appointments","86%","Attendance rate",icons.chart)}
    </div>
    <div class="dashboard-grid">
      <section class="panel">
        ${panelHeader("Next appointments")}
        <div class="schedule-list">
          ${scheduleItem("10:30","Dr. Ada Rivers","Cardiology","Confirmed","https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&q=80")}
          ${scheduleItem("14:15","Dr. Liam Cole","General Medicine","Confirmed","https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&q=80")}
        </div>
      </section>
      <section class="panel">
        ${panelHeader("Live queue")}
        ${waitCard()}
      </section>
    </div>
    <div class="content-grid" style="margin-top:16px">
      <section class="panel span-7">${panelHeader("Recent medical records")}${recordCard("Consultation","Cardiology review","Dec 18, 2026","Blood pressure stable; continue current medication.", "View")}${recordCard("Prescription","Atorvastatin 20mg","Dec 18, 2026","Once daily after evening meal.", "View")}</section>
      <section class="panel span-5">${panelHeader("Health assistant","Open chat")}<div class="chat-messages" style="height:210px"><div class="chat-message bot">Hello Olivia. I can help with clinic services, preparation guidance or approved health information.</div><div class="chat-message bot">Remember: I provide general information, not a medical diagnosis.</div></div></section>
    </div>`;
}

function scheduleItem(time, name, dept, status, image) {
  return `<div class="schedule-item"><time>${time}</time><div class="schedule-person"><img src="${image}" alt=""><div><strong>${name}</strong><small>${dept}</small></div></div><span class="badge confirmed">${status}</span></div>`;
}

function waitCard() {
  return `<div class="wait-card"><div class="wait-time"><strong>#${state.queue}</strong><small>Queue position</small></div><div class="wait-details"><strong>~12 minutes estimated</strong><p>Estimated for queue Q-CARD-02. Actual wait may vary.</p><button class="table-action" data-action="viewQueue">View live status</button></div></div>`;
}

function recordCard(type, title, date, text, action) {
  return `<div class="record-card"><div class="record-icon">${icons.records}</div><div><strong>${title}</strong><small>${type} · ${date}</small><p>${text}</p></div><button data-action="record">${action} →</button></div>`;
}

function patientAppointments() {
  return `
    ${pageHeading("My appointments","Manage upcoming and previous visits.",'<button class="btn btn-primary" data-action="book"><span>＋</span> Book appointment</button>')}
    <div class="content-grid">
      <section class="panel span-8">
        ${panelHeader("Upcoming appointments")}
        <div class="schedule-list">
          ${scheduleItem("10:30","Dr. Ada Rivers","Cardiology · Room 204","Confirmed","https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&q=80")}
          ${scheduleItem("14:15","Dr. Liam Cole","General Medicine · Room 108","Confirmed","https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&q=80")}
          ${scheduleItem("09:00","Dr. Maya Patel","Dermatology · Room 312","Pending","https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&q=80")}
        </div>
      </section>
      <section class="panel span-4">
        ${panelHeader("December 2026")}
        <div class="calendar-strip">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=>`<button class="day-button ${i===4?"active":""}"><small>${d}</small><strong>${28+i}</strong></button>`).join("")}</div>
        <div style="font-size:10px;color:var(--muted);line-height:1.6">Select a date to see availability and recommended appointment slots.</div>
      </section>
    </div>`;
}

function patientQueue() {
  return `
    ${pageHeading("Live queue","Real-time position and estimated waiting time")}
    <div class="dashboard-grid">
      <section class="panel" style="grid-column:span 1">
        ${panelHeader("My queue status")}
        <div style="min-height:300px;display:grid;place-items:center;text-align:center">
          <div><div class="queue-donut" style="width:150px;height:150px;margin:auto"><strong>#${state.queue}</strong></div><h2 style="font-family:'Manrope';margin:18px 0 6px">You are next</h2><p style="color:var(--muted);font-size:11px">Cardiology · Q-CARD-02</p><span class="badge waiting">Waiting</span></div>
        </div>
      </section>
      <section class="panel">
        ${panelHeader("Queue information")}
        ${waitCard()}
        <div style="margin-top:14px;border-top:1px solid #eff1f5;padding-top:14px">
          <div style="display:flex;justify-content:space-between;font-size:10px;margin:8px 0"><span style="color:var(--muted)">Doctor</span><strong>Dr. Ada Rivers</strong></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;margin:8px 0"><span style="color:var(--muted)">Check-in</span><strong>10:18 AM</strong></div>
          <div style="display:flex;justify-content:space-between;font-size:10px;margin:8px 0"><span style="color:var(--muted)">Estimated service</span><strong>10:42 AM</strong></div>
        </div>
      </section>
    </div>`;
}

function patientRecords() {
  return `
    ${pageHeading("Medical history","Authorised personal records and documents")}
    <div class="filter-bar"><button class="active">All records</button><button>Consultations</button><button>Prescriptions</button><button>Lab reports</button></div>
    <div class="content-grid">
      <section class="panel span-8">
        ${panelHeader("Health records")}
        ${recordCard("Consultation","Cardiology review","Dec 18, 2026","Blood pressure stable; continue current medication.","View record")}
        ${recordCard("Prescription","Atorvastatin 20mg","Dec 18, 2026","Once daily after evening meal.","View")}
        ${recordCard("Lab report","Comprehensive metabolic panel","Nov 22, 2026","All measured values within the expected range.","View report")}
      </section>
      <section class="panel span-4">
        ${panelHeader("Record summary")}
        <div style="display:grid;gap:10px;margin-top:8px">
          ${["Blood type","A Positive","Allergies","Penicillin"].map((v,i)=>i%2===0?`<small style="color:var(--muted);font-size:9px">${v}</small>`:`<strong style="font-size:12px">${v}</strong>`).join("")}
        </div>
      </section>
    </div>`;
}

function patientAssistant() {
  return `
    ${pageHeading("AI healthcare assistant","Approved clinic knowledge with source references")}
    <div class="dashboard-grid">
      <section class="panel">
        ${panelHeader("Ask Claris","Clear chat")}
        <div class="chat-panel">
          <div class="chat-messages" id="chatMessages">
            <div class="chat-message bot">Hello Olivia. How can I help you today?</div>
            <div class="chat-message bot"><strong>Safety notice:</strong> I provide general information and do not replace professional medical judgement.</div>
          </div>
          <form class="chat-input" id="chatForm"><input id="chatInput" placeholder="Ask about clinic services or symptoms..." autocomplete="off"><button type="submit" aria-label="Send">${icons.send}</button></form>
        </div>
      </section>
      <section class="panel">
        ${panelHeader("Symptom guidance")}
        <p style="font-size:10px;color:var(--muted);line-height:1.6">Select symptoms for preliminary department guidance. This is not a diagnosis.</p>
        <div class="symptom-tags">${["Chest pain","Headache","Fever","Cough","Rash","Fatigue","Stomach pain"].map(s=>`<button>${s}</button>`).join("")}</div>
        <button class="btn btn-primary" style="width:100%" data-action="assess">Assess symptoms</button>
        <div id="assessmentResult" style="margin-top:14px"></div>
      </section>
    </div>`;
}

function doctorOverview() {
  return `
    ${pageHeading("Good morning, Dr. Rivers","Tuesday, 28 December · General overview")}
    <div class="metric-grid">
      ${metricCard("Today's patients","14","8 remaining",icons.users)}
      ${metricCard("Appointments","9","Next at 10:30 AM",icons.calendar)}
      ${metricCard("Waiting","5","Avg. 14 minutes",icons.queue)}
      ${metricCard("Completed","5","↑ 12% from yesterday",icons.chart)}
    </div>
    <div class="dashboard-grid">
      <section class="panel">${panelHeader("Today's appointments","View schedule")}<div class="schedule-list">${patients.slice(0,3).map(p=>scheduleItem(p[3],p[0],p[2],p[4],p[5])).join("")}</div></section>
      <section class="panel">${panelHeader("Patient queue")}<div class="queue-summary"><div class="queue-donut"><strong>18</strong></div><div class="queue-legend"><div><span><i style="background:#6c62bd"></i>Waiting</span><strong>5</strong></div><div><span><i style="background:#72cdca"></i>Consulting</span><strong>3</strong></div><div><span><i style="background:#edf0f6"></i>Completed</span><strong>10</strong></div></div></div></section>
    </div>`;
}

function doctorSchedule() {
  return `
    ${pageHeading("Appointment schedule","Manage today's appointments and availability")}
    <div class="content-grid">
      <section class="panel span-8">${panelHeader("December 28")}
        <div class="calendar-strip">${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"].map((d,i)=>`<button class="day-button ${i===2?"active":""}"><small>${d}</small><strong>${27+i}</strong></button>`).join("")}</div>
        <div class="schedule-list">${patients.map(p=>scheduleItem(p[3],p[0],p[2],p[4],p[5])).join("")}</div>
      </section>
      <section class="panel span-4">${panelHeader("Availability")}<div class="form-grid"><div class="dash-field wide"><label>Working hours</label><input value="08:00 — 16:00"></div><div class="dash-field"><label>Slot length</label><select><option>30 minutes</option></select></div><div class="dash-field"><label>Room</label><input value="Room 204"></div></div><button class="btn btn-primary" style="width:100%;margin-top:16px" data-action="save">Save availability</button></section>
    </div>`;
}

function doctorQueue() {
  return `
    ${pageHeading("Patient queue","Call and manage the active consultation queue")}
    <div class="dashboard-grid">
      <section class="panel">${panelHeader("Waiting patients","Queue actions")}<div class="schedule-list">${patients.map((p,i)=>`<div class="schedule-item"><time>0${i+1}</time><div class="schedule-person"><img src="${p[5]}" alt=""><div><strong>${p[0]}</strong><small>${p[2]} · ${p[1]}</small></div></div><span class="badge ${i===0?"called":"waiting"}">${i===0?"Called":"Waiting"}</span></div>`).join("")}</div></section>
      <section class="panel">${panelHeader("Active consultation")}<div style="text-align:center;padding:24px 10px"><img src="${patients[0][5]}" style="width:90px;height:90px;border-radius:50%;object-fit:cover" alt=""><h3 style="font-family:'Manrope';margin:12px 0 4px">${patients[0][0]}</h3><small style="color:var(--muted)">PT-10248 · 34 years</small><div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:24px"><button class="btn btn-primary" data-action="consult">Start consultation</button><button class="btn" style="background:#f1f2f7" data-action="skip">Skip</button></div></div></section>
    </div>`;
}

function doctorRecords() {
  return `
    ${pageHeading("Medical records","View authorised patient histories")}
    <div class="header-search" style="width:100%;margin-bottom:14px"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg><input placeholder="Search patient name or ID"></div>
    <div class="content-grid">
      <section class="panel span-8">${panelHeader("Patient records")}${patients.map(p=>recordCard("Consultation",p[0],p[1],"Recent record · "+p[2],"Open")).join("")}</section>
      <section class="panel span-4">${panelHeader("Patient summary")}<div class="patient-cell" style="margin:12px 0"><img src="${patients[0][5]}" alt=""><div><strong>${patients[0][0]}</strong><small>${patients[0][1]}</small></div></div><div style="font-size:10px;line-height:2"><div><span style="color:var(--muted)">Age:</span> <strong>34</strong></div><div><span style="color:var(--muted)">Blood type:</span> <strong>A+</strong></div><div><span style="color:var(--muted)">Allergies:</span> <strong>Penicillin</strong></div></div></section>
    </div>`;
}

function consultationWorkspace() {
  return `
    ${pageHeading("Consultation workspace","Document a patient visit securely")}
    <div class="content-grid">
      <section class="panel span-7">${panelHeader("Consultation notes")}
        <div class="form-grid">
          <div class="dash-field wide"><label>Chief complaint</label><input placeholder="Enter chief complaint"></div>
          <div class="dash-field wide"><label>Consultation notes</label><textarea placeholder="Document examination findings and clinical observations"></textarea></div>
          <div class="dash-field wide"><label>Diagnosis</label><input placeholder="Enter diagnosis"></div>
          <div class="dash-field wide"><label>Treatment plan</label><textarea placeholder="Document treatment and follow-up plan"></textarea></div>
        </div>
      </section>
      <section class="panel span-5">${panelHeader("Prescription")}<div class="form-grid"><div class="dash-field wide"><label>Medication</label><input placeholder="Medication name"></div><div class="dash-field"><label>Dosage</label><input placeholder="20mg"></div><div class="dash-field"><label>Frequency</label><select><option>Once daily</option><option>Twice daily</option></select></div><div class="dash-field wide"><label>Instructions</label><textarea placeholder="Dosage and duration instructions"></textarea></div></div><button class="btn btn-primary" style="width:100%;margin-top:14px" data-action="complete">Complete consultation</button></section>
    </div>`;
}

function adminOverview() {
  return `
    ${pageHeading("Clinic overview","Monday, 28 December · Operational dashboard")}
    <div class="metric-grid">
      ${metricCard("Registered patients","8,492","↑ 4.8% this month",icons.users)}
      ${metricCard("Today's appointments","186","76% confirmed",icons.calendar)}
      ${metricCard("Active doctors","32","28 available",icons.doctor)}
      ${metricCard("Average wait","14 min","↓ 2 min today",icons.queue)}
    </div>
    <div class="dashboard-grid">
      <section class="panel"><div class="panel-header"><h3>Appointment activity</h3><button>Last 7 days</button></div><div class="chart-wrap">${[48,67,55,78,63,92,74].map((h,i)=>`<div class="chart-column"><div class="chart-bar ${i===5?"current":""}" style="height:${h}%"></div><span>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>`).join("")}</div></section>
      <section class="panel">${panelHeader("Queue distribution")}<div class="queue-summary"><div class="queue-donut"><strong>68</strong></div><div class="queue-legend"><div><span><i style="background:#6c62bd"></i>Waiting</span><strong>24</strong></div><div><span><i style="background:#72cdca"></i>In consultation</span><strong>18</strong></div><div><span><i style="background:#edf0f6"></i>Completed</span><strong>26</strong></div></div></div></section>
    </div>
    <section class="panel table-panel">${panelHeader("Recent appointments","View all")}<table class="data-table"><thead><tr><th>Patient</th><th>Department</th><th>Doctor</th><th>Time</th><th>Status</th><th></th></tr></thead><tbody>${patients.map(p=>`<tr><td><div class="patient-cell"><img src="${p[5]}" alt=""><div><strong>${p[0]}</strong><small>${p[1]}</small></div></div></td><td>${p[2]}</td><td>Dr. Ada Rivers</td><td>${p[3]}</td><td><span class="badge ${p[4].toLowerCase().replace(" ","-")}">${p[4]}</span></td><td><button class="table-action">Manage</button></td></tr>`).join("")}</tbody></table></section>`;
}

function adminPatients() {
  return `${pageHeading("Patient management","Search, register and manage patient records.",'<button class="btn btn-primary" data-action="addPatient"><span>＋</span> Register patient</button>')}
    <div class="filter-bar"><button class="active">All patients</button><button>Active</button><button>Inactive</button></div>
    <section class="panel table-panel">${panelHeader("Registered patients")}<table class="data-table"><thead><tr><th>Patient</th><th>Identification</th><th>Department</th><th>Last visit</th><th>Status</th><th></th></tr></thead><tbody>${patients.map((p,i)=>`<tr><td><div class="patient-cell"><img src="${p[5]}" alt=""><div><strong>${p[0]}</strong><small>patient${i+1}@claris.ai</small></div></div></td><td>${p[1]}</td><td>${p[2]}</td><td>Dec ${24-i}, 2026</td><td><span class="badge confirmed">Active</span></td><td><button class="table-action">Manage</button></td></tr>`).join("")}</tbody></table></section>`;
}

function adminDoctors() {
  const doctors = [
    ["Dr. Ada Rivers","Cardiology","https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=80&q=80"],
    ["Dr. Liam Cole","General Medicine","https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&w=80&q=80"],
    ["Dr. Maya Patel","Dermatology","https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&w=80&q=80"],
    ["Dr. Ethan Young","Neurology","https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=80&q=80"]
  ];
  return `${pageHeading("Doctor management","Manage doctors, departments and availability.",'<button class="btn btn-primary" data-action="addDoctor"><span>＋</span> Register doctor</button>')}
    <div class="content-grid"><section class="panel span-8">${panelHeader("Medical team")}<div>${doctors.map(d=>`<div class="doctor-card"><img src="${d[2]}" alt=""><div><strong>${d[0]}</strong><small>${d[1]}</small></div><span class="badge confirmed">Available</span><button data-action="doctorMenu">•••</button></div>`).join("")}</div></section><section class="panel span-4">${panelHeader("Department workload")}<div class="queue-legend" style="margin-top:12px"><div><span><i style="background:#6c62bd"></i>Cardiology</span><strong>92%</strong></div><div><span><i style="background:#72cdca"></i>Neurology</span><strong>78%</strong></div><div><span><i style="background:#8f79cf"></i>Pediatrics</span><strong>68%</strong></div></div></section></div>`;
}

function adminDepartments() {
  const departments = [["Cardiology","12 doctors","48 appointments"],["Neurology","8 doctors","31 appointments"],["Pediatrics","10 doctors","44 appointments"],["Dermatology","6 doctors","27 appointments"],["General Medicine","16 doctors","62 appointments"]];
  return `${pageHeading("Departments","Configure clinic departments and service capacity.",'<button class="btn btn-primary" data-action="addDepartment"><span>＋</span> Add department</button>')}
    <div class="department-grid" style="grid-template-columns:repeat(5,1fr)">${departments.map((d,i)=>`<button class="department-card" style="${i===0?'background:linear-gradient(145deg,#313da4,#7461c9);color:white':''}" data-department="${d[0]}"><span class="dept-icon">${["♥","◉","✦","◌","＋"][i]}</span><strong>${d[0]}</strong><small>${d[1]} · ${d[2]}</small></button>`).join("")}</div>`;
}

function adminAppointments() {
  return `${pageHeading("Appointment management","Configure schedules and resolve booking conflicts.",'<button class="btn btn-primary" data-action="newAppointment"><span>＋</span> New appointment</button>')}
    <div class="filter-bar"><button class="active">All</button><button>Pending</button><button>Confirmed</button><button>Completed</button><button>Cancelled</button></div>
    <section class="panel table-panel">${panelHeader("Appointments")}<table class="data-table"><thead><tr><th>Patient</th><th>Department</th><th>Doctor</th><th>Time</th><th>Status</th><th></th></tr></thead><tbody>${patients.map(p=>`<tr><td><div class="patient-cell"><img src="${p[5]}" alt=""><div><strong>${p[0]}</strong><small>${p[1]}</small></div></div></td><td>${p[2]}</td><td>Dr. Ada Rivers</td><td>${p[3]}</td><td><span class="badge ${p[4].toLowerCase().replace(" ","-")}">${p[4]}</span></td><td><button class="table-action">Manage</button></td></tr>`).join("")}</tbody></table></section>`;
}

function adminQueue() {
  return `${pageHeading("Queue monitor","Near real-time queue allocation across departments")}
    <div class="metric-grid">${metricCard("Waiting","24","Across 5 departments",icons.queue)}${metricCard("In consultation","18","Average 22 minutes",icons.users)}${metricCard("Completed today","76","92% on schedule",icons.chart)}${metricCard("Skipped","3","Requires review",icons.records)}</div>
    <section class="panel table-panel">${panelHeader("Department queues","Refresh")}<table class="data-table"><thead><tr><th>Department</th><th>Queue</th><th>Waiting</th><th>Average wait</th><th>Current status</th><th></th></tr></thead><tbody>${[["Cardiology","Q-CARD","8","12 min"],["Neurology","Q-NEUR","5","18 min"],["Pediatrics","Q-PEDS","4","9 min"],["General Medicine","Q-GEN","7","15 min"]].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="badge confirmed">Operational</span></td><td><button class="table-action">Monitor</button></td></tr>`).join("")}</tbody></table></section>`;
}

function adminAnalytics() {
  return `${pageHeading("AI analytics","Predictive insights, queue forecasts and operational performance")}
    <div class="dashboard-grid">
      <section class="panel">${panelHeader("Predicted activity","Next 7 days")}<div class="chart-wrap">${[44,52,68,82,76,58,48].map((h,i)=>`<div class="chart-column"><div class="chart-bar ${i===3?"current":""}" style="height:${h}%"></div><span>${["Mon","Tue","Wed","Thu","Fri","Sat","Sun"][i]}</span></div>`).join("")}</div></section>
      <section class="panel">${panelHeader("Congestion forecast")}<div style="padding:20px 4px"><span class="badge pending">High probability</span><h2 style="font-family:'Manrope';font-size:30px;margin:12px 0 4px">Thursday 11 AM</h2><p style="font-size:10px;color:var(--muted);line-height:1.6">Estimated 24% higher patient volume. Consider opening two additional consultation slots.</p><button class="btn btn-primary" style="margin-top:8px" data-action="recommend">Apply recommendation</button></div></section>
    </div>
    <section class="panel table-panel">${panelHeader("Waiting-time model")}<table class="data-table"><thead><tr><th>Department</th><th>Predicted wait</th><th>Model confidence</th><th>Actual average</th><th>Trend</th></tr></thead><tbody>${[["Cardiology","12 min","91%","14 min","Improving"],["Neurology","18 min","84%","20 min","Stable"],["Pediatrics","9 min","88%","11 min","Improving"]].map(r=>`<tr><td><strong>${r[0]}</strong></td><td>${r[1]}</td><td>${r[2]}</td><td>${r[3]}</td><td><span class="badge confirmed">${r[4]}</span></td></tr>`).join("")}</tbody></table></section>`;
}

function adminReports() {
  return `${pageHeading("Reports","Generate and export operational and clinical summaries.",'<button class="btn btn-primary" data-action="export"><span>↓</span> Export report</button>')}
    <div class="department-grid" style="grid-template-columns:repeat(4,1fr)">${[
      ["Operational summary","Appointments, queues and staffing"],["Patient activity","Registrations and attendance"],["Consultation report","Completed clinical visits"],["Waiting-time trends","Historical and predicted waits"]
    ].map((r,i)=>`<button class="department-card" data-report="${r[0]}"><span class="dept-icon">${["▦","♙","✚","⌁"][i]}</span><strong>${r[0]}</strong><small>${r[1]}</small></button>`).join("")}</div>`;
}

function settingsPage() {
  return `${pageHeading("Profile and settings","Manage account, security and notification preferences")}
    <div class="dashboard-grid"><section class="panel"><div class="panel-header"><h3>Profile information</h3></div><div class="form-grid"><div class="dash-field"><label>Full name</label><input value="${people[state.role].name}"></div><div class="dash-field"><label>Email</label><input value="${state.role}@claris.ai"></div><div class="dash-field"><label>Phone</label><input value="+1 555 014 882"></div><div class="dash-field"><label>Language</label><select><option>English</option><option>French</option></select></div><div class="dash-field wide"><label>Notifications</label><select><option>All important updates</option><option>Email only</option></select></div></div><button class="btn btn-primary" style="margin-top:16px" data-action="save">Save changes</button></section><section class="panel"><div class="panel-header"><h3>Security</h3></div><div class="form-grid"><div class="dash-field wide"><label>Current password</label><input type="password" value="clinicpass"></div><div class="dash-field wide"><label>New password</label><input type="password" placeholder="Enter a strong password"></div></div><button class="btn btn-secondary" style="margin-top:16px" data-action="password">Update password</button></section></div>`;
}

function bindDashboardEvents() {
  $$("[data-action]", $("#dashboardMain")).forEach(button => button.addEventListener("click", () => handleAction(button.dataset.action)));
  $$(".symptom-tags button", $("#dashboardMain")).forEach(button => button.addEventListener("click", () => button.classList.toggle("selected")));
  const chatForm = $("#chatForm");
  if (chatForm) chatForm.addEventListener("submit", event => {
    event.preventDefault();
    const input = $("#chatInput");
    const message = input.value.trim();
    if (!message) return;
    const messages = $("#chatMessages");
    messages.insertAdjacentHTML("beforeend", `<div class="chat-message user">${escapeHTML(message)}</div>`);
    input.value = "";
    setTimeout(() => {
      let reply = "Based on approved clinic information, please contact the appropriate department. ";
      if (/emergency|chest|breathing|severe/i.test(message)) reply = "<strong>Seek immediate medical attention.</strong> Emergency warning signs may require urgent professional care.";
      else reply += '<cite>Source: Claris Clinic Service Guide · Department Directory</cite>';
      messages.insertAdjacentHTML("beforeend", `<div class="chat-message bot">${reply}</div>`);
      messages.scrollTop = messages.scrollHeight;
    }, 450);
  });
  $$(".day-button", $("#dashboardMain")).forEach(button => button.addEventListener("click", () => {
    $$(".day-button", $("#dashboardMain")).forEach(d => d.classList.remove("active"));
    button.classList.add("active");
  }));
  $$(".filter-bar button", $("#dashboardMain")).forEach(button => button.addEventListener("click", () => {
    $$(".filter-bar button", $("#dashboardMain")).forEach(b => b.classList.remove("active"));
    button.classList.add("active");
  }));
}

function handleAction(action) {
  const actions = {
    book: () => openBookingModal(),
    addPatient: () => openSimpleModal("Register patient", patientForm()),
    addDoctor: () => openSimpleModal("Register doctor", doctorForm()),
    addDepartment: () => openSimpleModal("Add department", departmentForm()),
    newAppointment: () => openBookingModal(),
    save: () => toast("Changes saved successfully"),
    password: () => toast("Password updated securely"),
    assess: () => {
      const selected = $$(".symptom-tags button.selected", $("#dashboardMain")).map(b => b.textContent);
      const chest = selected.includes("Chest pain");
      $("#assessmentResult").innerHTML = chest
        ? '<div style="padding:12px;border-radius:8px;background:#fdecef;color:#a94e60;font-size:10px;line-height:1.6"><strong>Seek immediate medical attention.</strong><br>Chest pain can be an emergency. This is not a diagnosis.</div>'
        : '<div style="padding:12px;border-radius:8px;background:#eeecfa;color:#6558b4;font-size:10px;line-height:1.6"><strong>Possible department: General Medicine</strong><br>Schedule a visit for professional evaluation. This is not a diagnosis.</div>';
    },
    viewQueue: () => { state.section = "queue"; renderSideNav(); renderDashboard(); },
    record: () => openSimpleModal("Medical record", '<div style="line-height:1.8;font-size:11px"><strong>Consultation summary</strong><p>Patient is stable. Continue prescribed medication and attend follow-up in 30 days.</p><span style="color:var(--muted)">Recorded by Dr. Ada Rivers · Dec 18, 2026</span></div>'),
    consult: () => { state.section = "consultation"; renderSideNav(); renderDashboard(); },
    skip: () => toast("Patient moved to skipped status"),
    complete: () => toast("Consultation completed and record saved"),
    recommend: () => toast("Workload recommendation applied"),
    export: () => toast("Report export started"),
    doctorMenu: () => toast("Doctor management menu opened")
  };
  if (actions[action]) actions[action]();
}

function openBookingModal() {
  openSimpleModal("Book an appointment", `
    <div class="form-grid">
      <div class="dash-field wide"><label>Department</label><select id="bookingDepartment"><option>Cardiology</option><option>Neurology</option><option>Pediatrics</option><option>Dermatology</option><option>General Medicine</option></select></div>
      <div class="dash-field"><label>Doctor</label><select id="bookingDoctor"><option>Dr. Ada Rivers</option><option>Dr. Liam Cole</option><option>Dr. Maya Patel</option></select></div>
      <div class="dash-field"><label>Date</label><input type="date" value="2026-12-29"></div>
      <div class="dash-field wide"><label>Recommended slots</label><div class="symptom-tags"><button type="button">09:00 AM</button><button type="button" class="selected">10:30 AM</button><button type="button">13:15 PM</button><button type="button">15:30 PM</button></div></div>
      <div class="dash-field wide"><label>Reason for visit</label><textarea placeholder="Briefly describe the reason for your appointment"></textarea></div>
    </div>`);
  $$(".symptom-tags button", $("#appModal")).forEach(button => button.addEventListener("click", () => {
    $$(".symptom-tags button", $("#appModal")).forEach(b => b.classList.remove("selected"));
    button.classList.add("selected");
  }));
  const footer = $(".modal-footer", $("#appModal"));
  if (footer) {
    const old = $(".btn-primary", footer);
    if (old) old.onclick = () => { closeModal(); toast("Appointment requested successfully"); };
  }
}

function patientForm() {
  return `<div class="form-grid"><div class="dash-field"><label>Full name</label><input placeholder="Patient name"></div><div class="dash-field"><label>Date of birth</label><input type="date"></div><div class="dash-field"><label>Email</label><input type="email" placeholder="name@example.com"></div><div class="dash-field"><label>Phone</label><input placeholder="+1 555 000 000"></div><div class="dash-field wide"><label>Department</label><select><option>General Medicine</option><option>Cardiology</option><option>Neurology</option></select></div></div>`;
}
function doctorForm() {
  return `<div class="form-grid"><div class="dash-field"><label>Full name</label><input placeholder="Dr. Name"></div><div class="dash-field"><label>Speciality</label><select><option>Cardiology</option><option>Neurology</option><option>Dermatology</option></select></div><div class="dash-field"><label>Email</label><input type="email" placeholder="doctor@claris.ai"></div><div class="dash-field"><label>License number</label><input placeholder="License ID"></div></div>`;
}
function departmentForm() {
  return `<div class="form-grid"><div class="dash-field wide"><label>Department name</label><input placeholder="Department name"></div><div class="dash-field wide"><label>Service description</label><textarea placeholder="Describe department services"></textarea></div></div>`;
}

function openSimpleModal(title, body) {
  $("#appModal").innerHTML = `<div class="modal-header"><h3>${title}</h3><button class="modal-close" data-modal-close>×</button></div><div class="modal-body">${body}</div><div class="modal-footer"><button class="btn" style="background:#f2f3f7" data-modal-close>Cancel</button><button class="btn btn-primary" data-modal-confirm>Confirm</button></div>`;
  $("#modalBackdrop").classList.remove("hidden");
  $$("[data-modal-close]", $("#appModal")).forEach(b => b.addEventListener("click", closeModal));
  const confirm = $('[data-modal-confirm]', $("#appModal"));
  if (confirm) confirm.addEventListener("click", () => { closeModal(); toast("Request completed successfully"); });
}
function closeModal() { $("#modalBackdrop").classList.add("hidden"); }

function toast(message) {
  const el = document.createElement("div");
  el.className = "toast";
  el.innerHTML = `<i></i><span>${escapeHTML(message)}</span>`;
  $("#toastRegion").appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
function escapeHTML(text) {
  return text.replace(/[&<>"']/g, char => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[char]));
}

// Public interactions
$$("[data-auth]").forEach(button => button.addEventListener("click", event => {
  event.preventEvent?.();
  event.preventDefault();
  showAuth(button.dataset.auth);
}));
$$("[data-public]").forEach(button => button.addEventListener("click", event => {
  event.preventDefault();
  showPublic();
}));
$("#authSwitch").addEventListener("click", () => {
  state.authMode = state.authMode === "login" ? "register" : "login";
  updateAuthUI();
});
$("#togglePassword").addEventListener("click", () => {
  const input = $('#authForm input[name="password"]');
  input.type = input.type === "password" ? "text" : "password";
});
$$("[data-role]").forEach(button => button.addEventListener("click", () => {
  $$("[data-role]").forEach(b => b.classList.remove("active"));
  button.classList.add("active");
}));
$("#authForm").addEventListener("submit", event => {
  event.preventDefault();
  const role = $(".role-picker button.active").dataset.role;
  showDashboard(role);
  toast(`${people[role].role} dashboard loaded`);
});
$("#menuToggle").addEventListener("click", () => $("#publicNav").classList.toggle("open"));
$("#exploreServices").addEventListener("click", () => $("#services").scrollIntoView({ behavior:"smooth" }));
$$(".department-card[data-department]").forEach(card => card.addEventListener("click", () => {
  showAuth("register");
}));
window.addEventListener("scroll", () => $("#topbar").classList.toggle("scrolled", window.scrollY > 30));
$("#mobileMenu").addEventListener("click", () => $("#sidebar").classList.toggle("open"));
$("#logoutBtn").addEventListener("click", () => { showPublic(); toast("You have been signed out"); });
$("#modalBackdrop").addEventListener("click", event => { if (event.target === $("#modalBackdrop")) closeModal(); });
$("#notificationBtn").addEventListener("click", () => toast("You have 3 new clinic notifications"));
