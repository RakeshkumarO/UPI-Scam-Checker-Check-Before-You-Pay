import { useState } from "react";
import { useLanguage } from "../App.jsx";
import ResultCard from "../components/ResultCard.jsx";
import { samples } from "../i18n.js";
import { analyzeMessage } from "../lib/scamDetector.js";

const sampleOrder = [
  ["scam", "sampleBank"],
  ["hinglish", "sampleHinglish"],
  ["link", "sampleLink"],
  ["genuine", "sampleGenuine"],
];

export default function CheckPage() {
  const { language, t } = useLanguage();
  const [text, setText] = useState("");
  const [type, setType] = useState("message");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function checkMessage(value = text, currentType = type) {
    const trimmed = value.trim();
    if (!trimmed) {
      setError(t("checkEmpty"));
      setResult(null);
      return;
    }
    setError("");
    setResult(analyzeMessage(trimmed, currentType));
  }

  function fillSample(name) {
    const sample = samples[name];
    const sampleText = sample[language];
    setText(sampleText);
    setType(sample.type);
    setError("");
    setResult(analyzeMessage(sampleText, sample.type));
  }

  return (
    <div className="page-content">
      <section className="page-intro check-intro">
        <span className="eyebrow">{t("checkKicker")}</span>
        <h1>{t("checkTitle")}</h1>
        <p>{t("checkSubtitle")}</p>
      </section>

      <section className="checker-column">
        <form
          className="checker-card surface"
          onSubmit={(event) => {
            event.preventDefault();
            checkMessage();
          }}
        >
          <div className="form-row">
            <label htmlFor="message-type">{t("checkingType")}</label>
            <select
              id="message-type"
              value={type}
              onChange={(event) => {
                setType(event.target.value);
                if (result && text.trim()) setResult(analyzeMessage(text.trim(), event.target.value));
              }}
            >
              <option value="message">{t("typeMessage")}</option>
              <option value="link">{t("typeLink")}</option>
              <option value="upi">{t("typeUPI")}</option>
              <option value="other">{t("typeOther")}</option>
            </select>
          </div>
          <div className="form-label-row">
            <label htmlFor="message-input">{t("inputLabel")}</label>
            <span>{t("inputHint")}</span>
          </div>
          <textarea
            id="message-input"
            value={text}
            maxLength={5000}
            autoComplete="off"
            spellCheck="false"
            placeholder={t("inputPlaceholder")}
            onChange={(event) => {
              setText(event.target.value);
              setResult(null);
              setError("");
            }}
          />
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-actions">
            <div className="sample-area">
              <span className="sample-label">{t("sampleLabel")}</span>
              <div className="sample-buttons">
                {sampleOrder.map(([name, label]) => (
                  <button className="sample-button" type="button" key={name} onClick={() => fillSample(name)}>
                    <span aria-hidden="true">↗</span>{t(label)}
                  </button>
                ))}
              </div>
            </div>
            <button className="primary-button" type="submit">
              {t("checkButton")} <span aria-hidden="true">→</span>
            </button>
          </div>
          <p className="privacy-line"><span aria-hidden="true">◈</span>{t("privacyInline")}</p>
        </form>
        {result && <ResultCard result={result} text={text.trim()} />}
        <div className="checker-footnote">
          <span className="footnote-number">01</span>
          <p>{t("footer")} <strong>{t("footerBold")}</strong></p>
        </div>
      </section>
    </div>
  );
}
