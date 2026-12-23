/* =========================================================
   CONFIG: fill these in when you're ready to publish them.
   Empty values show a friendly "coming soon" toast instead.
   ========================================================= */
const CONFIG = {
  email: "nikkamsaurabh@gmail.com",
  resumeUrl: "",    // e.g. "assets/Saurabh-Nikkam-Resume.pdf"
  bookingUrl: "",   // e.g. "https://calendly.com/your-link/intro"
  whatsapp: "919535708904",   // country code (91 = India) + number, digits only
  // Where "Write a recommendation" sends visitors. This is your LinkedIn recommendations page.
  linkedinRecommend: "https://www.linkedin.com/in/saurabh-nikkam/details/recommendations/",
};

/* Where a visitor clicked from. Every WhatsApp / email enquiry says so in its pre-filled
   message, so you can tell it came from the website and from which part of it. */
const SOURCES = {
  hero: "the home page",
  "work-with-me": "the Work With Me page",
  "kind-words": "the Kind Words page",
  proof: "the Proof of Work page",
};
const whatsappMessage = (src) =>
  `Hi Saurabh 👋\nI found you through your website (from ${SOURCES[src] || "the site"}) and I'd like to talk about growing my business.\n\nMy name: \nMy business: \nWhat I need help with: `;
const emailSubject = (src) => `Website enquiry (${SOURCES[src] || "the site"})`;
const emailBody = (src) =>
  `Hi Saurabh,\n\nI found you through your website (from ${SOURCES[src] || "the site"}) and I'd like to talk about growth.\n\nName: \nCompany: \nWhat I need help with: \n`;

/* =========================================================
   HIGHLIGHTS (story circles)
   ========================================================= */
const HIGHLIGHTS = [
  {
    id: "about", emoji: "👋", label: "About",
    slides: [
      { emoji: "👋", title: "Hey, I'm Saurabh", text: "A growth & performance marketer from Bengaluru with ~5 years across EdTech, higher education and D2C." },
      { emoji: "🧩", title: "More than ads", text: "I work across the whole customer journey: where prospects drop off, which leads actually convert, and what makes acquisition cheaper." },
      { title: "Four hats I wear", list: ["📈 The Growth Marketer", "🧠 The Business Thinker", "🛠️ The Builder", "🧪 The Experimenter"] },
      { emoji: "🤝", title: "Let's work together", text: "Growth consulting, performance marketing, funnel audits and AI-powered marketing systems for founders.", cta: true },
    ],
  },
  {
    id: "wins", emoji: "🏆", label: "Wins",
    slides: [
      { metric: "5.5x", title: "ROAS", text: "IIT Patna's Generative AI for Professionals program." },
      { metric: "−37.5%", title: "Cost per lead", text: "GrowthSchool, while keeping invalid leads under 15%." },
      { metric: "20→30%", title: "Lead-to-MQL", text: "JAIN Online, by optimizing Search on CRM lead-quality data." },
      { metric: "~10x", title: "Monthly sales", text: "A D2C jewellery brand, scaled within six months at ~4x ROAS." },
      { emoji: "🏆", title: "Best Performer of the Quarter", text: "GrowthSchool, October – December 2024." },
    ],
  },
  {
    id: "philosophy", emoji: "🧭", label: "Philosophy",
    slides: [
      { emoji: "🎯", title: "Outcomes over vanity metrics", text: "Impressions, clicks and leads only matter if they turn into real business outcomes." },
      { emoji: "🔁", title: "Optimize the whole funnel", text: "Acquisition doesn't end at the form. Lead quality, engagement, sales conversion and experience all count." },
      { emoji: "🧮", title: "Better data, better decisions", text: "Combine ad data with CRM, behaviour and downstream conversion data." },
      { emoji: "🧪", title: "Experiment before scaling", text: "Problem → hypothesis → test → measure → scale what works." },
      { emoji: "⚡", title: "Tech is a multiplier", text: "AI and automation cut repetitive work and free up time for strategy and experiments." },
      { emoji: "🤝", title: "Marketing + sales, one team", text: "Both chase the same goal. Marketing decisions should reflect what sales sees downstream." },
    ],
  },
  {
    id: "method", emoji: "🧪", label: "Method",
    slides: [
      { title: "My growth method", list: ["1️⃣ Understand the business", "2️⃣ Diagnose the funnel", "3️⃣ Develop a hypothesis"] },
      { title: "…then", list: ["4️⃣ Execute experiments", "5️⃣ Measure business outcomes", "6️⃣ Scale & automate"] },
    ],
  },
  {
    id: "stack", emoji: "🧰", label: "Stack",
    slides: [
      { title: "📣 Ads & 📊 Analytics", list: ["Meta Ads · Google Ads · LinkedIn Ads", "GA4 · GTM · Mixpanel", "Clarity · VWO · Windsor.ai"] },
      { title: "💬 CRM & 🛒 Web", list: ["Superleap · Calendly · Callyzer", "AiSensy · WebEngage", "WordPress · Webflow · Shopify · GoKwik"] },
      { title: "🤖 AI & ⚙️ Automation", list: ["ChatGPT · Claude", "Lovable · Vercel", "n8n · Make · Pabbly · MCP"] },
    ],
  },
  {
    id: "insights", emoji: "✍️", label: "Insights",
    slides: [
      { emoji: "✍️", title: "Writing soon", text: "I'm turning my experiments into short, practical posts. Here's what's on the list:" },
      { title: "Coming up", list: ["Why low CPL ≠ better marketing", "How CRM data improves paid acquisition", "Turning a thank-you page into a conversion"] },
      { title: "Also on the list", list: ["How to diagnose rising CAC", "Ad spend up, sales flat: now what?", "Finding the real bottleneck in a funnel"], cta: true },
    ],
  },
];

/* =========================================================
   CASE STUDIES (feed tiles + post modal)
   ========================================================= */
const flow = (steps, isNew) =>
  `<div class="flow${isNew ? " flow--new" : ""}">${steps.map((s) => `<span>${s}</span>`).join("<i>→</i>")}</div>`;

