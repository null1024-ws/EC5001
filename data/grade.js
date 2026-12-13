/* Shared grader. Loaded as a classic script in the browser, and required by the tests. */
function norm(s){
  return String(s == null ? "" : s)
    .normalize("NFKC").toLowerCase()
    .replace(/[\s\u3000]+/g, "")
    .replace(/[。，、；：;!?！？"'`’“”()（）\[\]【】]/g, "")
    .replace(/[.。]+$/g, "")
    .replace(/%/g, "");
}

function gradeAnswer(q, a){
  if (q.type === "mcq" || q.type === "tf") return { ok: a === q.answer, answered: !!a };
  if (q.type === "multi"){
    const sel = Array.isArray(a) ? a.slice() : [];
    const ans = q.answer;
    const ok = sel.length === ans.length && ans.every(k => sel.indexOf(k) >= 0);
    return {
      ok,
      answered: sel.length > 0,
      missed: ans.filter(k => sel.indexOf(k) < 0),
      extra: sel.filter(k => ans.indexOf(k) < 0)
    };
  }
  const vals = Array.isArray(a) ? a : [];
  const per = q.blanks.map((b, i) => norm(vals[i] || "") !== "" && b.accept.some(acc => norm(acc) === norm(vals[i] || "")));
  return { ok: per.length > 0 && per.every(Boolean), answered: per.some(Boolean), per, vals };
}

if (typeof module !== "undefined" && module.exports){
  module.exports = { norm, gradeAnswer };
}
