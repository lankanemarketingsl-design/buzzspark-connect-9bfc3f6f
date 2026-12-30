import content from "./privacyPolicyContent.json";

export const privacyPolicyContent = content;
export const UNSUBSCRIBE_REMOVAL_DAYS = 7;
export const UNSUBSCRIBE_EMAIL = "buzzunsubscribe@gmail.com";
export const unsubscribeSubject = "Please unsubscribe me";
export const unsubscribeBody = "Hi Buzz Connect,\n\nPlease remove me from your messages.\n\nEmail: \nMobile: \nPlease stop: Email / SMS / WhatsApp / All messages\n\nThank you.";
export const unsubscribeEmailText = `To: ${UNSUBSCRIBE_EMAIL}\nSubject: ${unsubscribeSubject}\n\n${unsubscribeBody}`;
export const unsubscribeMailto = `mailto:${UNSUBSCRIBE_EMAIL}?subject=${encodeURIComponent(unsubscribeSubject)}&body=${encodeURIComponent(unsubscribeBody)}`;

export const advertisingChoicesContent = {
  body: "You can stop Facebook tracking for this browser below. Your refusal takes effect immediately, is saved with the time and notice version, and applies to other open tabs. It does not erase information already received by Meta. This choice does not change existing Google tracking or our enquiry records. Contact us for questions about enquiry information or prior sharing.",
  note: "Clearing browser storage removes this saved choice. A browser privacy signal continues to block Facebook tracking.",
};

export function privacyPolicyStaticHtml() {
  const advertisingChoices = `<div id="advertising-choices"><h3>Advertising choices</h3><p>${advertisingChoicesContent.body}</p><p>${advertisingChoicesContent.note}</p></div>`;
  return `<main><h1>Buzz Connect Privacy Policy</h1>${content.intro}<aside><h2>Summary</h2>${content.summary}</aside>${content.sections.map(section => `<section id="${section.id}"><h2>${section.heading}</h2>${section.html}${section.id === "our-website" ? advertisingChoices : ""}</section>`).join("")}</main>`;
}
