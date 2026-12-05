import { test } from "node:test";
import assert from "node:assert/strict";
import { checkDate, cleanText, normalizePhone, validateAppointment, validateContact } from "../src/lib/validation";

const NOW = new Date("2026-06-10T09:00:00Z"); // 12:00 in Cairo

test("normalizePhone accepts Egyptian mobiles in local and international form", () => {
  assert.equal(normalizePhone("01012345678"), "+201012345678");
  assert.equal(normalizePhone("010 1234 5678"), "+201012345678");
  assert.equal(normalizePhone("+20 101 234 5678"), "+201012345678");
  assert.equal(normalizePhone("00201512345678"), "+201512345678");
  assert.equal(normalizePhone("٠١٠١٢٣٤٥٦٧٨"), "+201012345678");
});

test("normalizePhone accepts other countries only with a country code", () => {
  assert.equal(normalizePhone("+966501234567"), "+966501234567");
  assert.equal(normalizePhone("501234567"), null);
});

test("normalizePhone rejects invalid numbers", () => {
  for (const bad of ["0101234567", "01312345678", "abc", "+20123", "+201312345678", ""]) assert.equal(normalizePhone(bad), null, bad);
});

test("cleanText removes markup characters and control characters", () => {
  assert.equal(cleanText("  <b>Ali</b>\u0007  "), "bAli/b");
  assert.equal(cleanText("a\n\n\n\nb", true), "a\n\nb");
  assert.equal(cleanText(42), "");
});

test("checkDate uses the Cairo calendar and the booking window", () => {
  assert.equal(checkDate("2026-06-10", NOW), null);
  assert.equal(checkDate("2026-06-09", NOW), "datePast");
  assert.equal(checkDate("2026-09-08", NOW), null);
  assert.equal(checkDate("2026-09-09", NOW), "dateFar");
  assert.equal(checkDate("2026-02-30", NOW), "dateInvalid");
  assert.equal(checkDate("", NOW), "required");
});

const valid = { name: "مريم", phone: "01012345678", service: "teeth-whitening", date: "2026-06-12", time: "evening", notes: "" };

test("validateAppointment accepts a complete request and normalizes the phone", () => {
  const r = validateAppointment(valid, NOW);
  assert.equal(r.ok, true);
  assert.equal(r.data.phone, "+201012345678");
});

test("validateAppointment reports each problem with a code", () => {
  const r = validateAppointment({ name: "a", phone: "123", service: "haircut", date: "2020-01-01", time: "midnight", notes: "x".repeat(601) }, NOW);
  assert.equal(r.ok, false);
  assert.deepEqual(r.errors, { name: "nameShort", phone: "phone", service: "service", date: "datePast", time: "time", notes: "tooLong" });
});

test("validateAppointment accepts a consultation without a specific service", () => {
  assert.equal(validateAppointment({ ...valid, service: "consultation" }, NOW).ok, true);
});

test("validateContact requires a message and checks optional email", () => {
  const r = validateContact({ name: "Omar", phone: "01112345678", email: "not-an-email", message: "short" });
  assert.deepEqual(r.errors, { email: "email", message: "messageShort" });
  assert.equal(validateContact({ name: "Omar", phone: "01112345678", email: "", message: "I have a question about braces." }).ok, true);
});