const CASES = [
  {
    emoji: "🔎", tag: "Higher Ed · Google Ads", metric: "−25%", metricLabel: "Google Search CPL",
    title: "Scaling paid acquisition at JAIN Online", bg: "#e8f4fe",
    kpis: [["−25%", "Cost per lead"], ["20→30%", "Lead-to-MQL"], ["~₹1 Cr", "Monthly budget"], ["CRM-led", "Optimization"]],
    body: `
      <h2>JAIN Online: scaling paid acquisition</h2>
      <p class="meta">Higher education / EdTech · Google Ads, CRM &amp; analytics</p>
      <h4>🧩 Challenge</h4>
      <p>Generate relevant leads at scale while keeping acquisition efficient and lifting the share of marketing-qualified prospects.</p>
      <h4>🛠️ Approach</h4>
      <ul>
        <li>Restructured Google Search campaigns and tightened segmentation</li>
        <li>Analyzed historical CRM data</li>
        <li>Identified search terms that brought higher-quality prospects</li>
        <li>Optimized on downstream funnel performance, not just CPL</li>
      </ul>
      <h4>📈 Results</h4>
      <ul>
        <li><b>25% lower</b> cost per lead</li>
        <li>Lead-to-MQL conversion up from <b>20% to 30%</b></li>
        <li>Better alignment between acquisition and lead quality</li>
      </ul>
      <div class="learning">💡 <b>Learning:</b> A cheaper lead isn't always a better lead. Bring downstream qualification and conversion data into acquisition decisions.</div>`,
  },
  {
    emoji: "💳", tag: "Higher Ed · Funnel experiment", metric: "~3%", metricLabel: "of Search leads paid to apply, no sales call",
    title: "Turning leads into direct applicants", bg: "#f2f9ff",
    kpis: [["~3%", "Leads paid directly"], ["0", "Sales calls needed"], ["1", "New self-serve journey"], ["Less", "Friction for high intent"]],
    body: `
      <h2>JAIN Online: turning leads into direct applicants</h2>
      <p class="meta">Higher education · Funnel experiment</p>
      <h4>🧩 Challenge</h4>
      <p>The funnel leaned on sales calling every prospect after they filled in the form.</p>
      ${flow(["Ad", "Landing page", "Lead form", "Thank-you page", "Sales follow-up"])}
      <h4>💡 Hypothesis</h4>
      <p>High-intent prospects might start their application right away, without waiting for a sales call.</p>
      <h4>🧪 Experiment</h4>
      <p>Replaced the thank-you page with a direct application &amp; registration-payment page.</p>
      ${flow(["Ad", "Landing page", "Lead form", "Application + registration payment"], true)}
      <h4>📈 Result</h4>
      <p><b>~3% of Google Search leads</b> made a direct application payment without any sales intervention.</p>
      <ul>
        <li>Less friction for high-intent prospects</li>
        <li>An extra self-service conversion path</li>
        <li>Proof that conversion opportunities exist after the lead form</li>
      </ul>
      <p class="caveat">Note: these are registration payments, not completed admissions.</p>
      <div class="learning">💡 <b>Learning:</b> The thank-you page is prime real estate. Use it to give ready buyers a next step.</div>`,
  },
  {
    emoji: "📅", tag: "Executive Ed · Journey design", metric: "4.8x", metricLabel: "conversion: booked vs form-only leads",
    title: "IIT Patna: improving lead-to-admission conversion", bg: "#dff0fd",
    kpis: [["5.4%", "Booked-lead conversion"], ["1.1%", "Form-only conversion"], ["~33%", "Admissions from <10% of leads"], ["5.5x", "Program ROAS"]],
    body: `
      <h2>IIT Patna: improving lead-to-admission conversion</h2>
      <p class="meta">Generative AI for Professionals · ~₹30–35 lakh monthly budget</p>
      <h4>🧩 Challenge</h4>
      <p>The funnel relied on outbound sales calls, which limited lead connectivity, engagement and conversion.</p>
      ${flow(["Ad", "Landing page", "Lead form", "Outbound sales call"])}
      <h4>💡 Hypothesis</h4>
      <p>Prospects who choose to book a counselling session show stronger purchase intent.</p>
      <h4>🧪 Experiment</h4>
      <p>Added Calendly-based counselling bookings to the existing funnel.</p>
      ${flow(["Ad", "Landing page", "Lead form", "Book counselling", "Session", "Admission"], true)}
      <h4>📈 Results</h4>
      <ul>
        <li>Form-only leads converted at <b>1.1%</b>; counselling-booked leads at <b>5.4%</b> (~<b>4.8x</b>)</li>
        <li>Booked leads were <b>&lt;10%</b> of lead volume but drove <b>~33%</b> of admissions</li>
        <li><b>5.5x ROAS</b> on the program's paid acquisition</li>
      </ul>
      <p class="caveat">Booked leads showed higher <i>observed</i> conversion. Some of that is self-selection; the experiment alone isn't claimed to cause the full difference.</p>
      <div class="learning">💡 <b>Learning:</b> Give high-intent customers an easier way to convert and acquisition gets more effective.</div>`,
  },
  {
    emoji: "🧪", tag: "EdTech · CRO", metric: "16→25%", metricLabel: "landing-page conversion",
    title: "GrowthSchool: conversion rate optimization", bg: "#e8f4fe",
    kpis: [["+56%", "Relative CVR lift"], ["−37.5%", "Cost per lead"], ["<15%", "Invalid leads"], ["~4x", "Lead-gen ROAS"]],
    body: `
      <h2>GrowthSchool: conversion rate optimization</h2>
      <p class="meta">Cohort &amp; workshop funnels · Clarity, Mixpanel, VWO, A/B testing</p>
      <h4>🧩 Challenge</h4>
      <p>Improve landing-page performance and acquisition efficiency across cohort-based learning and workshop funnels.</p>
      <h4>🛠️ Approach</h4>
      <ul>
        <li>Studied landing-page behaviour with heatmaps and session recordings</li>
        <li>Found friction in the customer journey</li>
        <li>A/B tested landing-page improvements</li>
        <li>Evaluated acquisition quality, then optimized campaigns and journeys</li>
      </ul>
      <h4>📈 Results</h4>
      <ul>
        <li>Landing-page conversion <b>16% → 25%</b> (+9 pts, ~<b>56%</b> relative)</li>
        <li>Cost per lead down <b>37.5%</b></li>
        <li>Invalid leads held <b>below 15%</b></li>
        <li>~<b>4x ROAS</b> across lead-gen campaigns</li>
      </ul>
      <div class="learning">💡 <b>Learning:</b> Growth doesn't always need more ad spend. Converting the traffic you already have can unlock big efficiency gains.</div>`,
  },
  {
    emoji: "💰", tag: "EdTech · Monetization", metric: "~2.5x", metricLabel: "full-funnel ROAS",
    title: "GrowthSchool: full-funnel monetization", bg: "#f2f9ff",
    kpis: [["~2.5x", "Full-funnel ROAS"], ["Workshops", "Top of funnel"], ["Upsells", "& cross-sells"], ["Order bumps", "Tested"]],
    body: `
      <h2>GrowthSchool: full-funnel monetization</h2>
      <p class="meta">Paid workshops &amp; learning programs</p>
      <h4>🧩 Challenge</h4>
      <p>Build and improve customer journeys for paid workshops and learning programs.</p>
      <h4>🛠️ Approach</h4>
      <ul>
        <li>Launched top-of-funnel paid workshops</li>
        <li>Experimented with workshop pricing</li>
        <li>Tested upsells, cross-sells and order bumps</li>
        <li>Evaluated full-funnel acquisition economics</li>
      </ul>
      <h4>📈 Result</h4>
      <p>~<b>2.5x full-funnel ROAS</b> across relevant workshop initiatives.</p>
      <div class="learning">💡 <b>Learning:</b> Judge campaigns on the whole monetization journey, not just the first purchase.</div>`,
  },
  {
    emoji: "💍", tag: "D2C · Meta Ads", metric: "~10x", metricLabel: "monthly sales in 6 months",
    title: "Matree Jewels: scaling D2C e-commerce", bg: "#dff0fd",
    kpis: [["~10x", "Monthly sales growth"], ["~4x", "ROAS while scaling"], ["6 mo", "Timeframe"], ["COD + prepaid", "Checkout work"]],
    body: `
      <h2>Matree Jewels: scaling D2C e-commerce growth</h2>
      <p class="meta">D2C jewellery &amp; accessories · Meta Ads, Shopify, GA, Clarity, GoKwik, WhatsApp</p>
      <h4>🧩 Challenge</h4>
      <p>Scale an emerging jewellery brand while keeping acquisition economics healthy.</p>
      <h4>🛠️ Approach</h4>
      <ul>
        <li>Product-focused creative strategy; tested ad angles and messaging</li>
        <li>Optimized Meta campaigns</li>
        <li>Improved product pages and purchase journeys</li>
        <li>Tested offers and discounts; worked on prepaid vs COD conversion</li>
        <li>Abandoned-checkout and remarketing flows</li>
        <li>Tracked acquisition and blended ROAS</li>
      </ul>
      <h4>📈 Results</h4>
      <ul>
        <li>~<b>10x monthly sales growth</b> within six months</li>
        <li>~<b>4x ROAS</b> during the scaling period</li>
      </ul>
      <div class="learning">💡 <b>Learning:</b> D2C growth needs creative, paid media, customer experience, offers and checkout working together.</div>`,
  },
  {
    emoji: "📍", tag: "Higher Ed · Meta Ads", metric: "Geo-first", metricLabel: "audience strategy for working pros",
    title: "NITK Surathkal: audience & acquisition strategy", bg: "#e8f4fe",
    kpis: [["Online", "M.Tech program"], ["~₹30 L", "Planned monthly budget"], ["Geo", "Segmented targeting"], ["Pros", "Working-professional audience"]],
    body: `
      <h2>NITK Surathkal: audience &amp; acquisition strategy</h2>
      <p class="meta">Online M.Tech · Meta Ads</p>
      <h4>🧩 Challenge</h4>
      <p>Reach working professionals interested in advanced technical education.</p>
      <h4>🛠️ Approach</h4>
      <ul>
        <li>Built geography-specific Meta advertising strategies</li>
        <li>Segmented audiences by location and professional relevance</li>
        <li>Worked on program positioning and acquisition messaging</li>
        <li>Planned program-level budget of ~₹30 lakh per month</li>
      </ul>
      <p class="caveat">Measured outcome data isn't published for this program, so this case study focuses on strategy.</p>`,
  },
  {
    emoji: "🤖", tag: "Marketing ops · AI", metric: "~1 hr", metricLabel: "manual reporting saved",
    title: "AI-powered marketing reporting", bg: "#f2f9ff",
    kpis: [["~1 hr", "Saved on reporting"], ["Ads + CRM", "Connected to LLMs"], ["Faster", "Bottleneck spotting"], ["Practical", "Not a product"]],
    body: `
      <h2>AI-powered marketing reporting</h2>
      <p class="meta">Marketing operations · LLMs, ad platforms, CRM</p>
      <h4>🧩 Challenge</h4>
      <p>Reporting meant pulling and stitching data from ad platforms, spreadsheets and CRM by hand.</p>
      <h4>🛠️ Solution</h4>
      <p>Connected ad platforms and CRM systems to large language models to simplify reporting, analysis and diagnostics.</p>
      <ul>
        <li>AI-assisted campaign performance analysis</li>
        <li>CRM funnel and lead-quality analysis</li>
        <li>Automated reporting workflows</li>
        <li>Marketing &amp; sales diagnostics; faster bottleneck spotting</li>
      </ul>
      <h4>📈 Result</h4>
      <p>~<b>1 hour</b> of manual reporting effort saved.</p>
      <div class="learning">💡 <b>Learning:</b> A practical use of AI in marketing ops: less time compiling numbers, more time acting on them.</div>`,
  },
];


