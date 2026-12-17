import CONFIG from "./config.js";
/*!
 * MS-CC Cyberinfrastructure Opportunities – style-inheriting card widget
 * ES module. Call msccOpportunities({ target }) or add data-mscc-opportunities to a div.
 * Uses the host site's fonts, colors and link styles. Only structural CSS is added,
 * all at zero specificity (:where) so host CSS always wins.
 */
"use strict";

  var SAMPLE = [
 {
  "show": true,
  "featured": true,
  "category": "Student, Professional & Institutional Development",
  "tag": "Call for Proposals",
  "title": "2027 Higher Education Cloud Forum",
  "when": "May 25–27, 2027",
  "desc": "The Call for Proposals is now open. The Cloud Forum brings higher-ed IT professionals together to discuss challenges, potential, and best practices for using hyper-scale computing tools in enterprise computing, academic research, teaching, and learning. Presentation proposals are welcome from across the research and education community.",
  "url": "",
  "linkText": "Submit a proposal",
  "hideAfter": "2027-05-27"
 },
 {
  "show": true,
  "featured": true,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Training",
  "title": "AWS Solutions Architect Associate Certification Training",
  "when": "Jan 11 – Apr 2, 2027",
  "desc": "Build foundational AWS knowledge and reinforce it through hands-on labs and exercises, whether you are preparing for your Solutions Architect Associate certification or just want to take your AWS skills to the next level.",
  "url": "",
  "linkText": "Learn more & register",
  "hideAfter": "2027-04-02"
 },
 {
  "show": true,
  "featured": true,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Community Meeting",
  "title": "Internet2 2026 Annual Meeting of the Members",
  "when": "Mon, Dec 7, 2026 · 3–4 pm ET",
  "desc": "A recap of Internet2's 2026 activities and a preview of the 2027 Strategic Plan, with remarks from President & CEO Tripti Sinha, CFO & Treasurer Jeffrey Evans, and other executive leaders. Virtual and open to the community; registration required.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-07"
 },
 {
  "show": true,
  "featured": true,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "The Current State of IAM for Research Collaboration",
  "when": "Dec 1, 2026 · 1 pm ET",
  "desc": "Get a read on the current state of IAM in research. Learn about Internet2's new OpenID Connect service, COmanage Registry, and how the two efforts work together for research and education institutions.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-01"
 },
 {
  "show": true,
  "featured": false,
  "category": "Student, Professional & Institutional Development",
  "tag": "Call for Proposals",
  "title": "OR2027 – International Conference on Open Repositories",
  "when": "Salvador, Brazil · Submissions close Jan 17, 2027",
  "desc": "Theme: Who Owns Knowledge: Issues of Sovereignty, Ownership, and Social Impact for Repositories. Proposals aligned to the theme are especially welcome; other administrative, organisational, or technical topics related to open repositories will also be considered.",
  "url": "",
  "linkText": "Submit a proposal",
  "hideAfter": "2027-01-17"
 },
 {
  "show": true,
  "featured": false,
  "category": "Student, Professional & Institutional Development",
  "tag": "Conference",
  "title": "SecurED 2027",
  "when": "Apr 7–9, 2027 · Atlanta, GA",
  "desc": "Join 500+ higher-ed decision-makers, fraud prevention specialists, financial aid leaders, CIOs, cybersecurity professionals, and enrollment innovators for a conference on protecting student application integrity, identity verification and fraud detection, and secure, compliant enrollment strategies.",
  "url": "",
  "linkText": "Learn more",
  "hideAfter": "2027-04-09"
 },
 {
  "show": true,
  "featured": false,
  "category": "Student, Professional & Institutional Development",
  "tag": "Conference",
  "title": "HBCU DSC Annual Celebration 2027",
  "when": "Apr 9–10, 2027 · Austell, GA",
  "desc": "A professional learning community and network around data science education and research at HBCUs. Faculty and students are invited to share research and engagement projects; the event also promotes funding, partnership, and collaboration opportunities.",
  "url": "",
  "linkText": "Learn more",
  "hideAfter": "2027-04-10"
 },
 {
  "show": true,
  "featured": false,
  "category": "Student, Professional & Institutional Development",
  "tag": "Resources",
  "title": "Designing Libraries for the 21st Century – Conference Materials",
  "when": "Held October 2026 · University of Pittsburgh",
  "desc": "Materials from the conference are now available on the conference website, covering presentations on a wide range of topics.",
  "url": "",
  "linkText": "View materials",
  "hideAfter": ""
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "NSF I-Corps™ Teams Webinar",
  "when": "Thu, Dec 3, 2026 · 1–2 pm ET",
  "desc": "Learn more about the NSF Innovation Corps Teams program in a brief presentation followed by time for questions.",
  "url": "",
  "linkText": "Learn more",
  "hideAfter": "2026-12-03"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Training",
  "title": "Powering Data-Intensive AI Workflows with Anvil Object Storage",
  "when": "Fri, Dec 4, 2026 · 2–3 pm ET",
  "desc": "Hands-on training on Anvil Object Storage, a scalable storage solution built for the demands of modern high-performance computing, for researchers working with massive datasets or training AI models on the Anvil cluster.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-04"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "AI in Action: Real-World Applications Across Higher Education",
  "when": "Thu, Dec 10, 2026 · 2–3 pm ET (Zoom)",
  "desc": "A panel of three University of Colorado Boulder professionals — an administrative staff member, a faculty leader, and a PhD candidate — on how AI is changing the way we work, teach, and conduct research.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-10"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "From Quantum Discovery to Quantum Infrastructure",
  "when": "Fri, Dec 11, 2026 · 12–1 pm ET",
  "desc": "Quantum technologies are approaching an inflection point. The next phase will require the infrastructure needed to connect, scale, and operate quantum systems in practical environments.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-11"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "Discover Communities to Continue Your Secure Research Journey",
  "when": "Tue, Dec 15, 2026 · 1 pm ET",
  "desc": "The closing session of the Secure Research Environments series helps attendees find resources, communities of practice, and opportunities to connect with peers.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-15"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "Using AI to Enable Citability and Impact Analysis via PIDs (Blueprint Series)",
  "when": "Fri, Dec 18, 2026 · 11 am–12 pm PT",
  "desc": "Key concepts in bibliometrics, and how AI tools can help look up and validate PIDs (ORCID, ROR) based on existing metadata.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2026-12-18"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Webinar",
  "title": "End-to-End: Secure Paths from Internet2 to the Cloud",
  "when": "Jan 19, 2027 · 12 pm ET",
  "desc": "A technical webinar charting the path from the research and education backbone to commercial cloud providers, covering connectivity options, traffic inspection, and more.",
  "url": "",
  "linkText": "Register",
  "hideAfter": "2027-01-19"
 },
 {
  "show": true,
  "featured": false,
  "category": "Virtual Meetings, Webinars & Recordings",
  "tag": "Report",
  "title": "NSF Cyberinfrastructure in an Age of Change and Challenge",
  "when": "National Academies report",
  "desc": "A National Academies of Sciences, Engineering, and Medicine report, commissioned by NSF, examining future directions for NSF's advanced cyberinfrastructure, including computing, data, networking systems, and software.",
  "url": "",
  "linkText": "Read the report",
  "hideAfter": ""
 }
];

  var CSS = [
    ":where(.mscc-ci){font:inherit;color:inherit;line-height:inherit;--mscc-gap:1rem;--mscc-radius:.5rem;--mscc-line:rgba(128,128,128,.4);--mscc-tint:rgba(128,128,128,.08)}",
    "@supports (color:color-mix(in srgb,red,blue)){:where(.mscc-ci){--mscc-line:color-mix(in srgb,currentColor 25%,transparent);--mscc-tint:color-mix(in srgb,currentColor 7%,transparent)}}",
    ":where(.mscc-ci),:where(.mscc-ci *){box-sizing:border-box}",
    ":where(.mscc-ci .mscc-head){margin-bottom:1rem}",
    ":where(.mscc-ci .mscc-sub){margin:.25rem 0 0;opacity:.8}",
    ":where(.mscc-ci .mscc-tools){display:flex;flex-wrap:wrap;gap:.5rem;align-items:center;margin:0 0 1rem}",
    ":where(.mscc-ci .mscc-search){flex:1 1 14rem;min-width:0;font:inherit;color:inherit;background:transparent;border:1px solid var(--mscc-line);border-radius:var(--mscc-radius);padding:.5em .75em}",
    ":where(.mscc-ci .mscc-chips){display:flex;flex-wrap:wrap;gap:.4rem}",
    ":where(.mscc-ci .mscc-chip){font:inherit;font-size:.875em;color:inherit;background:transparent;border:1px solid var(--mscc-line);border-radius:999px;padding:.25em .85em;cursor:pointer}",
    ":where(.mscc-ci .mscc-chip[aria-pressed=true]){border-color:currentColor;background:var(--mscc-tint);font-weight:700}",
    ":where(.mscc-ci .mscc-section){margin:1.75rem 0 .75rem}",
    ":where(.mscc-ci .mscc-count){font-size:.75em;font-weight:400;opacity:.7;margin-left:.4em}",
    ":where(.mscc-ci .mscc-grid){display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,17rem),1fr));gap:var(--mscc-gap)}",
    ":where(.mscc-ci .mscc-card){display:flex;flex-direction:column;gap:.4rem;min-width:0;padding:1rem;border:1px solid var(--mscc-line);border-radius:var(--mscc-radius);background:transparent}",
    ":where(.mscc-ci .mscc-card--feat){background:var(--mscc-tint);border-width:2px}",
    ":where(.mscc-ci .mscc-card h3){margin:0;overflow-wrap:anywhere}",
    ":where(.mscc-ci .mscc-tag){align-self:flex-start;font-size:.7em;font-weight:700;letter-spacing:.05em;text-transform:uppercase;border:1px solid var(--mscc-line);border-radius:999px;padding:.1em .65em}",
    ":where(.mscc-ci .mscc-when){font-size:.9em;font-weight:600;opacity:.8}",
    ":where(.mscc-ci .mscc-desc){margin:0;font-size:.95em}",
    ":where(.mscc-ci .mscc-link){margin-top:auto;padding-top:.4rem;font-weight:600}",
    ":where(.mscc-ci .mscc-empty){padding:1.5rem 0;opacity:.8}",
    ":where(.mscc-ci .mscc-notice){border:1px dashed var(--mscc-line);border-radius:var(--mscc-radius);padding:.5rem .75rem;font-size:.85em;margin-bottom:1rem}",
    ":where(.mscc-ci .mscc-foot){display:flex;flex-wrap:wrap;gap:.25rem 1.25rem;justify-content:space-between;margin-top:1.75rem;padding-top:.75rem;border-top:1px solid var(--mscc-line);font-size:.85em;opacity:.85}",
    ":where(.mscc-ci .mscc-sr){position:absolute;left:-9999px}"
  ].join("\n");

  function injectCSS() {
    if (document.getElementById("mscc-ci-css")) return;
    var s = document.createElement("style");
    s.id = "mscc-ci-css";
    s.appendChild(document.createTextNode(CSS));
    (document.head || document.documentElement).appendChild(s);
  }

  /* ---------- CSV parsing ---------- */
  function parseCSV(t) {
    var rows = [], row = [], f = "", q = false, i = 0, c;
    t = t.replace(/^\uFEFF/, "");
    for (; i < t.length; i++) {
      c = t[i];
      if (q) {
        if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; }
        else f += c;
      } else if (c === '"') q = true;
      else if (c === ",") { row.push(f); f = ""; }
      else if (c === "\n" || c === "\r") { if (c === "\r" && t[i + 1] === "\n") i++; row.push(f); f = ""; rows.push(row); row = []; }
      else f += c;
    }
    if (f !== "" || row.length) { row.push(f); rows.push(row); }
    return rows;
  }
  function norm(s) { return (s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(); }
  function findCol(h, keys) {
    for (var k = 0; k < keys.length; k++) for (var i = 0; i < h.length; i++) if (h[i].indexOf(keys[k]) > -1) return i;
    return -1;
  }
  function pad(n) { return ("0" + n).slice(-2); }
  function toISO(s) {
    s = (s || "").trim(); if (!s) return "";
    var m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
    if (m) return m[1] + "-" + pad(m[2]) + "-" + pad(m[3]);
    m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
    if (m) return (m[3].length == 2 ? "20" + m[3] : m[3]) + "-" + pad(m[1]) + "-" + pad(m[2]);
    var d = new Date(s);
    return isNaN(d) ? "" : d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }
  function yes(v) { return /^(y|yes|true|1|x)$/i.test((v || "").trim()); }
  function fromCSV(text) {
    var rows = parseCSV(text).filter(function (r) { return r.join("").trim() !== ""; });
    if (rows.length < 2) return [];
    var h = rows[0].map(norm);
    var ix = {
      show: findCol(h, ["show"]), feat: findCol(h, ["featured"]), cat: findCol(h, ["category"]), tag: findCol(h, ["tag"]),
      title: findCol(h, ["title"]), when: findCol(h, ["date deadline", "displayed", "date"]), desc: findCol(h, ["description"]),
      url: findCol(h, ["link url", "url"]), lt: findCol(h, ["link text"]), hide: findCol(h, ["hide after", "expire"])
    };
    return rows.slice(1).map(function (r) {
      function g(k) { return ix[k] > -1 ? (r[ix[k]] || "").trim() : ""; }
      return { show: ix.show > -1 ? yes(g("show")) : true, featured: yes(g("feat")), category: g("cat"), tag: g("tag"),
        title: g("title"), when: g("when"), desc: g("desc"), url: g("url"), linkText: g("lt"), hideAfter: toISO(g("hide")) };
    });
  }

  /* ---------- helpers ---------- */
  function todayISO() { var d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }
  function safeUrl(u) { return /^https?:\/\//i.test(u || "") ? u : ""; }
  function visible(items) {
    var t = todayISO();
    return items.filter(function (i) {
      if (!i.show || !i.title) return false;
      return CONFIG.SHOW_PAST || !i.hideAfter || i.hideAfter >= t;
    }).sort(function (a, b) { var x = a.hideAfter || "9999", y = b.hideAfter || "9999"; return x < y ? -1 : x > y ? 1 : 0; });
  }
  function shortCat(c) {
    return c.replace("Student, Professional & Institutional Development", "Development")
      .replace("Virtual Meetings, Webinars & Recordings", "Webinars & Meetings")
      .replace("Announcements & Opportunities with Deadlines", "Deadlines")
      .replace("Ongoing / Reminders", "Ongoing");
  }

  var cache = {}; // one fetch per URL per page, shared by all instances
  function load(url) {
    if (!url) return Promise.resolve({ items: SAMPLE, sample: true });
    if (cache[url]) return cache[url];
    var KEY = "mscc-ci-cache-v2";
    cache[url] = fetch(url, { cache: "no-store" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (t) { var items = fromCSV(t); try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) {} return { items: items }; })
      .catch(function () {
        var c = null; try { c = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) {}
        if (c && c.length) return { items: c };
        return { items: [], error: true };
      });
    return cache[url];
  }

  /* ---------- mount one instance ---------- */
  /* ---------- branded theme: the polished MS-CC page, shown in an auto-sizing frame ---------- */
  function mountFrame(root) {
    var u = new URL("./index.html", import.meta.url);
    var map = { category: "data-category", limit: "data-limit", featured: "data-featured", search: "data-search", heading: "data-heading" };
    Object.keys(map).forEach(function (k) { var v = root.getAttribute(map[k]); if (v) u.searchParams.set(k, v); });
    var f = document.createElement("iframe");
    f.src = u.href;
    f.title = "MS-CC Cyberinfrastructure Opportunities";
    f.style.cssText = "display:block;width:100%;border:0;min-height:320px;background:transparent";
    f.setAttribute("loading", "lazy");
    root.textContent = "";
    root.appendChild(f);
    window.addEventListener("message", function (e) {
      if (e.source === f.contentWindow && e.data && e.data.type === "mscc-ci-resize") f.style.height = e.data.height + "px";
    });
  }

  function mount(root) {
    if (root.getAttribute("data-mscc-mounted")) return;
    root.setAttribute("data-mscc-mounted", "1");

    var opt = {
      heading: root.getAttribute("data-heading"),                         // text, or "none"
      level: Math.min(5, Math.max(1, parseInt(root.getAttribute("data-heading-level"), 10) || 2)),
      category: (root.getAttribute("data-category") || "").toLowerCase(),   // substring filter
      limit: parseInt(root.getAttribute("data-limit"), 10) || 0,
      featured: (root.getAttribute("data-featured") || "").toLowerCase(),  // "only" | "hide"
      search: (root.getAttribute("data-search") || "").toLowerCase() !== "false",
      src: root.getAttribute("data-src") || CONFIG.SHEET_CSV_URL,
      theme: (root.getAttribute("data-theme") || CONFIG.DEFAULT_THEME || "branded").toLowerCase()
    };
    var box = root;
    if (opt.theme === "branded") {
      mountFrame(root);
      return;
    }
    root.classList.add("mscc-ci");
    var state = { items: [], q: "", cat: "All", sample: false, error: false };
    var H = "h" + opt.level, H2 = "h" + Math.min(6, opt.level + 1), H3 = "h" + Math.min(6, opt.level + 2);
    box.textContent = "Loading opportunities…";

    function card(i, feat) {
      var c = el("article", "mscc-card" + (feat ? " mscc-card--feat" : ""));
      if (i.tag) c.appendChild(el("span", "mscc-tag", i.tag));
      c.appendChild(el(H3, null, i.title));
      if (i.when) c.appendChild(el("div", "mscc-when", i.when));
      if (i.desc) c.appendChild(el("p", "mscc-desc", i.desc));
      var u = safeUrl(i.url);
      if (u) {
        var a = el("a", "mscc-link", (i.linkText || "Learn more") + " →");
        a.href = u; a.target = "_blank"; a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", (i.linkText || "Learn more") + ": " + i.title + " (opens in a new tab)");
        c.appendChild(a);
      }
      return c;
    }

    function render() {
      box.textContent = "";
      var head = el("header", "mscc-head");
      if (opt.heading !== "none") {
        head.appendChild(el(H, null, opt.heading || CONFIG.TITLE));
        if (!opt.heading && CONFIG.SUBTITLE) head.appendChild(el("p", "mscc-sub", CONFIG.SUBTITLE));
        box.appendChild(head);
      }
      if (state.sample) box.appendChild(el("div", "mscc-notice", "Preview mode: showing sample data. Set SHEET_CSV_URL to connect the spreadsheet."));

      var all = visible(state.items);
      if (opt.category) all = all.filter(function (i) { return i.category.toLowerCase().indexOf(opt.category) > -1; });
      if (opt.featured === "only") all = all.filter(function (i) { return i.featured; });
      if (opt.featured === "hide") all = all.filter(function (i) { return !i.featured; });
      if (opt.limit) all = all.slice(0, opt.limit);

      var cats = CONFIG.CATEGORY_ORDER.slice();
      all.forEach(function (i) { if (i.category && cats.indexOf(i.category) < 0) cats.push(i.category); });
      var present = cats.filter(function (c) { return all.some(function (i) { return i.category === c; }); });

      if (opt.search && all.length > 3) {
        var tools = el("div", "mscc-tools");
        var lab = el("label", "mscc-sr", "Search opportunities"); lab.setAttribute("for", "mscc-q-" + uid);
        var inp = el("input", "mscc-search"); inp.type = "search"; inp.id = "mscc-q-" + uid;
        inp.placeholder = "Search opportunities…"; inp.value = state.q;
        inp.addEventListener("input", function (e) { state.q = e.target.value.trim().toLowerCase(); var pos = e.target.selectionStart; render(); var n = box.querySelector("#mscc-q-" + uid); if (n) { n.focus(); try { n.setSelectionRange(pos, pos); } catch (x) {} } });
        tools.appendChild(lab); tools.appendChild(inp);
        if (present.length > 1) {
          var chips = el("div", "mscc-chips"); chips.setAttribute("role", "group"); chips.setAttribute("aria-label", "Filter by category");
          ["All"].concat(present).forEach(function (c) {
            var b = el("button", "mscc-chip", c === "All" ? "All" : shortCat(c)); b.type = "button";
            b.setAttribute("aria-pressed", state.cat === c ? "true" : "false");
            b.addEventListener("click", function () { state.cat = c; render(); });
            chips.appendChild(b);
          });
          tools.appendChild(chips);
        }
        box.appendChild(tools);
      }

      var shown = all.filter(function (i) {
        if (state.cat !== "All" && i.category !== state.cat) return false;
        return !state.q || (i.title + " " + i.desc + " " + i.tag + " " + i.when + " " + i.category).toLowerCase().indexOf(state.q) > -1;
      });

      var any = false, feat = [];
      if (state.cat === "All" && opt.featured !== "hide") {
        feat = shown.filter(function (i) { return i.featured; }).slice(0, 4);
        if (feat.length) {
          any = true;
          box.appendChild(el(H2, "mscc-section", CONFIG.FEATURED_HEADING));
          var g = el("div", "mscc-grid mscc-grid--feat");
          feat.forEach(function (i) { g.appendChild(card(i, true)); });
          box.appendChild(g);
        }
      }
      var rest = shown.filter(function (i) { return feat.indexOf(i) < 0; });
      function section(title, list) {
        if (!list.length) return; any = true;
        var h = el(H2, "mscc-section", title); h.appendChild(el("span", "mscc-count", "(" + list.length + ")")); box.appendChild(h);
        var g = el("div", "mscc-grid"); list.forEach(function (i) { g.appendChild(card(i, false)); }); box.appendChild(g);
      }
      cats.forEach(function (c) { section(c, rest.filter(function (i) { return i.category === c; })); });
      section("More", rest.filter(function (i) { return !i.category; }));

      if (!any) box.appendChild(el("p", "mscc-empty", state.error ? "We couldn't load the latest opportunities. Please try again shortly." :
        all.length ? "No opportunities match your search." : "No upcoming opportunities right now. Please check back soon."));

      var f = el("footer", "mscc-foot");
      var l = el("span"); l.appendChild(document.createTextNode("Curated by "));
      var a = el("a", null, "MS-CC"); a.href = CONFIG.MSCC_URL; a.target = "_blank"; a.rel = "noopener noreferrer"; l.appendChild(a);
      l.appendChild(document.createTextNode(" · updated monthly")); f.appendChild(l);
      if (safeUrl(CONFIG.LOC_URL)) {
        var r = el("span"); r.appendChild(document.createTextNode("Need a Letter of Collaboration? "));
        var b = el("a", null, "Request one (allow 6+ weeks)"); b.href = CONFIG.LOC_URL; b.target = "_blank"; b.rel = "noopener noreferrer"; r.appendChild(b); f.appendChild(r);
      }
      box.appendChild(f);
    }

    var uid = Math.random().toString(36).slice(2, 8);
    load(opt.src).then(function (res) { state.items = res.items; state.sample = !!res.sample; state.error = !!res.error; render(); });
  }

  function opts(o) { return o || {}; }

  /**
   * Public API (same pattern as the XRAS example).
   * msccOpportunities({ target: element, theme, heading, headingLevel, category, limit, featured, search })
   */
  function msccOpportunities(o) {
    o = opts(o);
    injectCSS();
    var t = o.target || document.getElementById("mscc-opportunities");
    if (!t) { if (window.console) console.warn("MS-CC widget: target element not found"); return; }
    var map = { heading: "data-heading", headingLevel: "data-heading-level", category: "data-category",
      limit: "data-limit", featured: "data-featured", search: "data-search", src: "data-src", theme: "data-theme" };
    Object.keys(map).forEach(function (k) { if (o[k] !== undefined && o[k] !== null) t.setAttribute(map[k], String(o[k])); });
    mount(t);
  }

  // Optional no-JS-call mode: any <div data-mscc-opportunities> mounts automatically.
  function autoInit() {
    injectCSS();
    var nodes = document.querySelectorAll("[data-mscc-opportunities]");
    for (var i = 0; i < nodes.length; i++) mount(nodes[i]);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", autoInit); else autoInit();

  export { msccOpportunities };
  export default msccOpportunities;
