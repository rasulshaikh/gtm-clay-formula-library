// Clay Formula: Reply Intent Classifier
// Classifies an email reply text into a disposition bucket.
// Returns: "Interested" / "Not Now" / "Hard No" / "Referral" / "OOO" / "Bounce" / "Unknown"
// Depends on: reply_text
(function() {
  var text = (reply_text || "").toLowerCase().trim();

  if (!text) return "Unknown";

  var ooo = ["out of office", "ooo", "on vacation", "on leave", "maternity", "paternity", "will be back"];
  if (ooo.some(function(p) { return text.includes(p); })) return "OOO";

  var bounce = ["undeliverable", "does not exist", "no longer valid", "mailbox full", "550 ", "552 "];
  if (bounce.some(function(p) { return text.includes(p); })) return "Bounce";

  var hard_no = ["unsubscribe", "remove me", "stop emailing", "not interested", "never contact", "do not contact", "legal", "harassment"];
  if (hard_no.some(function(p) { return text.includes(p); })) return "Hard No";

  var referral = ["speak to", "talk to", "reach out to", "contact my colleague", "cc'ing", "looping in", "better person"];
  if (referral.some(function(p) { return text.includes(p); })) return "Referral";

  var not_now = ["not the right time", "maybe later", "check back", "next quarter", "budget freeze", "currently", "already have", "no budget"];
  if (not_now.some(function(p) { return text.includes(p); })) return "Not Now";

  var interested = ["interested", "tell me more", "let's chat", "book", "calendar", "schedule", "sounds good", "open to", "curious", "want to learn"];
  if (interested.some(function(p) { return text.includes(p); })) return "Interested";

  return "Unknown";
})()
