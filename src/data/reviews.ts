// Aggregator topic labels, not verbatim customer quotations.
export const reviewThemes = ["service", "atmosphere", "music", "location", "staff"] as const;
export const reviewThemesSource = "https://restaurantguru.com/DOT-CONCEPT-BARandstore-Subotica";
// Original public review text; spelling and capitalization preserved. Sources checked 2026-12-01.
export const publicReviews = [
  { author: "Mila Kujundzic", text: "Straja car i super atmosvera!", language: "sr", source: "Google / Restaurant Guru", url: reviewThemesSource },
  { author: "Sport Group", text: "Super.", language: "sr", source: "Google / Restaurant Guru", url: reviewThemesSource },
  { author: "Tibor Lukac", text: "Upbeat, great location, nice staff", language: "en", date: "2018-06-05", source: "Google / Near Place", url: "https://rs.near-place.com/dot-concept-bar-age-mamuzica-subotica" },
  { author: "Miroslav Lacko", text: "cozy place", language: "en", date: "2017-04-16", source: "Google / Near Place", url: "https://rs.near-place.com/dot-concept-bar-age-mamuzica-subotica" },
  { author: "Nebojsha Adamov", text: "Lovley bar by day, party house by night!", language: "en", date: "2017-02-08", source: "Google / Near Place", url: "https://rs.near-place.com/dot-concept-bar-age-mamuzica-subotica" },
] as const;