/* =========================================================
   PROOF OF WORK
   To add images: save them in assets/proof/ (gallery) and
   assets/logos/ (logos) using the file names below. Any file
   that's missing shows as a dashed "add image" slot.
   ========================================================= */
/* Brand wall under the highlights: 2 rows of equal tiles that drift sideways (marquee), faded at both edges.
   Order matters. Logos live in assets/logos/wall/ (transparent PNGs);
   any missing file shows as a clean name tile. shape: tall | avatar tweaks sizing. */
const BRANDS = [
  { name: "JAIN", file: "jain-online.png" },
  { name: "Dash of RCB", file: "dash-of-rcb.png", shape: "tall" },
  { name: "GrowthSchool", file: "growthschool.png" },
  { name: "Outskill", file: "outskill.png" },
  { name: "Matree Jewels", file: "matree-jewels.png", shape: "avatar" },
  { name: "Learn Overseas", file: "learn-overseas.png" },
  { name: "ChaiBag", file: "chaibag.png", shape: "tall" },
  { name: "Zoop Vadapav", file: "zoop-vadapav.png" },
  { name: "Precious Life", file: "precious-life.png" },
  { name: "LWL8", file: "lwl8.png" },
  { name: "Indias Popup", file: "indias-popup.png", shape: "tall" },
  { name: "Bima Garage", file: "bima-garage.png" },
  { name: "Suchenix", file: "suchenix.png", shape: "wide" },
  { name: "SCUBE", file: "scube.png", shape: "wide" },
];

