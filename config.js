/* ====================================================================
   MS-CC Opportunities – SETTINGS (edit this file only)
   Used by BOTH the standalone page (index.html) and the embed script.
   ==================================================================== */
export default {
  // Paste the "Publish to web" CSV link of the 'Opportunities' tab here.
  // Leave blank to show the built-in sample data.
  SHEET_CSV_URL: "https://docs.google.com/spreadsheets/d/e/2PACX-1vTkH7KOq42LBmne5l1OkB--VOgwLg00zOWJ5HbfdGEhJPk8jtNwYWLLGWJ1bJOy1w/pub?gid=320868228&single=true&output=csv",

  TITLE: "Cyberinfrastructure Opportunities",
  SUBTITLE: "Events, training, funding, and resources curated monthly by MS-CC for the research and education community.",
  MSCC_URL: "https://www.ms-cc.org",   // update to your site
  LOC_URL: "",                         // Letter of Collaboration request form (optional)
  FEATURED_HEADING: "Four Up Front",
// Category names must match the spreadsheet EXACTLY (spelling, commas, "&" vs "and").
  CATEGORY_ORDER: [
  "Conferences, Student, Professional, and Institutional Development",
    "Student, Professional & Institutional Development",
    "Virtual Meetings, Webinars & Recordings",
    "CI Resources and Training",
    "Domain-Specific, CI-Related Research Funding"
  ],
// Short names for the filter buttons next to the search bar.
  CHIP_LABELS: {
    "Conferences, Student, Professional, and Institutional Development": "Conferences",
    "Student, Professional & Institutional Development": "Development",
    "Virtual Meetings, Webinars & Recordings": "Webinars & Meetings",
    "CI Resources and Training": "Resources & Training",
    "Domain-Specific, CI-Related Research Funding": "Research Funding"
  },
  ACCENT: "",                          // optional hex, e.g. "#1f5fa8"
  SHOW_PAST: false,                    // true = also show items past their Hide After date

  // Embed default: "branded" = the polished MS-CC page (shown in a frame, identical everywhere)
  //                "inherit" = cards that adopt each partner site's own fonts and colors
  DEFAULT_THEME: "branded"
};
