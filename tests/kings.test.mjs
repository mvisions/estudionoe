import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spanishKingQuestions } from "../aula/reyes-espana-questions.mjs";

test("La guía y el test incluyen los reyes y sus fechas de inicio", () => {
  const guide = readFileSync(new URL("../aula/reyes-espana.html", import.meta.url), "utf8");
  const testPage = readFileSync(new URL("../aula/reyes-espana-test.html", import.meta.url), "utf8");

  assert.match(guide, /youtube\.com\/results\?search_query=Historia\+de\+España/);
  assert.match(guide, /href="\.\/reyes-espana-test\.html">Empezar el test/);
  assert.match(testPage, /href="\.\/reyes-espana\.html">← Volver a los reyes de España/);
  assert.equal(spanishKingQuestions.length, 16);
  assert.equal(new Set(spanishKingQuestions.map(question => question.id)).size, 16);

  for (const question of spanishKingQuestions) {
    assert.equal(question.type, "choice");
    assert.equal(question.options.length, 3);
    assert.equal(question.options[question.answer].match(/^\d{4}$/)?.[0], question.options[question.answer]);
  }
});
