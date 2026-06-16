// Clay Formula: Lead Score — composite 0-100 from available signals
// Usage: paste into a Clay formula column, returns integer 0-100
(function() {
  var score = 0;

  // --- Company size (0-25 pts) ---
  var emp = parseInt(employees) || 0;
  if (emp >= 50 && emp <= 500) score += 25;
  else if (emp >= 500 && emp <= 2000) score += 20;
  else if (emp >= 20 && emp < 50) score += 12;
  else if (emp > 2000) score += 10;

  // --- Industry fit (0-25 pts) — edit ICP_INDUSTRIES for your ICP ---
  var ICP_INDUSTRIES = ["saas", "software", "fintech", "marketplace", "b2b"];
  var industry_val = (industry || "").toLowerCase();
  var matched = ICP_INDUSTRIES.some(function(ind) { return industry_val.includes(ind); });
  if (matched) score += 25;
  else if (industry_val.includes("tech")) score += 10;

  // --- Funding / growth signal (0-25 pts) ---
  var funding = (funding_stage || "").toLowerCase();
  if (funding.includes("series b") || funding.includes("series c")) score += 25;
  else if (funding.includes("series a")) score += 18;
  else if (funding.includes("seed")) score += 10;

  // --- Intent / behavioral signal (0-25 pts) ---
  var intent_val = parseInt(intent_score) || 0;
  if (intent_val >= 80) score += 25;
  else if (intent_val >= 60) score += 16;
  else if (intent_val >= 40) score += 8;

  return Math.min(score, 100);
})()
