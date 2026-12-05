import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { POST as appointmentPOST } from "../src/app/api/appointments/route";
import { POST as contactPOST } from "../src/app/api/contact/route";
import { clinicToday } from "../src/lib/validation";

let tmp = "";
let cwd = "";
let ip = 0;
before(async () => {
  tmp = await mkdtemp(path.join(os.tmpdir(), "dental-api-"));
  cwd = process.cwd();
  process.chdir(tmp);
});
after(async () => {
  process.chdir(cwd);
  await rm(tmp, { recursive: true, force: true });
});

const request = (url: string, body: unknown, headers: Record<string, string> = {}) =>
  new Request(`http://localhost:3000${url}`, {
    method: "POST",
    headers: { "content-type": "application/json", origin: "http://localhost:3000", host: "localhost:3000", "x-forwarded-for": `10.0.0.${++ip}`, ...headers },
    body: JSON.stringify(body),
  });

const booking = () => ({
  name: "Test Patient",
  phone: "01012345678",
  service: "dental-cleaning",
  date: clinicToday(),
  time: "morning",
  notes: "",
  website: "",
  startedAt: Date.now() - 10_000,
  locale: "en",
});

test("returns 503 not_configured when no storage is set up (nothing is pretended)", async () => {
  delete process.env.STORAGE_DRIVER;
  const res = await appointmentPOST(request("/api/appointments", booking()));
  assert.equal(res.status, 503);
  assert.deepEqual(await res.json(), { ok: false, code: "not_configured" });
});

test("stores a valid request with the file driver and returns a reference", async () => {
  process.env.STORAGE_DRIVER = "file";
  const res = await appointmentPOST(request("/api/appointments", booking()));
  assert.equal(res.status, 201);
  const body = await res.json();
  assert.match(body.reference, /^[0-9A-F]{8}$/);
  const saved = JSON.parse((await readFile(path.join(tmp, ".data", "appointment_requests.jsonl"), "utf8")).trim());
  assert.equal(saved.phone, "+201012345678");
  assert.equal(saved.service, "dental-cleaning");
  assert.equal(saved.locale, "en");
});

test("returns field errors for invalid input", async () => {
  process.env.STORAGE_DRIVER = "file";
  const res = await appointmentPOST(request("/api/appointments", { ...booking(), phone: "12" }));
  assert.equal(res.status, 422);
  assert.deepEqual((await res.json()).errors, { phone: "phone" });
});

test("rejects cross-origin posts, honeypot hits and instant submissions", async () => {
  process.env.STORAGE_DRIVER = "file";
  assert.equal((await appointmentPOST(request("/api/appointments", booking(), { origin: "https://evil.example" }))).status, 403);
  assert.equal((await appointmentPOST(request("/api/appointments", { ...booking(), website: "spam.biz" }))).status, 400);
  assert.equal((await appointmentPOST(request("/api/appointments", { ...booking(), startedAt: Date.now() }))).status, 400);
});

test("rate-limits repeated submissions from one address", async () => {
  process.env.STORAGE_DRIVER = "file";
  const statuses: number[] = [];
  for (let i = 0; i < 6; i++) statuses.push((await appointmentPOST(request("/api/appointments", booking(), { "x-forwarded-for": "10.9.9.9" }))).status);
  assert.deepEqual(statuses, [201, 201, 201, 201, 201, 429]);
});

test("contact form stores messages", async () => {
  process.env.STORAGE_DRIVER = "file";
  const res = await contactPOST(request("/api/contact", { name: "Omar", phone: "01112345678", email: "omar@example.com", message: "Do you open on Fridays?", website: "", startedAt: Date.now() - 5000 }));
  assert.equal(res.status, 201);
});