const PROOF = [
  {
    company: "USDC Global", years: "2025 – 2026", role: "Performance Marketing Manager", logo: "usdc-global.png",
    story: `I led paid acquisition and funnel growth for <b>higher-education and executive-education programs</b>, managing program-level budgets of <b>₹30 lakh to ₹1 crore a month</b> and working closely with sales to fix what happened after the lead form.`,
    programs: [
      { name: "JAIN Online", file: "jain.png" },
      { name: "IIT Patna", file: "iit-patna.png" },
      { name: "NITK Surathkal", file: "nitk.png" },
      { name: "IIM Trichy", file: "iim-trichy.png" },
      { name: "IIM Mumbai", file: "iim-mumbai.png" },
      { name: "IIIT Dharwad", file: "iiit-dharwad.png" },
      { name: "IIT Jammu", file: "iit-jammu.png" },
    ],
    wins: [
      `Reduced JAIN Online's Google Search <b>CPL by 25%</b> by restructuring campaigns around CRM lead-quality data`,
      `Improved JAIN Online's <b>lead-to-MQL conversion from 20% to 30%</b>`,
      `Built a direct application &amp; payment journey where <b>~3% of Search leads paid to apply</b> without a sales call`,
      `Achieved <b>5.5x ROAS</b> for IIT Patna's Generative AI for Professionals program`,
      `Counselling-booked leads at IIT Patna converted <b>~4.8x</b> better than form-only leads, driving <b>~33% of admissions</b> from under 10% of leads`,
      `Developed geo-specific Meta acquisition strategy for NITK Surathkal's Online M.Tech`,
      `Connected ad platforms and CRM to AI, saving <b>~1 hour</b> of manual reporting`,
    ],
    gallery: [
      { file: "usdc-1.jpg", caption: "Restructuring Google Search for JAIN Online." },
      { file: "usdc-2.jpg", caption: "Turning the thank-you page into a direct application." },
      { file: "usdc-3.jpg", caption: "Counselling-booking journey for IIT Patna." },
      { file: "usdc-4.jpg", caption: "Geo-targeted Meta creatives for NITK Surathkal." },
      { file: "usdc-5.jpg", caption: "AI-assisted landing pages for faster testing." },
      { file: "usdc-6.jpg", caption: "AI-powered marketing & CRM reporting." },
    ],
  },
  {
    company: "GrowthSchool", years: "2023 – 2025", role: "Performance Marketing Associate, Founder's Office", logo: "growthschool.png",
    story: `Working with the <b>Founder's Office</b>, I ran paid acquisition and growth experiments across learning categories like AI, design, SEO and product management, partnering with sales, engineering and data teams.`,
    wins: [
      `<b>Reduced CPL by 37.5%</b> while keeping invalid leads <b>below 15%</b>`,
      `Improved landing-page <b>conversion from 16% to 25%</b> with Clarity, Mixpanel and VWO`,
      `Delivered <b>~4x ROAS</b> across lead-generation campaigns`,
      `Reached <b>~2.5x full-funnel ROAS</b> on workshop funnels by testing pricing, upsells, cross-sells and order bumps`,
      `Set up conversion tracking and the <b>Meta Conversions API</b>`,
      `Named <b>Best Performer of the Quarter</b> (Oct – Dec 2024) 🏆`,
    ],
    gallery: [
      { file: "growthschool-1.jpg", caption: "Landing-page experiments that lifted conversion to 25%." },
      { file: "growthschool-2.jpg", caption: "Paid workshop funnels and order bumps." },
      { file: "growthschool-3.jpg", caption: "Ad creatives across AI, design & product categories." },
    ],
  },
  {
    company: "Matree Jewels", years: "Client", role: "D2C jewellery · Growth consulting", logo: "matree-jewels.png",
    story: `An emerging <b>D2C jewellery brand</b>. I worked across creative strategy, Meta Ads, product pages, offers and checkout to scale sales while keeping acquisition economics healthy.`,
    wins: [
      `Scaled <b>monthly sales ~10x within six months</b>`,
      `Held <b>~4x ROAS</b> during the scaling period`,
      `Tested ad angles, offers and discounts; improved <b>prepaid &amp; COD</b> conversion with GoKwik`,
      `Set up abandoned-checkout and remarketing flows, including WhatsApp`,
    ],
    gallery: [
      { file: "matree-1.jpg", caption: "Product-focused Meta ad creatives." },
      { file: "matree-2.jpg", caption: "Product page & checkout improvements." },
      { file: "matree-3.jpg", caption: "Abandoned-checkout & WhatsApp remarketing." },
    ],
  },
  {
    company: "Independent Freelancer", years: "2019 – 2021", role: "Websites, landing pages & acquisition for small businesses", logo: "freelance.png",
    story: `Where the builder in me started. As an <b>independent freelancer</b> I worked with small businesses on their websites, landing pages, paid acquisition and marketing automation.`,
    wins: [
      `Delivered <b>50+ WordPress websites</b> for small businesses`,
      `Built landing pages and customer-acquisition campaigns`,
      `Implemented early marketing automation solutions`,
    ],
    gallery: [
      { file: "early-1.jpg", caption: "Selected WordPress websites." },
      { file: "early-2.jpg", caption: "Landing pages for small businesses." },
      { file: "early-3.jpg", caption: "Acquisition campaigns & automations." },
    ],
  },
];

