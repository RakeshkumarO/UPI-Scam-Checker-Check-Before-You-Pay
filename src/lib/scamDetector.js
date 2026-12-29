const RULES = [
  {
    id: "credentials",
    weight: 5,
    reason: "reasonCredentials",
    pattern: /\b(?:share|send|tell|reveal|enter|provide|verify|confirm|submit|give|request|ask for)\b.{0,45}\b(?:upi\s*)?(?:pin|otp|one[\s-]?time\s*(?:password|code)|password|passcode|card\s*(?:number|details|cvv)|cvv)\b|\b(?:upi\s*)?(?:pin|otp|one[\s-]?time\s*(?:password|code)|password|passcode|cvv)\b.{0,45}\b(?:share|send|tell|reveal|enter|provide|verify|confirm|submit|give|request)\b/i,
  },
  {
    id: "receivePin",
    weight: 6,
    reason: "reasonReceivePin",
    pattern: /(?:\b(?:to\s+)?(?:receive|get|claim|accept)\b.{0,50}\b(?:money|payment|funds|refund|cashback|amount)\b|\b(?:money|payment|funds|refund|cashback|amount)\b.{0,50}\b(?:receive|get|claim|accept)\b).{0,55}\b(?:enter|type|use|share|scan|approve|confirm)?\s*(?:your\s+)?(?:upi\s*)?pin\b|\b(?:enter|type|use|share)\s+(?:your\s+)?(?:upi\s*)?pin\b.{0,50}\b(?:receive|get|claim)\b/i,
  },
  {
    id: "urgency",
    weight: 2,
    reason: "reasonUrgency",
    pattern: /\b(?:urgent(?:ly)?|immediately|act\s+now|within\s+\d+\s*(?:minutes?|hours?)|today\s+only|last\s+warning|account.{0,24}(?:block(?:ed)?|suspend(?:ed)?|clos(?:ed|ure))|(?:block(?:ed)?|suspend(?:ed)?|clos(?:ed|ure)).{0,24}account|kyc.{0,30}(?:expir(?:e|es|ing)|pending|update|suspend)|(?:expir(?:e|es|ing)|pending).{0,20}kyc|verify\s+(?:your\s+)?(?:account|kyc).{0,20}(?:now|immediately))\b/i,
  },
  {
    id: "offer",
    weight: 2,
    reason: "reasonOffer",
    pattern: /\b(?:prize|lottery|won|winner|lucky\s+draw|cashback|free\s+gift|reward|job\s+offer|work\s+from\s+home|earn\s+(?:money|daily)|claim\s+(?:your\s+)?(?:reward|prize)|claim\s+(?:your\s+)?refund|refund.{0,30}(?:fee|otp|pin|claim|click)|processing\s+fee)\b/i,
  },
  {
    id: "shortLink",
    weight: 2,
    reason: "reasonShortLink",
    pattern: /\b(?:https?:\/\/)?(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|rebrand\.ly|rb\.gy|shorturl\.at|ow\.ly|buff\.ly|tiny\.cc|lnkd\.in)\b/i,
  },
  {
    id: "install",
    weight: 6,
    reason: "reasonInstall",
    pattern: /\b(?:install|download|open|allow|enable)\b.{0,55}\b(?:apk|screen[\s-]?shar(?:e|ing)|remote[\s-]?access|anydesk|teamviewer|quicksupport|quick\s*support|rustdesk)\b|\b(?:apk|screen[\s-]?shar(?:e|ing)|remote[\s-]?access|anydesk|teamviewer|quicksupport|quick\s*support|rustdesk)\b.{0,55}\b(?:install|download|open|allow|enable)\b|\b[\w.-]+\.apk\b/i,
  },
  {
    id: "payment",
    weight: 2,
    reason: "reasonPayment",
    pattern: /\b(?:pay|send|transfer)\b.{0,45}\b(?:fee|deposit|money|payment|charge|tax|registration)\b|\b(?:fee|deposit|money|payment|charge|tax|registration)\b.{0,45}\b(?:pay|send|transfer)\b/i,
  },
  {
    id: "hindiCredentials",
    weight: 5,
    reason: "reasonHindiCredentials",
    pattern: /(?:\b(?:pin|otp|password)\b|पिन|ओटीपी|पासवर्ड|कार्ड\s*डिटेल).{0,35}(?:भेजो|बताओ|शेयर|डालो|डालें|बताएँ|बताएं|दें|माँग|मांग|share\s*karo|batao|bhejo|daalo|dalo)|(?:भेजो|बताओ|शेयर|डालो|डालें|बताएँ|बताएं|दें|share\s*karo|batao|bhejo|daalo|dalo).{0,35}(?:\b(?:pin|otp|password)\b|पिन|ओटीपी|पासवर्ड|कार्ड\s*डिटेल)/iu,
  },
  {
    id: "hindiReceivePin",
    weight: 6,
    reason: "reasonHindiReceivePin",
    pattern: /(?:पैसे|रिफ़ंड|रिफंड|रकम|cashback|refund|paise|paisa).{0,55}(?:पाने|मिलने|receive|claim|lene|paane).{0,35}(?:\bpin\b|पिन).{0,18}(?:डाल|दाल|daal|dalo|daalo|enter)|(?:\bpin\b|पिन).{0,45}(?:पैसे|रिफ़ंड|रिफंड|रकम|paise|paisa|money).{0,35}(?:पाने|मिलने|receive|claim|lene|paane)|(?:cashback|refund).{0,45}(?:receive|claim|lene).{0,30}\bpin\b.{0,15}(?:daal|dalo|daalo|enter)/iu,
  },
  {
    id: "hindiUrgency",
    weight: 2,
    reason: "reasonHindiUrgency",
    pattern: /(?:खाता|खाते|बैंक\s*अकाउंट|account).{0,28}(?:बंद|ब्लॉक|block|block\s*ho|band\s*ho|बंद\s*हो)|(?:kyc|केवाईसी).{0,30}(?:खत्म|बंद|expire|expir|block|pending)|(?:अभी|तुरंत|आज\s*ही|abhi|turant|aaj\s*hi).{0,20}(?:kyc|केवाईसी|खाता|account)|(?:khata|account).{0,25}(?:band|block|ho\s*jayega)/iu,
  },
  {
    id: "hindiOffer",
    weight: 2,
    reason: "reasonHindiOffer",
    pattern: /(?:इनाम|ईनाम|लॉटरी|कैशबैक|नौकरी|जीतें|जीता|मुफ़्त\s*उपहार|मुफ्त\s*उपहार|inaam|cashback\s*milega|naukri|job\s*ke\s*liye|prize\s*jeeto)/iu,
  },
  {
    id: "hindiInstall",
    weight: 6,
    reason: "reasonHindiInstall",
    pattern: /(?:(?:ऐप|app|एपीके|apk).{0,25}(?:इंस्टॉल|डाउनलोड|install|download|करो|करें|karo|karein)|(?:स्क्रीन|screen).{0,25}(?:शेयर|share|देखें|dikhao)|(?:इंस्टॉल|डाउनलोड|install|download).{0,25}(?:ऐप|app|एपीके|apk)|(?:anydesk|teamviewer|quicksupport|rustdesk))/iu,
  },
];

