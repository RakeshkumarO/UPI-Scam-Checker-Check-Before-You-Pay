import { useState } from "react";
import { useLanguage } from "../App.jsx";

const scenarios = [
  { id: "notPaid", label: "incidentNotPaid", steps: "notPaidSteps" },
  { id: "shared", label: "incidentShared", steps: "sharedSteps" },
  { id: "lost", label: "incidentLost", steps: "lostSteps" },
];

export default function HelpPage() {
  const { t } = useLanguage();
  const [selected, setSelected] = useState("notPaid");
  const activeScenario = scenarios.find((scenario) => scenario.id === selected);

  return (
    <div className="page-content help-page">
      <section className="page-intro">
        <span className="eyebrow">{t("helpKicker")}</span>
        <h1>{t("helpTitle")}</h1>
        <p>{t("helpSubtitle")}</p>
      </section>

      <section className="incident-panel surface" aria-labelledby="incident-heading">
        <div className="incident-panel-heading">
          <div>
            <span className="section-index">{t("nextStepKicker")}</span>
            <h2 id="incident-heading">{t("responseHeading")}</h2>
            <p>{t("responseIntro")}</p>
          </div>
          <span className="incident-icon" aria-hidden="true">↗</span>
        </div>
        <div className="incident-options" role="group" aria-label={t("responseHeading")}>
          {scenarios.map((scenario) => (
            <button
              className={`incident-option${selected === scenario.id ? " selected" : ""}`}
              type="button"
              key={scenario.id}
              aria-pressed={selected === scenario.id}
              onClick={() => setSelected(scenario.id)}
            >
              <span aria-hidden="true">{selected === scenario.id ? "●" : "○"}</span>{t(scenario.label)}
            </button>
          ))}
        </div>
        <div className="incident-steps" aria-live="polite">
          <ol>
            {t(activeScenario.steps).map((step) => <li key={step}>{step}</li>)}
          </ol>
          {selected === "lost" && (
            <div className="help-link-row">
              <a href="tel:1930" className="primary-button">{t("call1930")} <span aria-hidden="true">→</span></a>
              <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="text-link">{t("reportPortal")} ↗</a>
            </div>
          )}
          {selected === "lost" && <p className="external-note">{t("helpLinksNote")}</p>}
        </div>
      </section>

      <section className="help-cards" aria-label={t("helpTitle")}>
        <article className="help-card urgent-card">
          <span className="help-card-mark" aria-hidden="true">1930</span>
          <span className="section-index">{t("respondKicker")}</span>
          <h2>{t("helpCallTitle")}</h2>
          <p>{t("helpCallBody")}</p>
          <a href="tel:1930" className="text-link">{t("call1930")} ↗</a>
        </article>
        <article className="help-card">
          <span className="help-card-mark" aria-hidden="true">↗</span>
          <span className="section-index">{t("reportKicker")}</span>
          <h2>{t("helpReportTitle")}</h2>
          <p>{t("helpReportBody")}</p>
          <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer" className="text-link">{t("openPortal")} ↗</a>
        </article>
        <article className="help-card">
          <span className="help-card-mark" aria-hidden="true">₹</span>
          <span className="section-index">{t("secureKicker")}</span>
          <h2>{t("helpBankTitle")}</h2>
          <p>{t("helpBankBody")}</p>
        </article>
      </section>
      <p className="help-disclaimer">{t("helpDisclaimer")}</p>
    </div>
  );
}