const logoSlot = (l, cls = "") =>
  `<figure class="logo ${cls}" title="${l.name}${l.note ? " · " + l.note : ""}">
     <div class="logo__box"><img src="assets/logos/${l.file}" alt="${l.name} logo" data-slot="${l.name}" /></div>
     ${l.note ? `<figcaption>${l.note}</figcaption>` : ""}
   </figure>`;

function renderProof() {
  const el = document.getElementById("proof");
  el.innerHTML = `
    ${PROOF.map((p) => `
      <article class="pow__item">
        <h2 class="pow__title">${p.company} <span>(${p.years})</span></h2>
        <p class="pow__role">${p.role}</p>
        <div class="pow__logo">${logoSlot({ name: p.company, file: p.logo }, "logo--lg")}</div>
        <hr class="pow__rule" />
        <h3 class="pow__h">The Story</h3>
        <p>${p.story}</p>
        ${p.programs ? `
          <p class="pow__sub">Programs I handled <span class="muted">(via USDC Global)</span></p>
          <div class="progs">${p.programs.map((l) => `
            <div class="prog">
              <span class="prog__mark"><img src="assets/logos/programs/${l.file}" alt="" onerror="this.parentElement.style.display='none'" /></span>
              <span class="prog__name">${l.name}</span>
            </div>`).join("")}</div>` : ""}
        <h3 class="pow__h">Key Achievements</h3>
        <ul class="pow__wins">${p.wins.map((w) => `<li>${w}</li>`).join("")}</ul>
        <div class="gallery">
          ${p.gallery.map((g) => `
            <figure class="shot">
              <div class="shot__img"><img src="assets/proof/${g.file}" alt="${g.caption}" data-slot="${g.file}" /></div>
              <figcaption>${g.caption}</figcaption>
            </figure>`).join("")}
        </div>
      </article>`).join("")}`;

  // Missing files turn into visible placeholders
  el.querySelectorAll("img[data-slot]").forEach((img) => {
    const fail = () => {
      const box = img.parentElement;
      const isShot = box.classList.contains("shot__img");
      box.classList.add("is-empty");
      img.style.display = "none";
      box.insertAdjacentHTML("afterbegin",
        `<span class="slot"><b>${isShot ? "🖼️ Add image" : img.dataset.slot}</b><small>${img.getAttribute("src").split("/").pop()}</small></span>`);
    };
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail, { once: true });
  });
}
renderProof();

function renderBrands() {
  const el = document.getElementById("brands");
  if (!el) return;
  const tile = (b, hidden) => `
    <figure class="brand${b.shape ? " brand--" + b.shape : ""}" title="${b.name}"${hidden ? ' aria-hidden="true"' : ""}>
      <div class="brand__tile"><img src="assets/logos/wall/${b.file}" alt="${hidden ? "" : b.name + " logo"}" data-slot="${b.name}" /></div>
    </figure>`;
  // two rows of seven; each row is an endless marquee (the list is repeated once for a seamless loop)
  const half = Math.ceil(BRANDS.length / 2);
  const rows = [BRANDS.slice(0, half), BRANDS.slice(half)];
  el.innerHTML = rows.map((row, i) => `
    <div class="marquee${i === 1 ? " marquee--rev" : ""}">
      <div class="marquee__track">
        ${row.map((b) => tile(b, false)).join("")}
        ${row.map((b) => tile(b, true)).join("")}
      </div>
    </div>`).join("");
  el.querySelectorAll("img[data-slot]").forEach((img) => {
    const fail = () => {
      const box = img.parentElement;
      box.classList.add("is-empty");
      img.style.display = "none";
      box.insertAdjacentHTML("afterbegin", `<span class="brand__name">${img.dataset.slot}</span>`);
    };
    if (img.complete && img.naturalWidth === 0) fail();
    else img.addEventListener("error", fail, { once: true });
  });
}
renderBrands();

/* =========================================================
   KIND WORDS (what people say about Saurabh)
   Add real testimonials here, only with the person's permission. Example:
   { quote: "Saurabh found the leak in our funnel in a week.", name: "Full Name",
     role: "Founder", company: "Company", photo: "assets/people/name.jpg" }   // photo is optional
   Until there are some, three clearly-marked placeholder cards are shown.
   ========================================================= */
