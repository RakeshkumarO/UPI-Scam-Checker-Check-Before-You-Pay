import { useState } from "react";
import { useLanguage } from "../App.jsx";

const signalCards = [
  ["01", "signalCredentials", "signalCredentialsBody", "PIN / OTP"],
  ["02", "signalReceive", "signalReceiveBody", "₹ →"],
  ["03", "signalUrgency", "signalUrgencyBody", "!"],
  ["04", "signalOffers", "signalOffersBody", "✳"],
  ["05", "signalLinks", "signalLinksBody", "↗"],
  ["06", "signalApps", "signalAppsBody", "▣"],
];

const safeHabitKeys = ["safeHabit1", "safeHabit2", "safeHabit3", "safeHabit4", "safeHabit5"];

export default function LearnPage() {
  const { t } = useLanguage();
  const [questionIndex, setQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [answer, setAnswer] = useState(null);
  const questions = t("quizQuestions");
  const finished = questionIndex >= questions.length;

  function chooseAnswer(choice) {
    if (answer !== null || finished) return;
    setAnswer(choice);
    if (choice === questions[questionIndex].answer) setScore((current) => current + 1);
  }

  function nextQuestion() {
    if (answer === null) return;
    setQuestionIndex((current) => current + 1);
    setAnswer(null);
  }

  function restartQuiz() {
    setQuestionIndex(0);
    setScore(0);
    setAnswer(null);
  }

  return (
    <div className="page-content learn-page">
      <section className="page-intro">
        <span className="eyebrow">{t("learnKicker")}</span>
        <h1>{t("learnTitle")}</h1>
        <p>{t("learnSubtitle")}</p>
      </section>

      <section className="signal-section" aria-labelledby="signals-title">
        <div className="section-title-row">
          <div>
            <span className="section-index">{t("fieldGuideKicker")}</span>
            <h2 id="signals-title">{t("learnTitle")}</h2>
          </div>
          <span className="section-stamp" aria-hidden="true">₹</span>
        </div>
        <div className="signal-grid">
          {signalCards.map(([number, title, body, symbol]) => (
            <article className="signal-card surface" key={title}>
              <div className="signal-card-top">
                <span className="signal-number">{number}</span>
                <span className="signal-symbol" aria-hidden="true">{symbol}</span>
              </div>
              <h3>{t(title)}</h3>
              <p>{t(body)}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="learn-bottom-grid">
        <section className="habits-card surface" aria-labelledby="habits-title">
          <span className="section-index">{t("safeHabitsKicker")}</span>
          <h2 id="habits-title">{t("safeHabitsTitle")}</h2>
          <ol className="habit-list">
            {safeHabitKeys.map((key, index) => (
              <li key={key}><span>{String(index + 1).padStart(2, "0")}</span><p>{t(key)}</p></li>
            ))}
          </ol>
        </section>

        <section className="quiz-card surface" aria-labelledby="quiz-title">
          <span className="section-index">{t("quizKicker")}</span>
          <h2 id="quiz-title">{t("quizTitle")}</h2>
          <p className="quiz-intro">{t("quizIntro")}</p>
          {finished ? (
            <div className="quiz-finish">
              <span className="quiz-finish-mark" aria-hidden="true">✓</span>
              <p>{t("quizDone").replace("{score}", String(score))}</p>
              <button className="secondary-button" type="button" onClick={restartQuiz}>{t("quizRestart")}</button>
            </div>
          ) : (
            <>
              <div className="quiz-meta">
                <span>{t("quizProgress").replace("{n}", String(questionIndex + 1))}</span>
                <span>{t("quizScore").replace("{n}", String(score))}</span>
              </div>
              <div className="quiz-progress-track" aria-hidden="true">
                <span style={{ width: `${(questionIndex / questions.length) * 100}%` }} />
              </div>
              <p className="quiz-question">{questions[questionIndex].q}</p>
              <div className="quiz-options">
                {questions[questionIndex].options.map((option, index) => {
                  const isCorrect = index === questions[questionIndex].answer;
                  const isSelected = answer === index;
                  const style = answer === null ? "" : isCorrect ? " correct" : isSelected ? " incorrect" : "";
                  return (
                    <button
                      className={`quiz-option${style}`}
                      type="button"
                      disabled={answer !== null}
                      key={option}
                      onClick={() => chooseAnswer(index)}
                    >
                      <span>{String.fromCharCode(65 + index)}</span>{option}
                    </button>
                  );
                })}
              </div>
              {answer !== null && (
                <p className={`quiz-feedback${answer === questions[questionIndex].answer ? " is-correct" : " is-wrong"}`} aria-live="polite">
                  {t(answer === questions[questionIndex].answer ? "quizCorrect" : "quizWrong")}
                </p>
              )}
              <div className="quiz-footer">
                <span className="quiz-progress-count">{questionIndex + 1} / {questions.length}</span>
                <button className="primary-button small-button" type="button" disabled={answer === null} onClick={nextQuestion}>
                  {questionIndex === questions.length - 1 ? t("quizFinish") : t("quizNext")} <span aria-hidden="true">→</span>
                </button>
              </div>
            </>
          )}
        </section>
      </section>
    </div>
  );
}
