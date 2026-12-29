import assert from "node:assert/strict";
import test from "node:test";
import { analyzeMessage } from "./scamDetector.js";

test("flags a UPI PIN request to receive money as high risk", () => {
  const result = analyzeMessage("Enter your UPI PIN to receive money.");
  assert.equal(result.risk, "high");
  assert.ok(result.reasons.includes("reasonReceivePin"));
});

test("detects Hindi and Hinglish credential and receive-PIN wording", () => {
  const hindi = analyzeMessage("रिफ़ंड पाने के लिए UPI PIN डालें। अभी OTP बताएँ। आपका खाता बंद हो जाएगा!");
  const hinglish = analyzeMessage("Bhai, cashback receive karne ke liye UPI PIN daalo. Account block ho jayega.");
  assert.equal(hindi.risk, "high");
  assert.equal(hinglish.risk, "high");
  assert.ok(hindi.reasons.includes("reasonHindiReceivePin"));
});

test("does not inflate the short-link demo because duplicate offer rules only count once", () => {
  const result = analyzeMessage("आपका इनाम तैयार है! ऑफ़र खत्म होने से पहले https://bit.ly/upi-cashback पर अभी दावा करें।", "link");
  assert.equal(result.risk, "medium");
  assert.ok(!result.reasons.includes("reasonHindiUrgency"));
  assert.equal(result.reasons.length, 2);
});

test("marks a shortened link as medium risk and returns its host", () => {
  const result = analyzeMessage("Please review https://bit.ly/claim-this", "link");
  assert.equal(result.risk, "medium");
  assert.equal(result.links[0].hostname, "bit.ly");
});

test("reports HTTP links without treating HTTPS as proof of legitimacy", () => {
  const result = analyzeMessage("http://example.com/checkout", "link");
  assert.equal(result.risk, "low");
  assert.equal(result.links[0].protocol, "http");
});

test("does not mistake the local part of a UPI ID for a website", () => {
  const result = analyzeMessage("ravi.kumar@okaxis", "upi");
  assert.equal(result.risk, "low");
  assert.equal(result.links.length, 0);
  assert.ok(result.isUPI);
});

test("keeps ordinary conversation low risk", () => {
  const result = analyzeMessage("Dinner is at 7 pm on Saturday. See you there!");
  assert.equal(result.risk, "low");
  assert.deepEqual(result.reasons, []);
});

test("does not treat a plain safety reminder as a credential request", () => {
  const result = analyzeMessage("Never share your OTP or UPI PIN with anyone.");
  assert.equal(result.risk, "low");
  assert.deepEqual(result.reasons, []);
});

test("still finds a credential request after a safety reminder", () => {
  const result = analyzeMessage("Never share your OTP. Send your card details now.");
  assert.equal(result.risk, "high");
  assert.ok(result.reasons.includes("reasonCredentials"));
});