const TESTIMONIALS = [
  {
    quote: "I highly recommend Saurabh for any digital marketing role.\n\nDeep understanding of digital marketing strategies and tools excels in managing Google Ads and Facebook Ads campaigns.\n\nHe improved website optimization and used a creative data-driven approach to enhance landing pages, improve user experience, and boost conversion rates.\n\nHis comprehensive mastery, including proficiency with digital marketing tools like Google Ads, Facebook Ads, chatbots and optimizing the funnel significantly boosted our campaign's ROI.",
    name: "CA Aditya Malpani", role: "Co-founder", company: "GB Foods India",
    meta: "Client · July 2024", photo: "assets/people/aditya-malpani.jpg",
  },
  {
    quote: "It has been a journey full of achievements while working with Saurabh for our company i.e. Precious Life. Saurabh brings energy, initiative to the table. He understands how digital marketing needs to be fine tuned for various businesses. His execution is with quality and within budgets & timelines.\n\nI recommend Saurabh to those companies who need to utilise the power of digital media to grow their business.",
    name: "Sudarshan Nagaonkar", role: "Founder & CEO", company: "Suchenix Private Limited",
    meta: "Client · September 2021", photo: "assets/people/sudarshan-nagaonkar.jpg",
  },
  {
    quote: "Working with Saurabh has been a great learning experience for me. Not only he helped me with website design, he helped me with the automation tools that helped me shrink some processes from a few hours of work to less than 5 minutes of work. Not to mention the speed at which he would complete the assigned tasks! A special mention of the video editing skills.\nHe has a great ability to learn quickly all the new tools I have shared with him!\nAlways willing to learn and share his expertise in Social Media Marketing, Facebook Ads, Google Ads - just to mention a few skills.\nI am surprised, at such a young age, to have a great command of all these skills!\nI'd say, my review of his capabilities is just a tip of an iceberg!\nHe has tremendous potential to help anyone who is looking forward to 'Growth Hecking' and Social Media Marketing.",
    name: "Praful Thakkar", role: "Real Estate Professional", company: "LAER Realty Partners",
    meta: "Managed Saurabh directly · November 2022", photo: "assets/people/praful-thakkar.jpg",
  },
  {
    quote: "I have personally worked with Saurabh and and found he really goes to an extra mile to deliver his commitment and he always helps you from planning to execution..\n\nSo If you are somebody who have no clue of Media buying he is the guy :)",
    name: "Vijay Kumar Nayak", role: "Founder", company: "Kyoren OS",
    meta: "Worked together · January 2022", photo: "assets/people/vijay-nayak.jpg",
  },
];

const RECOGNITION = [
  { emoji: "🏆", title: "Best Performer of the Quarter", where: "GrowthSchool", when: "Oct – Dec 2024" },
];

function renderKindWords() {
  const el = document.getElementById("kw");
  if (!el) return;
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const card = (t) => {
    const initials = t.name.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
    const avatar = t.photo ? `<img src="${esc(t.photo)}" alt="" />` : `<span>${esc(initials)}</span>`;
    const long = t.quote.length > 430;
    return `
      <figure class="quote">
        <blockquote${long ? ' class="is-clamped"' : ""}>${esc(t.quote).replace(/\n/g, "<br>")}</blockquote>
        ${long ? '<button class="quote__more" type="button" aria-expanded="false">Read more</button>' : ""}
        <figcaption>
          <span class="quote__avatar">${avatar}</span>
          <span><b>${esc(t.name)}</b><small>${esc([t.role, t.company].filter(Boolean).join(" · "))}</small>${t.meta ? `<small class="quote__meta">${esc(t.meta)}</small>` : ""}</span>
        </figcaption>
      </figure>`;
  };
  const slots = [
    ["From a manager", "A few words from someone I've reported to."],
    ["From a founder", "A founder I've helped with growth."],
    ["From a client", "A client I've worked with on a project."],
  ];
  const recommend = CONFIG.linkedinRecommend;
  el.innerHTML = `
    <h2 class="pow__title">What people say about <span>Saurabh</span></h2>
    <p class="kw__lead">Kind words from the managers, founders and teammates I've worked with. 💬</p>

    <div class="kw__recog">
      ${RECOGNITION.map((r) => `
        <div class="recog">
          <span class="recog__emoji">${r.emoji}</span>
          <div><b>${esc(r.title)}</b><small>${esc(r.where)} · ${esc(r.when)}</small></div>
        </div>`).join("")}
    </div>

    <div class="quotes">
      ${TESTIMONIALS.length
        ? TESTIMONIALS.map(card).join("")
        : slots.map(([who, hint]) => `
          <div class="quote quote--soon">
            <span class="quote__mark" aria-hidden="true">“</span>
            <p><b>${who}</b></p>
            <p class="muted">${hint} Coming soon.</p>
          </div>`).join("")}
    </div>

    <div class="kw__cta">
      <p><b>Worked with me?</b> I'd love a few words from you on LinkedIn.</p>
      <a class="btn btn--blue" href="${recommend}" target="_blank" rel="noopener">✍️ Write a recommendation on LinkedIn</a>
    </div>`;
  el.addEventListener("click", (e) => {
    const b = e.target.closest(".quote__more");
    if (!b) return;
    const open = b.previousElementSibling.classList.toggle("is-clamped") === false;
    b.textContent = open ? "Show less" : "Read more";
    b.setAttribute("aria-expanded", String(open));
  });
}
renderKindWords();

/* =========================================================
   Helpers
   ========================================================= */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function toast(msg) {
  let t = $("#toast");
  if (!t) {
    t = document.createElement("div");
    t.id = "toast";
    Object.assign(t.style, {
      position: "fixed", left: "50%", bottom: "24px", transform: "translateX(-50%)",
      background: "#0f1419", color: "#fff", padding: "10px 16px", borderRadius: "10px",
      fontSize: "14px", zIndex: 200, boxShadow: "0 6px 24px rgba(0,0,0,.2)", transition: "opacity .2s",
    });
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.style.opacity = "1";
  clearTimeout(t._h);
  t._h = setTimeout(() => (t.style.opacity = "0"), 2400);
}

/* =========================================================
   Tabs
   ========================================================= */
/* Tabs currently shown (they appear in the order of the tab buttons in index.html). The other
   panels (case-studies, expertise, built) are still in the page, just hidden. To switch one back
   on, add its id here. All six: "case-studies", "proof-of-work", "kind-words", "expertise",
   "built", "work-with-me". */
const TAB_IDS = ["proof-of-work", "kind-words", "work-with-me"];
$$(".tab").forEach((t) => { t.hidden = !TAB_IDS.includes(t.dataset.tab); });

function selectTab(id, { scroll = false } = {}) {
  if (!TAB_IDS.includes(id)) id = TAB_IDS[0];
  $$(".tab").forEach((t) => {
    const on = t.dataset.tab === id;
    t.setAttribute("aria-selected", on);
    t.tabIndex = on ? 0 : -1;
  });
  $$(".panel").forEach((p) => (p.hidden = p.id !== id));
  if (scroll) {
    const y = $(".tabs-sentinel").getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: y, behavior: window.scrollY > y ? "instant" : "smooth" });
  }
}

