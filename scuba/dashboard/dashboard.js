(function () {
  "use strict";
  // All data below is invented sample data for a mock. None of it is real.
  var STATUS = {
    thriving: { label: "Thriving", cls: "s-thriving" },
    steady: { label: "Steady", cls: "s-steady" },
    drifting: { label: "Drifting", cls: "s-drifting" },
    risk: { label: "At risk", cls: "s-risk" }
  };
  // Signal weights add up to 100.
  var SIGNALS = [
    ["capture", "People capturing each week", 30],
    ["share", "Shared Collections in use", 20],
    ["agents", "Agents connected through MCP", 15],
    ["brief", "Briefings opened", 10],
    ["exec", "Exec sponsor active", 15],
    ["voice", "What they say on calls and in messages", 10]
  ];
  var A = [
    { id: "northwind", name: "Northwind Robotics", seats: 42, stage: "Paid", status: "thriving", cap: 31, coll: 14, mcp: true, exec: true, touch: "2 days ago", next: "Ask for a customer story",
      sig: { capture: 27, share: 19, agents: 15, brief: 9, exec: 15, voice: 9 },
      time: [["Dec 9", "Hardware team added a Collection for the Q1 launch"], ["Dec 8", "Cursor connected through MCP by 6 engineers"], ["Dec 4", "VP Engineering opened 5 Briefings in a row"], ["Nov 30", "Converted from pilot to paid, 42 seats"]],
      quotes: [["Call", "Praise", "Our standup got shorter because everyone already read the Briefing."], ["Slack", "Feature request", "Can a Collection have an owner who approves what goes in?"]],
      play: "They are the reference account. Ask the VP Engineering for a 20-minute story interview and one quote we can publish." },
    { id: "halcyon", name: "Halcyon Labs", seats: 18, stage: "Paid", status: "thriving", cap: 15, coll: 9, mcp: true, exec: true, touch: "Yesterday", next: "Expand to the research team",
      sig: { capture: 28, share: 18, agents: 15, brief: 8, exec: 14, voice: 9 },
      time: [["Dec 10", "Founder shared a competitive Collection with the whole company"], ["Dec 7", "Claude connected through MCP, 40 Captures created by agents"], ["Dec 2", "Second team invited (design)"]],
      quotes: [["Email", "Praise", "This is the first tool where our agents know what we decided last week."], ["Call", "Feature request", "We want Voice notes to land in the right Collection without us picking."]],
      play: "Usage is spreading on its own. Offer to run a 30-minute kickoff for the research team and set up their first Collection with them." },
    { id: "marmalade", name: "Marmalade Systems", seats: 65, stage: "Pilot", status: "thriving", cap: 38, coll: 11, mcp: true, exec: true, touch: "3 days ago", next: "Send pilot results and pricing",
      sig: { capture: 24, share: 17, agents: 13, brief: 8, exec: 14, voice: 8 },
      time: [["Dec 8", "Chief of Staff asked for a usage summary for the exec team"], ["Dec 5", "38 of 65 people captured this week"], ["Nov 28", "Slack integration turned on in 4 channels"]],
      quotes: [["Call", "Praise", "People stopped asking where the latest deck is."], ["Call", "Risk", "Finance will ask what this costs at 300 seats before we sign."]],
      play: "Pilot ends in 9 days. Send a one-page results summary with their own numbers and a clear price for 65 and 300 seats." },
    { id: "lantern", name: "Paper Lantern Health", seats: 120, stage: "Pilot", status: "steady", cap: 34, coll: 8, mcp: false, exec: true, touch: "5 days ago", next: "Unblock security review",
      sig: { capture: 17, share: 14, agents: 0, brief: 7, exec: 13, voice: 6 },
      time: [["Dec 6", "Security questionnaire received, 61 questions"], ["Dec 3", "Clinical ops team created 3 Collections"], ["Nov 26", "IT paused the MCP rollout until review is done"]],
      quotes: [["Email", "Risk", "We cannot connect agents until our security team signs off."], ["Call", "Friction", "Half the team does not know what belongs in a Capture versus a doc."]],
      play: "The blocker is the security review, not interest. Get the questionnaire answered this week and offer a call between their IT lead and our engineer." },
    { id: "gullwing", name: "Gullwing Freight", seats: 30, stage: "Activated", status: "steady", cap: 12, coll: 5, mcp: true, exec: false, touch: "6 days ago", next: "Find an exec sponsor",
      sig: { capture: 18, share: 13, agents: 12, brief: 5, exec: 3, voice: 7 },
      time: [["Dec 5", "Ops lead connected ChatGPT through MCP"], ["Dec 1", "12 weekly capturers, flat for 3 weeks"], ["Nov 24", "Kickoff with ops team only, no exec attended"]],
      quotes: [["Slack", "Praise", "The Briefing caught a customer complaint before our Monday meeting."], ["Call", "Friction", "I am not sure my boss knows we are using this."]],
      play: "Good team usage with nobody senior watching. Ask the ops lead to bring the COO to a 15-minute readout of what the team has captured." },
    { id: "thimble", name: "Thimble & Thread", seats: 9, stage: "Paid", status: "steady", cap: 6, coll: 4, mcp: false, exec: true, touch: "8 days ago", next: "Show the agent setup",
      sig: { capture: 22, share: 14, agents: 0, brief: 7, exec: 14, voice: 7 },
      time: [["Dec 3", "Founder captured 22 items from the browser"], ["Nov 29", "Paid for 9 seats on a monthly plan"], ["Nov 20", "First shared Collection: supplier research"]],
      quotes: [["Email", "Feature request", "Is there a way to use this from our phones when we are at trade shows?"], ["Support", "Friction", "We tried to connect Claude and got stuck on the MCP step."]],
      play: "Small, paying and happy, but agents are not connected. Send a two-minute setup video and offer to do it with them on a call." },
    { id: "quokka", name: "Quokka Analytics", seats: 24, stage: "Activated", status: "steady", cap: 9, coll: 6, mcp: true, exec: true, touch: "4 days ago", next: "Propose a paid pilot",
      sig: { capture: 15, share: 15, agents: 13, brief: 6, exec: 12, voice: 7 },
      time: [["Dec 7", "CEO opened the weekly Briefing 4 weeks running"], ["Dec 2", "Analysts started Sessions from a client Collection"], ["Nov 27", "9 weekly capturers, up from 5"]],
      quotes: [["Call", "Praise", "Sessions start from what we already know about the client. That is the part I show people."], ["Call", "Risk", "We already pay for an internal wiki. I will be asked why we need both."]],
      play: "Ready for a paid conversation. Bring a short comparison of what the wiki does not do, using their own Collections as the example." },
    { id: "heron", name: "Blue Heron Legal", seats: 55, stage: "Onboarding", status: "drifting", cap: 4, coll: 1, mcp: false, exec: true, touch: "12 days ago", next: "Re-run kickoff with the team",
      sig: { capture: 6, share: 4, agents: 0, brief: 3, exec: 9, voice: 4 },
      time: [["Dec 4", "No shared Collection has been opened twice"], ["Dec 2", "Only 4 of 55 people have made a Capture"], ["Nov 29", "Managing partner signed up and invited 55 people"]],
      quotes: [["Email", "Friction", "I invited everyone but I do not think they know what to do first."], ["Call", "Risk", "Our associates will not paste client material anywhere new without guidance."]],
      play: "The exec is in and the team never started. Run a 30-minute kickoff for one practice group and build their first Collection live." },
    { id: "tinderbox", name: "Tinderbox Games", seats: 28, stage: "Activated", status: "drifting", cap: 5, coll: 3, mcp: true, exec: false, touch: "15 days ago", next: "Call the champion",
      sig: { capture: 8, share: 8, agents: 10, brief: 2, exec: 2, voice: 5 },
      time: [["Dec 1", "Weekly capturers fell from 14 to 5"], ["Nov 25", "The champion, a producer, moved to another project"], ["Nov 18", "Peak week: 14 capturers, 6 Collections"]],
      quotes: [["Slack", "Friction", "Since our producer moved teams nobody is tidying the Collections."], ["Support", "Feature request", "Can Briefings be sent to a Slack channel instead of email?"]],
      play: "Usage dropped when the champion moved. Find the new owner this week and turn on Briefings in their Slack channel so it shows up where they work." },
    { id: "saltwater", name: "Saltwater Studio", seats: 14, stage: "Onboarding", status: "drifting", cap: 2, coll: 1, mcp: false, exec: false, touch: "10 days ago", next: "Send the invite-your-team nudge",
      sig: { capture: 5, share: 4, agents: 0, brief: 3, exec: 3, voice: 6 },
      time: [["Dec 8", "No teammates invited since signup"], ["Dec 1", "One designer has made 31 Captures"], ["Nov 27", "Signed up from the launch post"]],
      quotes: [["Email", "Praise", "I love it for my own research. I have not shown the team yet."]],
      play: "One happy solo user. Send a short note with a ready-made invite and a starter Collection the team can use in their next review." },
    { id: "fernweh", name: "Fernweh Travel", seats: 80, stage: "Pilot", status: "risk", cap: 7, coll: 2, mcp: false, exec: false, touch: "21 days ago", next: "Exec check-in before pilot ends",
      sig: { capture: 4, share: 3, agents: 0, brief: 2, exec: 0, voice: 2 },
      time: [["Dec 9", "Pilot ends in 6 days"], ["Nov 30", "Sponsor (VP Product) left the company"], ["Nov 20", "7 of 80 people capturing, no change in 3 weeks"]],
      quotes: [["Call", "Risk", "With our VP gone I do not know who owns this decision."], ["Slack", "Friction", "It feels like one more place to check."]],
      play: "Sponsor left and usage never spread. Ask for 20 minutes with the new product lead before the pilot ends, and bring the two teams that did use it." },
    { id: "moonpenny", name: "Moonpenny Capital", seats: 35, stage: "Activated", status: "risk", cap: 3, coll: 4, mcp: false, exec: true, touch: "18 days ago", next: "Answer the data questions",
      sig: { capture: 4, share: 6, agents: 0, brief: 2, exec: 6, voice: 1 },
      time: [["Dec 3", "Compliance asked where Captures are stored"], ["Nov 28", "Partner paused new invites"], ["Nov 14", "Activated with 9 weekly capturers"]],
      quotes: [["Email", "Risk", "Until compliance is comfortable we have told the team to stop adding deal notes."], ["Call", "Feature request", "We need to control who can see a Collection, deal by deal."]],
      play: "Paused over data questions. Send written answers on storage and access within 24 hours and offer a call with compliance." }
  ];
  A.forEach(function (a) { a.score = SIGNALS.reduce(function (t, s) { return t + a.sig[s[0]]; }, 0); });

  var FUNNEL = [["Signed up", 240], ["First Capture", 187], ["Invited teammates", 96], ["First shared Collection", 71], ["5+ weekly capturers", 41, "activated"], ["Paid", 9]];
  var FEED = [
    ["Call", "Risk", "fernweh", "With our VP gone I do not know who owns this decision."],
    ["Email", "Friction", "heron", "I invited everyone but I do not think they know what to do first."],
    ["Slack", "Praise", "gullwing", "The Briefing caught a customer complaint before our Monday meeting."],
    ["Support", "Friction", "thimble", "We tried to connect Claude and got stuck on the MCP step."],
    ["Call", "Feature request", "moonpenny", "We need to control who can see a Collection, deal by deal."],
    ["Email", "Risk", "lantern", "We cannot connect agents until our security team signs off."],
    ["Call", "Praise", "quokka", "Sessions start from what we already know about the client. That is the part I show people."],
    ["Support", "Feature request", "tinderbox", "Can Briefings be sent to a Slack channel instead of email?"],
    ["Call", "Risk", "marmalade", "Finance will ask what this costs at 300 seats before we sign."]
  ];
  var THEMES = [
    ["The team does not know what to do first after the invite", 11, "up"],
    ["Security and data questions before connecting agents", 8, "up"],
    ["Permissions on a Collection (who can see or approve)", 7, "flat"],
    ["MCP setup is hard for non-engineers", 6, "up"],
    ["Briefings in Slack, not email", 5, "flat"],
    ["Pricing for larger teams", 4, "down"]
  ];
  var REASONS = [
    ["Only one or two people are capturing", 14],
    ["No exec sponsor after kickoff", 9],
    ["Security review still open", 7],
    ["Price for larger teams is unclear", 6],
    ["Already paying for a wiki or search tool", 5],
    ["Agents never connected, so the value stays manual", 4]
  ];
  var TODO = [
    ["Fernweh Travel", "Get 20 minutes with the new product lead before the pilot ends in 6 days."],
    ["Moonpenny Capital and Paper Lantern Health", "Send written security and data answers within 24 hours. Two accounts are stalled on the same questions, so write them once."],
    ["Blue Heron Legal", "Re-run kickoff with one practice group and build their first shared Collection live."],
    ["Product", "Bring the top theme to Friday’s review: teams stall after the invite. Propose a starter Collection and a first-week checklist."],
    ["Northwind Robotics", "Book the customer story interview while they are happiest."]
  ];

  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
  function chip(status) { var s = STATUS[status]; return el("span", "st " + s.cls, s.label); }
  function yn(v) { return el("span", "yn " + (v ? "yes" : "no"), v ? "Yes" : "No"); }
  function byId(id) { return document.getElementById(id); }
  function acct(id) { for (var i = 0; i < A.length; i++) if (A[i].id === id) return A[i]; }
  function tagCls(t) { return "tag tag-" + t.toLowerCase().replace(/\s+/g, "-"); }

  // KPIs
  var counts = { thriving: 0, steady: 0, drifting: 0, risk: 0 };
  A.forEach(function (a) { counts[a.status]++; });
  var kp = byId("kpis");
  [["thriving", "Thriving"], ["steady", "Steady"], ["drifting", "Drifting"], ["risk", "At risk"]].forEach(function (k) {
    var b = el("button", "kpi kpi-" + k[0]); b.type = "button";
    b.appendChild(el("span", "kpi-n", String(counts[k[0]]))); b.appendChild(el("span", "kpi-l", k[1]));
    b.setAttribute("aria-label", "Show " + k[1].toLowerCase() + " accounts");
    b.addEventListener("click", function () { setFilter(k[0]); byId("accounts").scrollIntoView(); });
    kp.appendChild(b);
  });
  [[Math.round(FUNNEL[4][1] / FUNNEL[0][1] * 100) + "%", "Activation rate"], [String(FUNNEL[0][1] - FUNNEL[4][1]), "Signups still in onboarding"], [String(FUNNEL[5][1]), "Converted to paid"]].forEach(function (k) {
    var d = el("div", "kpi kpi-plain"); d.appendChild(el("span", "kpi-n", k[0])); d.appendChild(el("span", "kpi-l", k[1])); kp.appendChild(d);
  });

  // Filters + table
  var filter = "all", query = "";
  var chips = byId("chips");
  [["all", "All"], ["thriving", "Thriving"], ["steady", "Steady"], ["drifting", "Drifting"], ["risk", "At risk"]].forEach(function (c) {
    var b = el("button", "fchip", c[1] + " " + (c[0] === "all" ? A.length : counts[c[0]])); b.type = "button"; b.dataset.f = c[0];
    b.setAttribute("aria-pressed", c[0] === "all" ? "true" : "false");
    b.addEventListener("click", function () { setFilter(c[0]); });
    chips.appendChild(b);
  });
  function setFilter(f) {
    filter = f;
    Array.prototype.forEach.call(chips.children, function (b) { b.setAttribute("aria-pressed", b.dataset.f === f ? "true" : "false"); });
    render();
  }
  byId("q").addEventListener("input", function (e) { query = e.target.value.trim().toLowerCase(); render(); });

  function td(label, node, cls) { var c = el("td", cls || ""); c.setAttribute("data-label", label); if (typeof node === "string") c.textContent = node; else c.appendChild(node); return c; }
  function render() {
    var tb = byId("rows"); tb.textContent = "";
    var list = A.filter(function (a) {
      if (filter !== "all" && a.status !== filter) return false;
      if (!query) return true;
      return (a.name + " " + a.stage + " " + a.next + " " + STATUS[a.status].label).toLowerCase().indexOf(query) !== -1;
    }).sort(function (x, y) { return x.score - y.score; });
    list.forEach(function (a) {
      var tr = el("tr"); tr.dataset.id = a.id;
      var th = el("th", "co"); th.scope = "row";
      var b = el("button", "co-btn", a.name); b.type = "button"; b.setAttribute("aria-haspopup", "dialog");
      b.addEventListener("click", function (ev) { ev.stopPropagation(); open(a, b); });
      th.appendChild(b); th.appendChild(el("span", "co-seats", a.seats + " people"));
      tr.appendChild(th);
      tr.appendChild(td("Stage", a.stage));
      tr.appendChild(td("Health", chip(a.status)));
      var sc = el("span", "score"); var bar = el("span", "score-bar"); var fill = el("span", "score-fill " + STATUS[a.status].cls); fill.style.width = a.score + "%"; bar.appendChild(fill);
      sc.appendChild(el("span", "score-n", String(a.score))); sc.appendChild(bar);
      tr.appendChild(td("Score", sc, "num-col"));
      tr.appendChild(td("Weekly capturers", a.cap + " of " + a.seats, "num-col"));
      tr.appendChild(td("Shared Collections", String(a.coll), "num-col"));
      tr.appendChild(td("Agents (MCP)", yn(a.mcp)));
      tr.appendChild(td("Exec sponsor", yn(a.exec)));
      tr.appendChild(td("Last touch", a.touch));
      tr.appendChild(td("Next action", a.next, "next"));
      tr.addEventListener("click", function () { open(a, b); });
      tb.appendChild(tr);
    });
    byId("empty").hidden = list.length > 0;
    byId("acct-count").textContent = list.length + " of " + A.length + " sample accounts, lowest score first";
  }
  render();

  // Drawer
  var drawer = byId("drawer"), scrim = byId("scrim"), lastFocus = null;
  function open(a, from) {
    lastFocus = from || document.activeElement;
    byId("dr-name").textContent = a.name;
    var meta = byId("dr-meta"); meta.textContent = "";
    meta.appendChild(chip(a.status)); meta.appendChild(el("span", "", a.stage + " · " + a.seats + " people · last touch " + a.touch));
    var body = byId("dr-body"); body.textContent = "";

    var s1 = el("section", "dr-sec"); s1.appendChild(el("h3", "", "Health score " + a.score + " / 100"));
    var ul = el("ul", "sigs");
    SIGNALS.forEach(function (s) {
      var li = el("li"); var top = el("div", "sig-top"); top.appendChild(el("span", "", s[1])); top.appendChild(el("span", "sig-n", a.sig[s[0]] + " / " + s[2]));
      var bar = el("div", "sig-bar"); var f = el("span", STATUS[a.status].cls); f.style.width = Math.round(a.sig[s[0]] / s[2] * 100) + "%"; bar.appendChild(f);
      li.appendChild(top); li.appendChild(bar); ul.appendChild(li);
    });
    s1.appendChild(ul); body.appendChild(s1);

    var s2 = el("section", "dr-sec dr-play"); s2.appendChild(el("h3", "", "Next action: " + a.next)); s2.appendChild(el("p", "", a.play)); body.appendChild(s2);

    var s3 = el("section", "dr-sec"); s3.appendChild(el("h3", "", "Recent activity"));
    var tl = el("ol", "tl"); a.time.forEach(function (t) { var li = el("li"); li.appendChild(el("span", "tl-d", t[0])); li.appendChild(el("span", "", t[1])); tl.appendChild(li); });
    s3.appendChild(tl); body.appendChild(s3);

    var s4 = el("section", "dr-sec"); s4.appendChild(el("h3", "", "What they said"));
    a.quotes.forEach(function (q) {
      var d = el("blockquote", "q"); var tags = el("div", "q-tags"); tags.appendChild(el("span", "tag tag-src", q[0])); tags.appendChild(el("span", tagCls(q[1]), q[1]));
      d.appendChild(tags); d.appendChild(el("p", "", "“" + q[2] + "”")); s4.appendChild(d);
    });
    body.appendChild(s4);

    drawer.hidden = false; scrim.hidden = false; document.body.classList.add("drawer-open");
    body.scrollTop = 0; byId("dr-close").focus();
  }
  function close() {
    if (drawer.hidden) return;
    drawer.hidden = true; scrim.hidden = true; document.body.classList.remove("drawer-open");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  byId("dr-close").addEventListener("click", close);
  scrim.addEventListener("click", close);
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") close();
    if (e.key === "Tab" && !drawer.hidden) {
      var f = drawer.querySelectorAll("button, a[href]"); if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  // Funnel
  var fb = byId("funnel-bars"), worst = null;
  FUNNEL.forEach(function (s, i) {
    var row = el("div", "fn-row");
    var lab = el("div", "fn-lab"); lab.appendChild(el("span", "fn-name", s[0]));
    if (s[2]) { var m = el("mark", "", "Assumption"); lab.appendChild(m); lab.appendChild(el("span", "fn-note", "my definition of an activated team")); }
    var track = el("div", "fn-track"); var bar = el("span", "fn-bar" + (s[2] ? " fn-act" : "")); bar.style.width = Math.max(4, s[1] / FUNNEL[0][1] * 100) + "%"; track.appendChild(bar);
    var nums = el("div", "fn-nums"); nums.appendChild(el("span", "fn-n", String(s[1])));
    if (i > 0) {
      var pct = Math.round(s[1] / FUNNEL[i - 1][1] * 100);
      nums.appendChild(el("span", "fn-pct", pct + "% of previous step"));
      if (i < FUNNEL.length - 1 && (!worst || pct < worst.pct)) worst = { pct: pct, from: FUNNEL[i - 1][0], to: s[0], lost: FUNNEL[i - 1][1] - s[1], row: row };
    } else nums.appendChild(el("span", "fn-pct", "start"));
    row.appendChild(lab); row.appendChild(track); row.appendChild(nums); fb.appendChild(row);
  });
  if (worst) {
    worst.row.classList.add("fn-worst");
    var call = byId("funnel-call");
    call.appendChild(el("strong", "", "Biggest drop before activation: "));
    call.appendChild(document.createTextNode(worst.from + " → " + worst.to + ". Only " + worst.pct + "% make it, and " + worst.lost + " teams stop there. One person tries Scuba and the rest never follow, so the invite step is where I’d spend my first week. Paid is low because most of this cohort is still in pilot."));
  }

  // Voice of customer
  var feed = byId("feed");
  FEED.forEach(function (f) {
    var a = acct(f[2]); var li = el("li", "q");
    var tags = el("div", "q-tags"); tags.appendChild(el("span", "tag tag-src", f[0])); tags.appendChild(el("span", tagCls(f[1]), f[1]));
    var b = el("button", "q-acct", a.name); b.type = "button"; b.addEventListener("click", function () { open(a, b); }); tags.appendChild(b);
    li.appendChild(tags); li.appendChild(el("p", "", "“" + f[3] + "”")); feed.appendChild(li);
  });
  var th = byId("themes"), maxT = THEMES[0][1];
  THEMES.forEach(function (t) {
    var li = el("li"); var top = el("div", "th-top"); top.appendChild(el("span", "th-name", t[0]));
    var tr = { up: ["↑ rising", "tr-up"], flat: ["→ steady", "tr-flat"], down: ["↓ falling", "tr-down"] }[t[2]];
    var r = el("span", "th-n"); r.appendChild(el("b", "", String(t[1]))); r.appendChild(el("span", "trend " + tr[1], tr[0])); top.appendChild(r);
    var bar = el("div", "th-bar"); var f = el("span"); f.style.width = Math.round(t[1] / maxT * 100) + "%"; bar.appendChild(f);
    li.appendChild(top); li.appendChild(bar); th.appendChild(li);
  });

  // Risk
  var rl = byId("risk-list");
  A.filter(function (a) { return a.status === "risk" || a.status === "drifting"; }).sort(function (x, y) { return x.score - y.score; }).forEach(function (a) {
    var li = el("li", "rk"); var top = el("div", "rk-top");
    var b = el("button", "co-btn", a.name); b.type = "button"; b.addEventListener("click", function () { open(a, b); });
    top.appendChild(b); top.appendChild(chip(a.status)); top.appendChild(el("span", "rk-score", "Score " + a.score));
    li.appendChild(top);
    var why = el("p", "rk-why"); why.appendChild(el("b", "", "Why: ")); why.appendChild(document.createTextNode(a.time[1] ? a.time[0][1] + ". " + a.time[1][1] + "." : a.time[0][1] + "."));
    var play = el("p", "rk-play"); play.appendChild(el("b", "", "Play: ")); play.appendChild(document.createTextNode(a.play));
    li.appendChild(why); li.appendChild(play); rl.appendChild(li);
  });
  var rs = byId("reasons"), maxR = REASONS[0][1];
  REASONS.forEach(function (r) {
    var li = el("li"); var top = el("div", "th-top"); top.appendChild(el("span", "th-name", r[0])); var n = el("span", "th-n"); n.appendChild(el("b", "", r[1] + " teams")); top.appendChild(n);
    var bar = el("div", "th-bar"); var f = el("span"); f.style.width = Math.round(r[1] / maxR * 100) + "%"; bar.appendChild(f);
    li.appendChild(top); li.appendChild(bar); rs.appendChild(li);
  });

  // To do
  var todo = byId("todo");
  TODO.forEach(function (t) { var li = el("li"); li.appendChild(el("b", "", t[0])); li.appendChild(el("span", "", t[1])); todo.appendChild(li); });
})();
