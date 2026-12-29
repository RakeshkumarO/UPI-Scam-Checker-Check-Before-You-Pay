import { useLanguage } from "../App.jsx";

function HighlightedText({ text, ranges }) {
  const pieces = [];
  let cursor = 0;
  const merged = [];
  for (const range of ranges) {
    const last = merged[merged.length - 1];
    if (last && range.start <= last.end) last.end = Math.max(last.end, range.end);
    else merged.push({ ...range });
  }
  for (const [index, range] of merged.entries()) {
    if (range.start > cursor) pieces.push(<span key={`text-${index}`}>{text.slice(cursor, range.start)}</span>);
    pieces.push(<mark key={`mark-${index}`}>{text.slice(range.start, range.end)}</mark>);
    cursor = range.end;
  }
  if (cursor < text.length) pieces.push(<span key="text-end">{text.slice(cursor)}</span>);
  return <p className="message-preview">{pieces}</p>;
}

export default function ResultCard({ result, text }) {
  const { t } = useLanguage();
  const riskCopy = {
    low: ["riskLow", "riskLowSummary", "adviceLow", "✓"],
    medium: ["riskMedium", "riskMediumSummary", "adviceMedium", "!"],
    high: ["riskHigh", "riskHighSummary", "adviceHigh", "×"],
  }[result.risk];
  const typeNote = {
    message: "typeMessageNote",
    link: "typeLinkNote",
    upi: "typeUPINote",
    other: "typeOtherNote",
  }[result.type];

  return (
    <section className={`risk-card risk-${result.risk}`} aria-live="polite" aria-atomic="true">
      <div className="risk-heading">
        <span className="risk-symbol" aria-hidden="true">{riskCopy[3]}</span>
        <div>
          <p className="risk-name">{t(riskCopy[0])}</p>
          <p className="risk-summary">{t(riskCopy[1])}</p>
        </div>
      </div>
      <div className="risk-content">
        <h2>{t("findings")}</h2>
        <HighlightedText text={text} ranges={result.highlights} />
        {result.reasons.length ? (
          <ul className="reason-list">
            {result.reasons.map((reason) => (
              <li key={reason}><span className="reason-dot" aria-hidden="true" />{t(reason)}</li>
            ))}
          </ul>
        ) : <p className="empty-findings">{t("noFindings")}</p>}
        <div className="advice-box"><span aria-hidden="true">✳</span><p>{t(riskCopy[2])}</p></div>
        {result.links.length > 0 && (
          <section className="link-inspection" aria-label={t("linkDetails")}>
            <h3>{t("linkDetails")}</h3>
            {result.links.map((link) => {
              const isHttp = link.protocol === "http";
              const protocolLabel = link.protocol === "unknown"
                ? "protocolUnknown"
                : isHttp ? "protocolHttp" : "protocolHttps";
              const caution = link.protocol === "unknown"
                ? "unknownCaution"
                : isHttp ? "httpCaution" : "httpsCaution";
              return (
                <div className="link-item" key={link.hostname}>
                  <div className="domain-line">
                    <span>{t("domainLabel")}</span>
                    <code>{link.hostname}</code>
                    <span className={`protocol-pill${isHttp ? " is-http" : ""}`}>{t(protocolLabel)}</span>
                  </div>
                  <p>{t(caution)}</p>
                </div>
              );
            })}
          </section>
        )}
        <p className="type-note">{t(typeNote || "typeOtherNote")}</p>
        {result.risk === "high" && (
          <div className="urgent-help">
            <strong>{t("ifLostTitle")}</strong>
            <p>{t("footerHelp")}</p>
            <div className="help-link-row">
              <a href="tel:1930">{t("call1930")}</a>
              <a href="https://cybercrime.gov.in" target="_blank" rel="noopener noreferrer">{t("reportPortal")}</a>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
