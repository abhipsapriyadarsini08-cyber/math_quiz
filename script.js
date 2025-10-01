function checkAnswers() {
  let answers = {
    q1: "b",
    q2: "b",
    q3: "b",
    q4: "c",
    q5: "a",
    q6: "b",
    q7: "a",
    q8: "b",
    q9: "a",
    q10: "b"
  };

  let score = 0;
  let form = document.forms["quizForm"];

  for (let q in answers) {
    if (form[q].value === answers[q]) {
      score++;
    }
  }

  document.getElementById("result").innerHTML =
    "🎉 You scored " + score + " out of 10";
}