$$(".tab").forEach((t) =>
  t.addEventListener("click", () => {
    history.replaceState(null, "", "#" + t.dataset.tab);
    selectTab(t.dataset.tab, { scroll: $(".tabs").classList.contains("is-stuck") });
  })
);

// Tabs become a sticky nav bar once the profile scrolls away
new IntersectionObserver(([e]) => $(".tabs").classList.toggle("is-stuck", !e.isIntersecting))
  .observe($(".tabs-sentinel"));
$(".tabs__me").addEventListener("click", (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); });
$(".tabs").addEventListener("keydown", (e) => {
  if (!["ArrowLeft", "ArrowRight"].includes(e.key)) return;
  const tabs = $$(".tab");
  const i = tabs.indexOf(document.activeElement);
  const next = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
  next.focus();
  next.click();
});

document.addEventListener("click", (e) => {
  const go = e.target.closest("[data-goto]");
  if (go) {
    e.preventDefault();
    if (go.hasAttribute("data-close-post")) closePost();
    if (!$("#story").hidden) closeStory();
    history.replaceState(null, "", "#" + go.dataset.goto);
    selectTab(go.dataset.goto, { scroll: true });
    return;
  }
  const ph = e.target.closest("[data-placeholder]");
  if (ph) {
    const kind = ph.dataset.placeholder;
    const src = ph.dataset.src || "hero";
    const wa = CONFIG.whatsapp && "https://wa.me/" + CONFIG.whatsapp.replace(/\D/g, "") + "?text=" + encodeURIComponent(whatsappMessage(src));
    const mail = CONFIG.email && "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(emailSubject(src)) + "&body=" + encodeURIComponent(emailBody(src));
    const url = kind === "resume" ? CONFIG.resumeUrl : kind === "booking" ? CONFIG.bookingUrl : kind === "whatsapp" ? wa : mail;
    if (url) {
      ph.href = url;
      if (kind !== "email") { ph.target = "_blank"; ph.rel = "noopener"; }
      return;
    }
    e.preventDefault();
    toast(kind === "resume" ? "📄 Resume link coming soon" : kind === "booking" ? "📅 Booking link coming soon" : kind === "whatsapp" ? "💬 WhatsApp link coming soon" : "✉️ Email coming soon. Use LinkedIn for now!");
  }
});

/* =========================================================
   Case study grid + post modal
   ========================================================= */
const grid = $("#case-grid");
CASES.forEach((c, i) => {
  const b = document.createElement("button");
  b.className = "tile";
  b.style.setProperty("--tile-bg", c.bg);
  b.setAttribute("aria-label", `Case study ${i + 1}: ${c.title}`);
  b.innerHTML = `
    <span class="tile__emoji">${c.emoji}</span>
    <span class="tile__tag">${String(i + 1).padStart(2, "0")} · ${c.tag}</span>
    <span class="tile__metric">${c.metric}<small>${c.metricLabel}</small></span>
    <span class="tile__title">${c.title}</span>`;
  b.addEventListener("click", () => openPost(i));
  grid.appendChild(b);
});
const cta = document.createElement("button");
cta.className = "tile tile--cta";
cta.dataset.goto = "work-with-me";
cta.innerHTML = `
  <span class="tile__emoji">👋</span>
  <span class="tile__tag">09 · Next case study</span>
  <span class="tile__metric">You?<small>Your growth story could be next</small></span>
  <span class="tile__title">Let's work together</span>`;
grid.appendChild(cta);

let postIndex = 0;
let lastFocus = null;

function renderPost(i) {
  const c = CASES[i];
  postIndex = i;
  const media = $("#post-media");
  media.style.setProperty("--tile-bg", c.bg);
  media.innerHTML = `
    <span class="tile__tag">${String(i + 1).padStart(2, "0")} · ${c.tag}</span>
    <div class="pm-metric">${c.metric}</div>
    <div class="pm-label">${c.metricLabel}</div>
    <div class="pm-kpis">${c.kpis.map(([v, l]) => `<div><b>${v}</b><span>${l}</span></div>`).join("")}</div>`;
  $("#post-kicker").textContent = `Case study ${String(i + 1).padStart(2, "0")} of ${String(CASES.length).padStart(2, "0")}`;
  const body = $("#post-body");
  body.innerHTML = c.body;
  body.querySelector("h2")?.setAttribute("id", "post-title");
  body.scrollTop = 0;
  $(".post__card").scrollTop = 0;
}

function openPost(i) {
  lastFocus = document.activeElement;
  renderPost(i);
  $("#post").hidden = false;
  document.body.style.overflow = "hidden";
  history.replaceState(null, "", "#case-" + (i + 1));
  $("#post-close").focus();
}
function closePost() {
  $("#post").hidden = true;
  document.body.style.overflow = "";
  history.replaceState(null, "", "#" + TAB_IDS[0]);
  lastFocus?.focus?.();
}
$("#post-close").addEventListener("click", closePost);
$("#post").addEventListener("click", (e) => { if (e.target.id === "post") closePost(); });
$("#post-prev").addEventListener("click", () => { renderPost((postIndex - 1 + CASES.length) % CASES.length); history.replaceState(null, "", "#case-" + (postIndex + 1)); });
$("#post-next").addEventListener("click", () => { renderPost((postIndex + 1) % CASES.length); history.replaceState(null, "", "#case-" + (postIndex + 1)); });

/* =========================================================
   Highlights + story viewer
   ========================================================= */
const hlList = $("#highlights");
HIGHLIGHTS.forEach((h, i) => {
  const li = document.createElement("li");
  li.innerHTML = `<button class="hl-btn" aria-label="Open ${h.label} highlight">
      <span class="hl-btn__ring"><span>${h.emoji}</span></span>
      <span class="hl-btn__label">${h.label}</span></button>`;
  li.firstElementChild.addEventListener("click", () => openStory(i));
  hlList.appendChild(li);
});

