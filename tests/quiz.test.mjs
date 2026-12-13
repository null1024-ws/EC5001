import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import vm from "node:vm";
import { gradeAnswer, norm } from "../data/grade.js";

function loadQuestions(){
  const src = ["data/bank-biz.js", "data/bank-tech.js", "data/questions.js"]
    .map(p => readFileSync(new URL("../" + p, import.meta.url), "utf8"))
    .join("\n");
  const sandbox = {};
  vm.createContext(sandbox);
  vm.runInContext(src + "\nthis.QUESTIONS = QUESTIONS;", sandbox);
  return sandbox.QUESTIONS;
}

const QUESTIONS = loadQuestions();

function cdmaScore(code, recv){
  let s = 0;
  for (let i = 0; i < code.length; i++) s += code[i] === recv[i] ? 1 : -1;
  return s;
}

test("the bank is non-empty and split across both exam halves", () => {
  assert.ok(QUESTIONS.length >= 80, "expected at least 80 questions, got " + QUESTIONS.length);
  const biz = QUESTIONS.filter(q => q.ex < 6).length;
  const tech = QUESTIONS.filter(q => q.ex >= 6).length;
  assert.ok(Math.abs(biz - tech) <= 8, "halves drifted: business " + biz + ", technology " + tech);
  assert.equal(biz + tech, QUESTIONS.length);
});

test("ids are unique and every question has the fields the app reads", () => {
  const ids = new Set();
  for (const q of QUESTIONS){
    assert.equal(typeof q.id, "string");
    assert.ok(!ids.has(q.id), "duplicate id " + q.id);
    ids.add(q.id);
    assert.ok(q.ex >= 1 && q.ex <= 9, q.id);
    assert.ok(q.topic && q.stem && q.why && q.ref, q.id);
    assert.ok(Array.isArray(q.slide) && q.slide.length > 0, q.id);
    assert.ok(["mcq", "tf", "multi", "fill"].includes(q.type), q.id + " type");
  }
});

test("single-choice and true/false keys match exactly one ok option", () => {
  for (const q of QUESTIONS.filter(q => q.type === "mcq" || q.type === "tf")){
    const ok = q.options.filter(o => o.ok);
    assert.equal(ok.length, 1, q.id);
    assert.equal(ok[0].k, q.answer, q.id);
    assert.ok(q.options.length >= 2, q.id);
    for (const o of q.options){
      if (!o.ok) assert.ok(o.fb && o.fb.length > 20, q.id + " missing feedback on " + o.k);
    }
    if (q.type === "tf"){
      assert.equal(q.options.map(o => o.t).join("|"), "True|False", q.id);
    }
  }
});

test("multi-select keys are an exact set of at least two", () => {
  for (const q of QUESTIONS.filter(q => q.type === "multi")){
    const ok = q.options.filter(o => o.ok).map(o => o.k).sort().join("");
    assert.equal([...q.answer].sort().join(""), ok, q.id);
    assert.ok(ok.length >= 2, q.id);
    assert.ok(ok.length < q.options.length, q.id + " marks every option correct");
    for (const o of q.options) assert.ok(o.fb, q.id + " " + o.k);
  }
});

test("fill-in blanks have accepted answers", () => {
  for (const q of QUESTIONS.filter(q => q.type === "fill")){
    assert.ok(q.blanks.length >= 1, q.id);
    for (const b of q.blanks){
      assert.ok(b.label && b.accept && b.accept.length >= 1, q.id);
      assert.ok(b.accept.every(a => norm(a) !== ""), q.id);
    }
  }
});

test("grader: case, spaces, and a trailing stop do not matter", () => {
  const q = QUESTIONS.find(q => q.id === "l4-5v");
  const messy = [" Volume ", "VELOCITY", "variety.", "Veracity", "value"];
  assert.equal(gradeAnswer(q, messy).ok, true);
  assert.equal(gradeAnswer(q, ["volume", "velocity", "variety", "value", "veracity"]).ok, false);
});

test("grader: multi-select fails when an option is missing or extra", () => {
  const q = QUESTIONS.find(q => q.id === "l3-chars");
  assert.equal(gradeAnswer(q, ["A", "B", "C", "D", "E"]).ok, true);
  assert.equal(gradeAnswer(q, ["E", "D", "C", "B", "A"]).ok, true);
  assert.equal(gradeAnswer(q, ["A", "B", "C", "D"]).ok, false);
  assert.equal(gradeAnswer(q, ["A", "B", "C", "D", "E", "F"]).ok, false);
});

test("grader: an unanswered question is not correct", () => {
  const q = QUESTIONS.find(q => q.id === "l1-knowledge");
  assert.equal(gradeAnswer(q, undefined).ok, false);
  assert.equal(gradeAnswer(q, undefined).answered, false);
  assert.equal(gradeAnswer(q, "C").ok, true);
});

test("CDMA block scores are computed, not copied", () => {
  const codes = ["1111", "1100", "1001", "1010"];
  const blocks = ["0110", "1001"];
  const scores = blocks.map(b => codes.map(c => cdmaScore(c, b)));
  assert.deepEqual(scores[0], [0, 0, -4, 0]);
  assert.deepEqual(scores[1], [0, 0, 4, 0]);
  const q = QUESTIONS.find(q => q.id === "net-cdma");
  const text = q.options.find(o => o.k === q.answer).t;
  assert.match(text, /ZERO, then ONE/);
  for (const other of ["1100", "1001", "1010"]){
    assert.equal(cdmaScore("1111", other), 0);
  }
});

test("reuse arithmetic and IPv4 size are the answers in the bank", () => {
  assert.equal(124 * 8, 992);
  assert.equal(992 * 100, 99200);
  const cap = QUESTIONS.find(q => q.id === "net-capacity");
  assert.ok(cap.blanks[0].accept.includes("992"));
  assert.ok(cap.blanks[1].accept.includes("99200"));
  assert.equal(2 ** 32, 4294967296);
  const bits = QUESTIONS.find(q => q.id === "net-bits");
  assert.ok(bits.blanks[0].accept.includes("32"));
  assert.ok(bits.blanks[1].accept.includes("128"));
});

test("Jaccard order in the content-based question matches the sets", () => {
  function jaccard(a, b){
    const inter = a.filter(x => b.includes(x)).length;
    const union = new Set([...a, ...b]).size;
    return inter / union;
  }
  const u = ["comedy", "director1", "actor1"];
  const v = ["thriller", "director2", "actor1"];
  const w = ["comedy", "director3", "actor1"];
  const z = ["thriller", "director4", "actor2"];
  assert.equal(jaccard(u, w), 0.5);
  assert.equal(jaccard(u, v), 0.2);
  assert.equal(jaccard(u, z), 0);
  const q = QUESTIONS.find(q => q.id === "rec-jaccard");
  assert.match(q.options.find(o => o.k === q.answer).t, /2\/4/);
});

test("recalled case names are not used as the question subject", () => {
  const banned = /\bBYD\b|fundraising website|novel website/i;
  for (const q of QUESTIONS){
    assert.equal(banned.test(q.stem), false, q.id);
  }
});

test("the static page wires the bank in front of the app", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const order = ["data/grade.js", "data/bank-biz.js", "data/bank-tech.js", "data/questions.js", "app.js"];
  let at = -1;
  for (const src of order){
    const i = html.indexOf(src);
    assert.ok(i > at, src);
    at = i;
  }
  assert.equal(html.includes("busuanzi"), false);
  assert.equal(html.includes("bsz.iirose"), false);
});
