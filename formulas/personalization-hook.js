// Clay Formula: Personalization Hook Generator
// Picks the strongest available signal and formats it as a cold email opening hook.
// Depends on: recent_news, job_postings_count, funding_stage, linkedin_posts, tech_stack
(function() {
  // Priority 1: recent news / trigger event
  if (recent_news && recent_news.length > 20) {
    var headline = recent_news.substring(0, 120).replace(/\s+\S*$/, "");
    return "Saw that " + company_name + " " + headline + " — congrats.";
  }

  // Priority 2: hiring signal (many open roles = growth mode)
  var roles = parseInt(job_postings_count) || 0;
  if (roles >= 10) {
    return "Noticed " + company_name + " has " + roles + " open roles right now — looks like a strong growth phase.";
  }

  // Priority 3: funding
  var stage = (funding_stage || "").trim();
  if (stage && !stage.toLowerCase().includes("unknown")) {
    return "Congrats on the " + stage + " — usually means the go-to-market motion needs to scale fast.";
  }

  // Priority 4: tech stack signal
  var stack = (tech_stack || "").split(",")[0].trim();
  if (stack) {
    return "Saw " + company_name + " is running " + stack + " — a few teams I've worked with had a similar setup.";
  }

  // Fallback: generic but specific-to-industry
  return "Been following what " + company_name + " is building — interesting timing to reach out.";
})()
