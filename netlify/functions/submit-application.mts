import { randomBytes } from "node:crypto";
import type { Config } from "@netlify/functions";

export const config: Config = { path: "/submit-application" };

function escapeHtml(value: string) {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

function page(title: string, content: string, status = 200) {
  return new Response(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <link rel="stylesheet" href="/style.css">
  <script src="/script.js" defer></script>
</head>
<body>
  <main class="container">${content}</main>
</body>
</html>`, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "private, no-store"
    }
  });
}

function errorPage(messages: string[], status: number) {
  return page("Check Your Application", `
    <div class="header"><h1>Check Your Application</h1></div>
    <div class="error-box"><ul>${messages.map((message) => `<li>${escapeHtml(message)}</li>`).join("")}</ul></div>
    <a href="/" class="btn btn-outline">Return to the Form</a>
  `, status);
}

function summarySection(title: string, fields: [string, string][]) {
  const rows = fields.map(([label, value]) => `<tr><th scope="row">${label}</th><td>${escapeHtml(value)}</td></tr>`);
  return `<h2 class="section-title">${title}</h2><table class="summary-table">${rows.join("")}</table>`;
}

export default async function submitApplication(request: Request) {
  if (request.method === "GET" || request.method === "HEAD") {
    return new Response(null, { status: 303, headers: { Location: "/" } });
  }
  if (request.method !== "POST") {
    return new Response(null, { status: 405, headers: { Allow: "GET, HEAD, POST" } });
  }

  const contentType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (contentType !== "application/x-www-form-urlencoded") {
    return errorPage(["Please submit the student application form."], 415);
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return errorPage(["The form could not be read. Please try again."], 400);
  }

  const errors: string[] = [];
  function field(name: string, label: string, isValid: (value: string) => boolean, hint: string) {
    const entries = form.getAll(name);
    const value = typeof entries[0] === "string" ? entries[0].trim() : "";
    if (entries.length !== 1 || !isValid(value)) errors.push(`${label}: ${hint}`);
    return value;
  }

  function text(name: string, label: string, limit: number) {
    return field(name, label, (value) => value.length > 0 && value.length <= limit, `enter up to ${limit} characters.`);
  }

  function option(name: string, label: string, choices: string[]) {
    return field(name, label, (value) => choices.includes(value), "select one of the listed options.");
  }

  function phone(name: string, label: string) {
    return field(name, label, (value) => /^[0-9]{10}$/.test(value), "enter exactly 10 digits.");
  }

  const fullName = text("fullname", "Student Full Name", 120);
  const birthDate = field("dob", "Date of Birth", (value) => {
    if (!/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(value) || value.startsWith("0000")) return false;
    const date = new Date(`${value}T00:00:00Z`);
    return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value && date <= new Date();
  }, "enter a valid date that is not in the future.");
  const gender = option("gender", "Gender", ["Male", "Female", "Other"]);
  const bloodGroup = option("bloodgroup", "Blood Group", ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"]);
  const email = field("email", "Student Email", (value) => value.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value), "enter a valid email address.");
  const studentPhone = phone("phone", "Student Phone");
  const guardian = text("guardian", "Parent / Guardian Name", 120);
  const guardianPhone = phone("guardianPhone", "Parent / Guardian Phone");
  const department = option("department", "Department Applying For", [
    "Computer Science & Engineering", "Electronics & Communication", "Mechanical Engineering", "Civil Engineering", "Information Science"
  ]);
  const previousSchool = text("prevSchool", "Previous School / PU College", 200);
  const percentage = field("percentage", "12th / PUC Percentage", (value) => {
    const number = Number(value);
    return /^-?(?:[0-9]+(?:\.[0-9]+)?|\.[0-9]+)(?:e[+-]?[0-9]+)?$/i.test(value)
      && number >= 0 && number <= 100 && number === Number(number.toFixed(1));
  }, "enter a number from 0 to 100 with at most one decimal place.");
  const passYear = option("passYear", "Year of Passing", ["2026", "2025", "2024"]);
  const allowedActivities = ["Sports", "Robotics", "Music & Arts", "Debate Club", "NCC / NSS"];
  const activities = [...new Set(form.getAll("activities[]"))];
  if (activities.some((value) => typeof value !== "string" || !allowedActivities.includes(value))) {
    errors.push("Extracurricular Interests: select only the listed options.");
  }
  const city = text("city", "City", 100);
  const state = text("state", "State", 100);
  const address = text("address", "Residential Address", 1000);
  field("declaration", "Declaration", (value) => value === "accepted", "accept the declaration before submitting.");

  if (errors.length > 0) return errorPage(errors, 422);

  const reference = `ADM-2026-${randomBytes(6).toString("hex").toUpperCase()}`;
  const submittedAt = new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium", timeStyle: "short", timeZone: "Asia/Kolkata"
  }).format(new Date());

  return page("Student Application Summary", `
    <div class="header">
      <span class="badge">Summary Ready</span>
      <h1>Student Application Summary</h1>
      <p>Undergraduate Admissions | Academic Year 2026–2027</p>
    </div>
    <div class="meta">
      <div><strong>Summary Reference:</strong> ${reference}</div>
      <div><strong>Generated On:</strong> ${submittedAt} IST</div>
    </div>
    ${summarySection("Personal Information", [
      ["Student Full Name", fullName], ["Date of Birth", birthDate], ["Gender", gender],
      ["Blood Group", bloodGroup], ["Student Email", email], ["Student Phone", studentPhone],
      ["Parent / Guardian Name", guardian], ["Parent / Guardian Phone", guardianPhone]
    ])}
    ${summarySection("Academic Details", [
      ["Department Applied", department], ["Previous School / College", previousSchool],
      ["12th / PUC Percentage", `${Number(percentage)}%`], ["Year of Passing", passYear],
      ["Extracurricular Interests", activities.join(", ") || "None selected"]
    ])}
    ${summarySection("Contact Address", [["City & State", `${city}, ${state}`], ["Residential Address", address]])}
    <p class="form-note">This summary is for your records. The application was not saved or sent to an admissions office.</p>
    <div class="actions no-print">
      <button type="button" id="printApplication" class="btn btn-primary">Print Application</button>
      <a href="/" class="btn btn-outline">Start Another Application</a>
    </div>
  `);
}
