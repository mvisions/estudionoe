import { spanishKingQuestions } from "./reyes-espana-questions.mjs";
import { mountWorksheetQuiz } from "./worksheet-quiz.mjs?v=20261124-french";

const form = document.querySelector("#kings-quiz");
if (form) {
  mountWorksheetQuiz({
    form,
    container: document.querySelector("#kings-questions"),
    result: document.querySelector("#kings-result"),
    questions: spanishKingQuestions,
    itemName: "preguntas",
  });
}
