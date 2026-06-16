// Clay Formula: Email Quality Check — validates deliverability signals
// Returns: "Valid" / "Risky" / "Invalid" / "Missing"
// Depends on: email, email_status (from Clay enrichment)
(function() {
  var addr = (email || "").trim().toLowerCase();

  if (!addr) return "Missing";

  // Basic format check
  var format_ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(addr);
  if (!format_ok) return "Invalid";

  // Catch-all or high-risk patterns
  var risky_prefixes = ["info@", "hello@", "contact@", "support@", "sales@", "admin@", "noreply@", "no-reply@"];
  var is_generic = risky_prefixes.some(function(p) { return addr.startsWith(p); });
  if (is_generic) return "Risky";

  // Use Clay's built-in email_status if available
  var status = (email_status || "").toLowerCase();
  if (status === "valid") return "Valid";
  if (status === "invalid" || status === "undeliverable") return "Invalid";
  if (status === "accept_all" || status === "unknown" || status === "risky") return "Risky";

  // Fallback: assume valid if format is good and not generic
  return "Valid";
})()