const STORY_MS = 7000;
let sH = 0, sS = 0, sStart = 0, sElapsed = 0, sRaf = 0, sPaused = false;

function renderSlide() {
  const h = HIGHLIGHTS[sH];
  const s = h.slides[sS];
  $("#story-title").textContent = h.label;
  $("#story-bars").innerHTML = h.slides.map((_, k) => `<i class="${k < sS ? "done" : ""}"><b></b></i>`).join("");
  $("#story-body").innerHTML = `
    ${s.emoji ? `<div class="story__emoji">${s.emoji}</div>` : ""}
    ${s.metric ? `<div class="story__metric">${s.metric}</div>` : ""}
    ${s.title ? `<h3>${s.title}</h3>` : ""}
    ${s.text ? `<p>${s.text}</p>` : ""}
    ${s.list ? `<ul>${s.list.map((x) => `<li>${x}</li>`).join("")}</ul>` : ""}
    ${s.cta ? `<a href="#work-with-me" data-goto="work-with-me" class="btn" style="background:#fff;color:#0a7ad6;margin-top:20px;align-self:flex-start;position:relative;z-index:4">Let's talk 👋</a>` : ""}`;
  sElapsed = 0;
  sStart = performance.now();
}

function tick(now) {
  if (!sPaused) {
    const p = Math.min(1, (sElapsed + now - sStart) / STORY_MS);
    const bar = $$("#story-bars i b")[sS];
    if (bar) bar.style.width = p * 100 + "%";
    if (p >= 1) return nextSlide();
  }
  sRaf = requestAnimationFrame(tick);
}

function openStory(i) {
  lastFocus = document.activeElement;
  sH = i; sS = 0; sPaused = false;
  $("#story").hidden = false;
  document.body.style.overflow = "hidden";
  renderSlide();
  cancelAnimationFrame(sRaf);
  sRaf = requestAnimationFrame(tick);
  $("#story-close").focus();
}
function closeStory() {
  cancelAnimationFrame(sRaf);
  $("#story").hidden = true;
  document.body.style.overflow = "";
  lastFocus?.focus?.();
}
function nextSlide() {
  cancelAnimationFrame(sRaf);
  if (sS < HIGHLIGHTS[sH].slides.length - 1) sS++;
  else if (sH < HIGHLIGHTS.length - 1) { sH++; sS = 0; }
  else return closeStory();
  renderSlide();
  sRaf = requestAnimationFrame(tick);
}
function prevSlide() {
  cancelAnimationFrame(sRaf);
  if (sS > 0) sS--;
  else if (sH > 0) { sH--; sS = HIGHLIGHTS[sH].slides.length - 1; }
  renderSlide();
  sRaf = requestAnimationFrame(tick);
}
function pauseStory(on) {
  if (on && !sPaused) { sElapsed += performance.now() - sStart; sPaused = true; }
  else if (!on && sPaused) { sStart = performance.now(); sPaused = false; }
}

$("#story-next").addEventListener("click", nextSlide);
$("#story-prev").addEventListener("click", prevSlide);
$("#story-close").addEventListener("click", closeStory);
$("#story").addEventListener("click", (e) => { if (e.target.id === "story") closeStory(); });
const card = $(".story__card");
card.addEventListener("mouseenter", () => pauseStory(true));
card.addEventListener("mouseleave", () => pauseStory(false));
card.addEventListener("touchstart", () => pauseStory(true), { passive: true });
card.addEventListener("touchend", () => pauseStory(false));

/* =========================================================
   Keyboard + hash routing
   ========================================================= */
document.addEventListener("keydown", (e) => {
  if (!$("#story").hidden) {
    if (e.key === "Escape") closeStory();
    if (e.key === "ArrowRight") nextSlide();
    if (e.key === "ArrowLeft") prevSlide();
  } else if (!$("#post").hidden) {
    if (e.key === "Escape") closePost();
    if (e.key === "ArrowRight") $("#post-next").click();
    if (e.key === "ArrowLeft") $("#post-prev").click();
  }
});

function route() {
  const h = location.hash.slice(1);
  const m = h.match(/^case-(\d+)$/);
  if (m && CASES[m[1] - 1] && TAB_IDS.includes("case-studies")) { selectTab("case-studies"); openPost(m[1] - 1); return; }
  selectTab(h || TAB_IDS[0], { scroll: TAB_IDS.includes(h) && h !== TAB_IDS[0] });
}
window.addEventListener("hashchange", route);
route();

/* =========================================================
   Contact form (opens the visitor's email app)
   ========================================================= */
$("#contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  if (!CONFIG.email) {
    $("#form-note").textContent = "📬 The form isn't connected yet. Please reach out on LinkedIn for now!";
    return;
  }
  const subject = `${d.type}: ${d.name}${d.company ? " (" + d.company + ")" : ""}`;
  const body = `Name: ${d.name}\nEmail: ${d.email}\nCompany: ${d.company}\nType: ${d.type}\nChallenge: ${d.challenge}\n\n${d.message}`;
  location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  $("#form-note").textContent = "✅ Opening your email app…";
});

$("#year").textContent = new Date().getFullYear();

/* =========================================================
   Dark / night mode toggle
   ========================================================= */
(function () {
  const root = document.documentElement;
  const btn = document.getElementById("theme-toggle");
  const mq = window.matchMedia ? matchMedia("(prefers-color-scheme: dark)") : null;
  const saved = () => { try { return localStorage.getItem("theme"); } catch (e) { return null; } };

  function apply(theme) {
    root.setAttribute("data-theme", theme);
    const dark = theme === "dark";
    btn.setAttribute("aria-pressed", String(dark));
    btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    btn.title = dark ? "Light mode" : "Dark / night mode";
  }

  apply(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  btn.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    apply(next);
    try { localStorage.setItem("theme", next); } catch (e) {}
  });

  // follow the system setting until the visitor picks one themselves
  if (mq) mq.addEventListener("change", (e) => { if (!saved()) apply(e.matches ? "dark" : "light"); });
})();
