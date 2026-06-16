// Clay Formula: ICP Fit Grade — returns "Strong Fit" / "Moderate Fit" / "Weak Fit" / "No Fit"
// Depends on: employees, industry, country, job_title
(function() {
  var ICP_COUNTRIES = ["United States", "Canada", "United Kingdom", "Australia"];
  var ICP_TITLES = ["vp", "head of", "director", "chief", "cro", "cmo", "cto", "founder", "owner"];
  var ICP_INDUSTRIES = ["saas", "software", "fintech", "b2b", "marketplace"];

  var pts = 0;

  // Size
  var emp = parseInt(employees) || 0;
  if (emp >= 50 && emp <= 1000) pts += 3;
  else if (emp > 1000 && emp <= 5000) pts += 2;
  else if (emp > 5000) pts += 0;
  else pts += 1;

  // Industry
  var ind = (industry || "").toLowerCase();
  if (ICP_INDUSTRIES.some(function(i) { return ind.includes(i); })) pts += 3;
  else if (ind.includes("tech")) pts += 1;

  // Country
  var country_val = country || "";
  if (ICP_COUNTRIES.includes(country_val)) pts += 2;

  // Title
  var title_val = (job_title || "").toLowerCase();
  if (ICP_TITLES.some(function(t) { return title_val.includes(t); })) pts += 2;

  if (pts >= 8) return "Strong Fit";
  if (pts >= 5) return "Moderate Fit";
  if (pts >= 2) return "Weak Fit";
  return "No Fit";
})()