const LINK_PATTERN = /(?:https?:\/\/|www\.)[^\s<>"']+|(?<![@\w])(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,24}\b(?!@)/gi;
const SHORT_LINK_PATTERN = /\b(?:https?:\/\/)?(?:bit\.ly|tinyurl\.com|t\.co|goo\.gl|is\.gd|cutt\.ly|rebrand\.ly|rb\.gy|shorturl\.at|ow\.ly|buff\.ly|tiny\.cc|lnkd\.in)\b/i;
const NEGATED_CREDENTIAL_PATTERN = /\b(?:never|don't|dont|do not)\s+(?:ever\s+)?(?:share|send|tell|reveal|provide|give|disclose)\s+(?:your\s+)?(?:upi\s*)?(?:pin|otp|password|passcode|card\s*(?:number|details|cvv)|cvv)\b|\b(?:never|don't|dont|do not)\b.{0,18}\b(?:ask|request)\b.{0,20}\b(?:pin|otp|password|passcode|card\s*(?:number|details|cvv)|cvv)\b/gi;
const OFFICIAL_BRANDS = /\b(?:sbi|hdfc|icici|axis|kotak|paytm|phonepe|googlepay|gpay|npci|rbi|amazon|flipkart|google|whatsapp|uidai|incometax)\b/i;
const KNOWN_DOMAINS = /(?:^|\.)sbi\.co\.in$|(?:^|\.)hdfcbank\.com$|(?:^|\.)icicibank\.com$|(?:^|\.)axisbank\.com$|(?:^|\.)kotak\.com$|(?:^|\.)paytm\.com$|(?:^|\.)phonepe\.com$|(?:^|\.)npci\.org\.in$|(?:^|\.)rbi\.org\.in$|(?:^|\.)amazon\.in$|(?:^|\.)flipkart\.com$/i;

function extractLinks(text) {
  const candidates = text.match(LINK_PATTERN) || [];
  const unique = new Map();
  for (const candidate of candidates) {
    const raw = candidate.replace(/[),.!?;:'"]+$/, "");
    try {
      const parsed = new URL(raw.startsWith("www.") ? `https://${raw}` : raw.includes("://") ? raw : `https://${raw}`);
      const hostname = parsed.hostname.toLowerCase();
      if (!unique.has(hostname)) {
        unique.set(hostname, {
          raw,
          hostname,
          protocol: /^https?:\/\//i.test(raw) ? parsed.protocol.slice(0, -1) : "unknown",
        });
      }
    } catch {
      continue;
    }
  }
  return [...unique.values()];
}

function inspectLookalikes(links) {
  for (const link of links) {
    const { hostname } = link;
    if (hostname.endsWith(".gov.in") || hostname.endsWith(".nic.in") || hostname.endsWith(".bank.in")) continue;
    const labels = hostname.split(".");
    const brandLabel = labels.slice(0, -1).find((label) => OFFICIAL_BRANDS.test(label));
    const imitation = (brandLabel && !hostname.includes(`${brandLabel}.`)) ||
      (/(?:^|[-.])(?:sbi|hdfc|icici|axisbank|kotak|paytm|phonepe|googlepay|gpay|npci|rbi|amazon|flipkart|uidai|incometax)(?:[-.]|$)/i.test(hostname) && !KNOWN_DOMAINS.test(hostname));
    const lookalike = /(?:paypa[l1]|g[o0]{2}gle|amaz[o0]n|faceb[o0]{2}k|micr[o0]s[o0]ft|wh[a4]tsapp|ph[o0]nepe|paytm|sbi)[-.]/i.test(hostname);
    if (imitation || lookalike || hostname.includes("xn--")) return link.raw;
  }
  return "";
}

function collectHighlights(text, matches, links, lookalike) {
  const ranges = matches.map(({ match }) => ({
    start: match.index,
    end: match.index + match[0].length,
  }));
  for (const link of links) {
    const start = text.indexOf(link.raw);
    if (start !== -1) ranges.push({ start, end: start + link.raw.length });
  }
  const short = text.match(SHORT_LINK_PATTERN);
  if (short) {
    const start = short.index;
    ranges.push({ start, end: start + short[0].length });
  }
  if (lookalike) {
    const start = text.indexOf(lookalike);
    if (start !== -1) ranges.push({ start, end: start + lookalike.length });
  }
  return ranges.sort((a, b) => a.start - b.start || b.end - a.end);
}

function findRuleMatch(rule, text) {
  const searchText = rule.id === "credentials"
    ? text.replace(NEGATED_CREDENTIAL_PATTERN, (warning) => " ".repeat(warning.length))
    : text;
  const flags = rule.pattern.flags.includes("g") ? rule.pattern.flags : `${rule.pattern.flags}g`;
  const pattern = new RegExp(rule.pattern.source, flags);
  let match;
  return (match = pattern.exec(searchText)) || null;
}

export function analyzeMessage(text, type = "message") {
  const matches = RULES
    .map((rule) => ({ rule, match: findRuleMatch(rule, text) }))
    .filter((item) => item.match);
  const grouped = new Map();
  for (const item of matches) {
    const group = item.rule.id.replace(/^hindi/, "").replace(/^./, (letter) => letter.toLowerCase());
    const current = grouped.get(group);
    if (!current || item.rule.id.startsWith("hindi")) grouped.set(group, item);
  }
  const links = extractLinks(text);
  const lookalike = inspectLookalikes(links);
  const isUPI = /\b[a-z0-9._-]{2,256}@[a-z][a-z0-9.-]{1,30}\b/i.test(text) || type === "upi";
  const score = [...grouped.values()].reduce((total, item) => total + item.rule.weight, 0) +
    (lookalike ? 3 : 0);
  const risk = score >= 5 ? "high" : score >= 2 ? "medium" : "low";
  const reasons = [...grouped.values()].map((item) => item.rule.reason);
  if (lookalike) reasons.push("reasonLookalike");
  if (isUPI) reasons.push("reasonUPI");
  return {
    risk,
    reasons,
    links,
    lookalike,
    isUPI,
    highlights: collectHighlights(text, matches, links, lookalike),
    type,
  };
}
