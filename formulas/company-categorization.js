// Clay Formula: Company Categorization — segments companies into GTM buckets
// Returns: "Enterprise" / "Mid-Market" / "SMB" / "Startup"
// Depends on: employees, funding_stage, annual_revenue
(function() {
  var emp = parseInt(employees) || 0;
  var rev = parseFloat((annual_revenue || "0").replace(/[$,KMB]/g, function(c) {
    if (c === "K") return "e3";
    if (c === "M") return "e6";
    if (c === "B") return "e9";
    return "";
  })) || 0;
  var stage = (funding_stage || "").toLowerCase();

  if (emp >= 1000 || rev >= 100000000) return "Enterprise";
  if (emp >= 200 || rev >= 10000000) return "Mid-Market";
  if (emp >= 20 || stage.includes("series")) return "SMB";
  return "Startup";
})()
