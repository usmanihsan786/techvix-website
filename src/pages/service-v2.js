// Visual-first service pages (quality bar: Web App Development). Each service has its own hero composition,
// problem visual, centrepiece (its real-world use case), "what we build" visual and process layout.
// All copy is the existing service copy; secondary detail sits in tabs and accordions.
import {
  btn,
  eyebrow,
  faq,
  ctaBand,
  arrowRight,
  check,
} from "../components/ui.js";
import { startSmall, serviceLd, faqLd } from "../components/sections.js";
import { SERVICE_SEO } from "../data/seo.js";
import { INDUSTRIES } from "../data/industries.js";
import { buildCards } from "./industry.js";
import {
  browser,
  phone,
  storefront,
  checkout,
  appShell,
  jobsTable,
  driverScreen,
  inbox,
  approval,
  auditLog,
  sources,
  chat,
  hub,
  spreadsheet,
  codeWin,
  pipeline,
  testConsole,
  tickets,
  designMorph,
  uiIcon,
  productScreen,
  bizSite,
  requestsTable,
} from "../components/visuals.js";
import {
  beforeAfter,
  oldSite,
  broken,
  repeatInbox,
} from "../components/scenes.js";
import {
  classifyPanel,
  retrievePanel,
  verifyPanel,
  sentPanel,
} from "../components/visuals.js";
import {
  productPage,
  cartScene,
  orderConfirmed,
  pageExperience,
  phoneScreens,
  fieldPain,
  sheetFan,
  approvalMails,
  connectedApp,
  draftPanel,
  systemsMap,
  syncLog,
  apiDoc,
  journeyMap,
  confusingUI,
  designSystem,
  qaBoard,
  incident,
  envBoard,
  runbook,
  infraDiagram,
  healthPanel,
  backlog,
} from "../components/svc-scenes.js";
import { TECH, techLogo } from "../data/tech.js";
import { slotBox, slotTile, hasSlotFile, photoCard } from "../components/image-slot.js";
import { related } from "./service.js";

const pad = (i) => String(i + 1).padStart(2, "0");

/* ======================== shared sections ======================== */
function hero(s, c) {
  return `
<section class="svh svh--${c.tone} svh--${s.slug}" data-theme="${c.tone}">
  <div class="svh__bg" aria-hidden="true"></div>
  <div class="svh__inner wrap">
    <div class="svh__copy">
      <p class="sh__crumb mono" data-hero-fade><a href="/services">Services</a> / ${s.num} · ${s.name}</p>
      <h1 class="svh__t" data-split="hero">${s.headline}</h1>
      <p class="svh__lead" data-hero-fade>${s.short}</p>
      <div class="svh__cta" data-hero-fade>${btn("Tell Us Your Problem", `/contact?service=${s.slug}`)}<a class="svh__alt" href="/services">All services ${arrowRight()}</a></div>
    </div>
    <div class="svh__vis" data-hero-fade><div class="svh__comp hv hv--${c.heroKind}" data-svh>${c.hero()}</div></div>
  </div>
</section>`;
}

function problem(s, c) {
  const vis = c.problemBA
    ? `${beforeAfter(`<div class="spx__scene">${c.problemBA[0]()}</div>`, `<div class="spx__scene spx__scene--after">${c.problemBA[1]()}</div>`, { labelA: c.problemBA[2], labelB: c.problemBA[3], end: 40 })}<p class="wap__hint mono">Drag to compare</p>`
    : c.problemPhoto
      ? photoCard(c.problemPhoto, "pcard--spx")
      : `<div class="spx__single">${c.problemScene()}</div>`;
  return `
<section class="spx section ${c.problemBA || c.problemPhoto ? "" : "spx--flip"}">
  <div class="wrap spx__wrap">
    <div class="spx__txt">
      ${eyebrow("Sound familiar?")}
      <h2 class="spx__t" data-split>The problems we solve.</h2>
      <p class="spx__lead" data-reveal>${s.intro}</p>
      <div class="spx__tabs" data-tabs>
        <div class="spx__tl" role="tablist"><button role="tab" aria-selected="true" class="on" data-tab="0">The problems</button><button role="tab" aria-selected="false" data-tab="1">When you need it</button></div>
        <div class="spx__panel" role="tabpanel" data-tab-panel="0">${faq(s.problems)}</div>
        <div class="spx__panel" role="tabpanel" data-tab-panel="1" hidden><ul class="spx__when">${s.when.map((w) => `<li>${check()}<span>${w}</span></li>`).join("")}</ul></div>
      </div>
    </div>
    <div class="spx__vis" data-reveal>${vis}</div>
  </div>
</section>`;
}

function builds(s, c) {
  return `
<section class="sbx section sbx--${c.tone === "dark" ? "light" : "dark"}" ${c.tone === "dark" ? "" : 'data-theme="dark"'}>
  <div class="wrap sbx__wrap">
    <div class="sbx__vis" data-reveal><div class="sbx__comp ${c.buildsPhoto ? "sbx__comp--photo" : `bv bv--${c.buildsKind || c.heroKind}`}">${c.builds()}</div></div>
    <div class="sbx__txt">
      ${eyebrow("What we build", c.tone === "dark" ? "" : "on-dark")}
      <h2 class="sbx__t" data-split>What we build.</h2>
      <div class="sbx__acc">${faq(s.builds)}</div>
    </div>
  </div>
</section>`;
}

const PROC_ICONS = ["search", "grid", "bolt", "check"];
function process(s, c) {
  const steps = s.next;
  if (c.process === "loop") {
    const pts = [
      [50, 6],
      [94, 50],
      [50, 94],
      [6, 50],
    ];
    return `
<section class="spl section">
  <div class="wrap spl__wrap">
    <div class="spl__txt">
      ${eyebrow("How it works")}
      <h2 class="spl__t" data-split>A loop, not a handover.</h2>
      <ol class="spl__list" data-loop-list>${steps.map(([t, d], i) => `<li class="${i === 0 ? "on" : ""}" data-loop-item><span class="mono">${pad(i)}</span><div><b>${t}</b><p>${d}</p></div></li>`).join("")}</ol>
    </div>
    <div class="spl__vis" data-reveal>
      <svg viewBox="0 0 100 100" class="spl__svg" aria-hidden="true"><circle cx="50" cy="50" r="44" class="spl__ring"/><circle cx="50" cy="50" r="44" class="spl__prog" data-loop-ring/><circle r="2.2" class="spl__dot" data-loop-dot/></svg>
      ${steps.map(([t], i) => `<span class="spl__node" data-loop-node style="left:${pts[i][0]}%;top:${pts[i][1]}%"><i>${uiIcon(PROC_ICONS[i])}</i>${t}</span>`).join("")}
      <div class="spl__core">${s.name}</div>
    </div>
  </div>
</section>`;
  }
  if (c.process === "vertical") {
    return `
<section class="spv section">
  <div class="wrap spv__wrap">
    <div class="spv__head">${eyebrow("How it works")}<h2 class="spv__t" data-split>How we get from problem to solved.</h2></div>
    <ol class="spv__list" data-spv>
      <svg class="spv__svg" viewBox="0 0 4 100" preserveAspectRatio="none" aria-hidden="true"><path d="M2 0 V100" class="spv__base"/><path d="M2 0 V100" class="spv__prog" data-draw-scrub/></svg>
      ${steps.map(([t, d], i) => `<li data-reveal><span class="spv__n">${i + 1}</span><div><h3>${t}</h3><p>${d}</p></div></li>`).join("")}
    </ol>
  </div>
</section>`;
  }
  return `
<section class="sph section">
  <div class="wrap">
    <div class="sph__head">${eyebrow("How it works")}<h2 class="sph__t" data-split>How we get from problem to solved.</h2></div>
    <div class="sph__rail">
      <svg class="sph__svg" viewBox="0 0 1000 40" preserveAspectRatio="none" aria-hidden="true"><path d="M60 20 H940" class="sph__base"/><path d="M60 20 H940" class="sph__prog" data-draw-scrub/></svg>
      <ol class="sph__steps">${steps.map(([t, d], i) => `<li data-reveal><span class="sph__ic">${uiIcon(PROC_ICONS[i])}</span><span class="mono">${pad(i)}</span><h3>${t}</h3><p>${d}</p></li>`).join("")}</ol>
    </div>
  </div>
</section>`;
}

function tech(s) {
  const set = Array.from(
    { length: Math.ceil(14 / s.tech.length) },
    () => s.tech
  ).flat();
  const tiles = (hid) =>
    set
      .map(
        (k, j) =>
          `<span class="eco__tile wat__tile" ${j >= s.tech.length ? "data-eco-dup" : ""} ${hid || j >= s.tech.length ? 'aria-hidden="true"' : ""}><span class="eco__logo">${techLogo(k)}</span><span class="eco__name">${TECH[k].label}</span></span>`
      )
      .join("");
  return `
<section class="wat" aria-label="Technologies">
  <div class="wrap wat__head"><p class="mono">Built with</p><p class="wat__line">Chosen for your problem, your team and the systems you already run.</p></div>
  <div class="eco__lane wat__lane" tabindex="0" aria-label="${s.tech.map((k) => TECH[k].label).join(", ")}">
    <div class="eco__track" data-wat-track><div class="eco__half">${tiles(false)}</div><div class="eco__half" aria-hidden="true">${tiles(true)}</div></div>
  </div>
</section>`;
}

function faqs(s) {
  return `
<section class="sfq section">
  <div class="wrap sfq__wrap">
    <div>${eyebrow("FAQ")}<h2 class="sfq__t" data-split>${s.name}: common questions.</h2></div>
    ${faq(s.faqs)}
  </div>
</section>`;
}

const caseHead = (title, tone = "on-dark") =>
  `<div class="cp__head">${eyebrow("Real-world use case", tone)}<h2 class="cp__t" data-split>${title}</h2></div>`;

/* ======================== centrepieces ======================== */
const CENTER = {
  // Websites: a horizontal journey from the old site to a mobile order
  journey: () => {
    const frames = [
      [
        "Old website",
        `<div class="jr__bw">${browser("ridgeline-freight.example", oldSite())}</div>`,
      ],
      [
        "Modern, responsive site",
        `<div class="jr__bw">${browser("ridgeline-supply.example", storefront())}</div>`,
      ],
      [
        "Product page",
        `<div class="jr__bw">${browser("ridgeline-supply.example/cat6-patch-kit", productPage())}</div>`,
      ],
      ["Cart", `<div class="jr__card">${cartScene()}</div>`],
      ["Checkout", `<div class="jr__card jr__card--co">${checkout()}</div>`],
      [
        "Mobile",
        `<div class="jr__phones">${phone(productScreen())}${phone(orderConfirmed())}</div>`,
      ],
    ];
    return `
<section class="jr" data-theme="dark" data-jr>
  <div class="jr__pin" data-jr-pin>
    <div class="wrap jr__top">
      ${caseHead("An outdated site, rebuilt into a full customer journey.")}
      <ol class="jr__steps">${frames.map(([t], i) => `<li class="${i === 0 ? "on" : ""}" data-jr-step><span class="mono">${pad(i)}</span>${t}</li>`).join("")}</ol>
    </div>
    <div class="jr__rail" data-jr-rail>
      <div class="jr__track" data-jr-track>${frames.map(([t, v], i) => `<figure class="jr__f" data-jr-f><div class="jr__v">${v}</div><figcaption><span class="mono">${pad(i)}</span>${t}</figcaption></figure>`).join("")}</div>
    </div>
    <div class="jr__px" data-jr-px data-state="old">${pageExperience()}</div>
  </div>
</section>`;
  },

  // Mobile: the breadth of apps we build, as photographs of real use
  appWorlds: () => {
    const kinds = [
      ["mobile-consumer-app", "Consumer apps", "Everyday apps people choose to keep on their phone."],
      ["mobile-booking-app", "Booking & wellness", "Classes, appointments and memberships in a few taps."],
      ["mobile-retail-app", "Retail & loyalty", "Shopping, rewards and orders, connected to the store."],
      ["mobile-business-app", "Business & field teams", "Work apps for people away from a desk, online or offline."],
    ];
    return `
<section class="maw section" data-theme="dark">
  <div class="wrap">
    <div class="maw__head">${caseHead("Apps for customers, members and teams.")}</div>
    <div class="maw__grid">${kinds.map(([id, t, d]) => `<article class="maw__c" data-reveal>${photoCard(id, "pcard--maw")}<h3>${t}</h3><p>${d}</p></article>`).join("")}</div>
  </div>
</section>`;
  },

  // Mobile: a big phone, the job advancing screen by screen (retired from the Mobile page; kept for reuse)
  phoneFlow: () => {
    const steps = [
      [
        "Notification",
        "A new job arrives as a push notification.",
        driverScreen("notify"),
      ],
      [
        "Task",
        "The driver checks what must happen before leaving.",
        phoneScreens.task(),
      ],
      [
        "Route",
        "Pickup and destination open as a route.",
        phoneScreens.route(),
      ],
      [
        "Update status",
        "One tap keeps dispatch informed, even from the road.",
        phoneScreens.status(),
      ],
      [
        "Capture proof",
        "Photos and a signature, captured offline if needed.",
        driverScreen("offline"),
      ],
      [
        "Sync",
        "Everything syncs with the office when signal returns.",
        phoneScreens.sync(),
      ],
    ];
    const cap = (i) =>
      `<li class="pf__c ${i === 0 ? "on" : ""}" data-pf-cap><span class="mono">${pad(i)}</span><b>${steps[i][0]}</b><p>${steps[i][1]}</p></li>`;
    return `
<section class="pf" data-theme="dark" data-pf>
  <div class="pf__pin" data-pf-pin>
    <div class="wrap">
      ${caseHead("A driver completing a job, away from a desk.")}
      <div class="pf__stage">
        <ol class="pf__col pf__col--l">${[0, 2, 4].map(cap).join("")}</ol>
        <div class="pf__phone">
          <svg class="pf__route" viewBox="0 0 200 600" preserveAspectRatio="none" aria-hidden="true"><path d="M100 0 C20 120 180 220 100 320 S40 520 100 600" data-pf-route/></svg>
          ${phone(`<div class="pf__screens">${steps.map(([, , sc], i) => `<div class="pf__s ${i === 0 ? "on" : ""}" data-pf-screen>${sc}</div>`).join("")}</div>`)}
        </div>
        <ol class="pf__col pf__col--r">${[1, 3, 5].map(cap).join("")}</ol>
      </div>
      <div class="pf__swipe" aria-hidden="true">${steps.map(([t, d, sc], i) => `<figure class="pf__sw"><div class="pf__swp">${phone(sc)}</div><figcaption><span class="mono">${pad(i)}</span><b>${t}</b><p>${d}</p></figcaption></figure>`).join("")}</div>
    </div>
  </div>
</section>`;
  },

  // Custom software: five states of the same canvas, from spreadsheets to one connected system
  transform: () => {
    const stages = [
      ["Spreadsheets", "Critical work lives in files emailed back and forth."],
      ["Duplicated data", "The same customer exists in three versions."],
      ["Manual approvals", "Decisions wait in email threads."],
      [
        "One application",
        "The work moves into a single system with one database.",
      ],
      [
        "Connected workflow",
        "Customers, orders, approvals, invoices and reports, linked.",
      ],
    ];
    return `
<section class="cxs section" data-cx>
  <div class="cx__pin" data-cx-pin>
    <div class="wrap cx__wrap">
      <div class="cx__txt">
        ${caseHead("An operations team replacing spreadsheets and manual steps.", "")}
        <ol class="cx__list">${stages.map(([t, d], i) => `<li class="${i === 0 ? "on" : ""}" data-cx-item><span class="mono">${pad(i)}</span><div><b>${t}</b><p>${d}</p></div></li>`).join("")}</ol>
        <div class="cx__dots" aria-hidden="true">${stages.map((_, i) => `<i class="${i === 0 ? "on" : ""}" data-cx-dot></i>`).join("")}</div>
      </div>
      <div class="cx" data-cx-canvas data-stage="0">
        ${sheetFan()}
        <svg class="cx__links" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M22 58 L50 40 L78 58"/></svg>
        <span class="cx__badge">Same customer · 3 versions</span>
        ${approvalMails()}
        <div class="cx__app cx__app--photo">${photoCard("custom-operations", "pcard--cx", "An operations team working from one purpose-built system")}</div>
        ${connectedApp()}
      </div>
    </div>
  </div>
</section>`;
  },

  // AI: a vertical workflow graph with a human checkpoint, and the screen for each node
  aiGraph: () => {
    const steps = [
      ["Message", "A customer email arrives.", inbox()],
      ["Classify", "Intent, priority and owner.", classifyPanel()],
      [
        "Retrieve",
        "Relevant passages from approved documents.",
        retrievePanel(),
      ],
      ["Verify", "Sources, versions and confidence checked.", verifyPanel()],
      ["Draft", "A reply is drafted from the sources.", draftPanel()],
      ["Approve", "A person approves, edits or rejects.", approval()],
      ["Send", "Sent in the original thread.", sentPanel()],
      ["Audit", "Every step is logged.", auditLog()],
    ];
    const ys = [6, 18.5, 31, 43.5, 56, 68.5, 81, 93.5];
    const xs = [30, 70, 30, 70, 30, 70, 30, 70];
    const d = ys
      .map((y, i) =>
        i === 0
          ? `M${xs[i]} ${y}`
          : `C${xs[i - 1]} ${y - 6} ${xs[i]} ${ys[i - 1] + 6} ${xs[i]} ${y}`
      )
      .join(" ");
    return `
<section class="ag" data-theme="dark" data-ag>
  <div class="ag__pin" data-ag-pin>
    <div class="wrap ag__wrap">
      <div class="ag__left">
        ${caseHead("A support team handling repetitive requests, with a person in control.")}
        <div class="ag__graph">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" class="ag__svg" aria-hidden="true"><path d="${d}" class="ag__base"/><path d="${d}" class="ag__prog" id="ag-path" data-ag-line/></svg>
          ${steps.map(([t], i) => `<span class="ag__n ${t === "Approve" ? "ag__n--human" : ""} ${i === 0 ? "on" : ""}" data-ag-node style="left:${xs[i]}%;top:${ys[i]}%"><i>${pad(i)}</i>${t}${t === "Approve" ? "<em>Human in the loop</em>" : ""}</span>`).join("")}
          <span class="ag__pk" data-ag-pk></span>
        </div>
      </div>
      <div class="ag__right ag__right--photo">
        ${photoCard("ai-human-in-the-loop", "pcard--ag", "A support specialist reviewing an AI-drafted reply")}
        <div class="ag__chips">${steps.map(([t, dsc], i) => `<div class="ag__screen ag__chip ${i === 0 ? "on" : ""}" data-ag-screen><p class="ag__cap"><span class="mono">${pad(i)}</span><b>${t}</b>${dsc}</p></div>`).join("")}</div>
      </div>
    </div>
  </div>
</section>`;
  },

  // API: a systems map where one update fans out to every system
  systems: () => `
<section class="smx section" data-theme="dark" data-smx>
  <div class="wrap smx__wrap">
    <div class="smx__txt">
      ${caseHead("One update, synced across every business system.")}
      ${syncLog()}
      <button class="smx__replay" type="button" data-smx-replay>${uiIcon("bolt")} Replay the sync</button>
    </div>
    <div class="smx__map" data-reveal>${systemsMap()}</div>
  </div>
</section>`,

  // UI/UX: the same frame evolving through five stages
  designStages: () => {
    const stages = [
      ["Journey map", "Where people get stuck today."],
      ["Low-fidelity screen", "Structure before style."],
      ["Clickable prototype", "Tested with real users."],
      ["Final interface", "Clear, accessible and consistent."],
      ["Responsive states", "The same product on every screen."],
    ];
    return `
<section class="ux section" data-ux>
  <div class="ux__pin" data-ux-pin>
    <div class="wrap">
      ${caseHead("Turning a confusing workflow into a usable product.", "")}
      <div class="ux__tabs" role="tablist">${stages.map(([t], i) => `<button class="ux__tab ${i === 0 ? "on" : ""}" role="tab" aria-selected="${i === 0}" data-ux-tab="${i}"><span class="mono">${pad(i)}</span>${t}</button>`).join("")}</div>
      <div class="ux__frame ux__frame--photo" data-ux-frame data-stage="0">
        ${["uiux-workflow-design", "uiux-wireframes", "uiux-prototype-review", "uiux-design-review", "uiux-responsive-states"].map((id, i) => `<div class="ux__l ux__l--${i}">${photoCard(id, "pcard--fill")}</div>`).join("")}
      </div>
      <p class="ux__cap" data-ux-cap>${stages.map(([t, d], i) => `<span class="${i === 0 ? "on" : ""}">${d}</span>`).join("")}</p>
    </div>
  </div>
</section>`;
  },

  // QA: a release that is blocked by a real issue, fixed, and then released
  release: () => {
    const steps = [
      "Build",
      "Device & browser matrix",
      "Automated tests",
      "Issue found",
      "Fixed",
      "All checks pass",
      "Release",
    ];
    return `
<section class="rx section" data-rx>
  <div class="wrap rx__wrap">
    <div class="rx__txt">
      ${caseHead("Catching a critical issue before it reaches production.", "")}
      <ol class="rx__list">${steps.map((t, i) => `<li data-rx-item><span class="rx__s"></span><span class="mono">${pad(i)}</span>${t}</li>`).join("")}</ol>
      <button class="smx__replay smx__replay--light" type="button" data-rx-replay>${uiIcon("bolt")} Run it again</button>
    </div>
    <div class="rx__board" data-reveal>${qaBoard()}</div>
  </div>
</section>`;
  },

  // DevOps: one release travelling through environments, then watched in production
  deploy: () => `
<section class="dx" data-theme="dark" data-dx>
  <div class="dx__pin" data-dx-pin>
    <div class="wrap">
      ${caseHead("Shipping updates safely, again and again.")}
      ${envBoard()}
    </div>
  </div>
</section>`,

  // Support: a live health panel walking through one incident
  health: () => `
<section class="hx section" data-hx>
  <div class="wrap">
    ${caseHead("Keeping a live platform stable, and better every month.", "")}
    ${healthPanel()}
  </div>
</section>`,
};

/* ======================== per-service configuration ======================== */
const inBrowser = (url, html) => browser(url, html);
export const CONFIG = {
  "websites-ecommerce": {
    tone: "dark",
    heroKind: "web",
    center: "journey",
    process: "path",
    // hero device screens are replaceable images: public/images/services/websites-ecommerce/
    // website-checkout.webp is a complete checkout card; without it the coded card is shown
    hero: () =>
      `<div class="hv__a">${browser("ridgeline-supply.example", slotBox("ecom-website-desktop", "islot--site-desktop"))}</div><div class="hv__b">${phone(slotBox("ecom-website-mobile", "islot--site-mobile"))}</div><div class="hv__c">${hasSlotFile("ecom-website-checkout") ? slotBox("ecom-website-checkout", "ui islot--checkout", "Checkout: ergonomic task chair and desk mat, total $898.00") : checkout((p, i) => slotTile(i ? "ecom-website-checkout-2" : "ecom-website-checkout-1", "co__thumb"), ["ecom-website-checkout-1", "ecom-website-checkout-2"])}</div>`,
    problemBA: [
      () => `<div class="spx__site">${oldSite()}</div>`,
      () => inBrowser("ridgeline-freight.example", bizSite()),
      "Outdated site",
      "Rebuilt",
    ],
    buildsPhoto: true,
    builds: () =>
      `${photoCard("ecom-product-experience", "pcard--fill", "A product being browsed and bought online")}<div class="sbx__over sbx__over--logos">${["wordpress", "shopify", "woocommerce", "react"].map((k) => `<span>${techLogo(k, { named: true })}</span>`).join("")}</div>`,
  },
  "mobile-app-development": {
    tone: "dark",
    heroKind: "mobile-photo",
    center: "appWorlds",
    process: "vertical",
    // photo-led: real people using real apps (no driver/dispatch screens outside Techvix TMS)
    hero: () =>
      `<div class="hv__a">${photoCard("mobile-hero", "pcard--fill", "A person using a mobile app")}</div><div class="hv__b">${photoCard("mobile-hands-detail", "pcard--fill", "Hands using a well-designed app")}</div>`,
    problemPhoto: "mobile-business-user",
    buildsPhoto: true,
    builds: () => photoCard("mobile-team", "pcard--fill", "A product team designing and testing a mobile app"),
  },
  "custom-software": {
    tone: "light",
    heroKind: "custom-photo",
    center: "transform",
    process: "path",
    // photo-led: a real business, with the scattered spreadsheet it replaces
    hero: () =>
      `<div class="hv__a">${photoCard("custom-hero", "pcard--fill", "A business team at work in its own environment")}</div><div class="hv__b ui">${spreadsheet()}</div>`,
    problemBA: [
      () => `<div class="ui">${spreadsheet()}</div>`,
      () =>
        inBrowser(
          "ops.ridgeline-freight.example",
          appShell("Requests", requestsTable(4), 0, "Synced")
        ),
      "Spreadsheets",
      "One system",
    ],
    buildsPhoto: true,
    builds: () =>
      `${photoCard("custom-workflow-team", "pcard--fill", "People handling a business workflow together")}<div class="sbx__over ui">${approval()}</div>`,
  },
  "ai-automation": {
    tone: "dark",
    heroKind: "photo",
    center: "aiGraph",
    process: "loop",
    // photo-led: people doing knowledge work with AI (no robots, no glowing graphics)
    hero: () =>
      `<div class="hv__a">${photoCard("ai-hero", "pcard--fill", "A professional working with an AI assistant")}</div><div class="hv__b">${approval()}</div>`,
    problemPhoto: "ai-support-team",
    buildsPhoto: true,
    builds: () =>
      `${photoCard("ai-document-review", "pcard--fill", "Reviewing documents with AI assistance")}<div class="sbx__over sbx__over--r">${sources()}</div>`,
  },
  "api-integration": {
    tone: "dark",
    heroKind: "api",
    center: "systems",
    process: "path",
    hero: () => `<div class="hv__a">${hub()}</div>`,
    problemPhoto: "api-operations-integration",
    buildsPhoto: true,
    builds: () =>
      `${photoCard("api-systems-team", "pcard--fill", "A team planning how their business systems connect")}<div class="sbx__over sbx__over--r ui">${codeWin()}</div>`,
  },
  "ui-ux": {
    tone: "light",
    heroKind: "photo",
    center: "designStages",
    process: "vertical",
    // photo-led: the design process itself, not another finished app window
    hero: () =>
      `<div class="hv__a">${photoCard("uiux-hero", "pcard--fill", "A designer working on interface layouts")}</div><div class="hv__b">${designSystem()}</div>`,
    problemPhoto: "uiux-user-testing",
    buildsPhoto: true,
    builds: () => photoCard("uiux-design-system", "pcard--fill", "Design-system work in progress"),
  },
  "testing-qa": {
    tone: "light",
    heroKind: "photo",
    center: "release",
    process: "path",
    hero: () =>
      `<div class="hv__a">${photoCard("qa-engineer", "pcard--fill", "A QA engineer testing across devices")}</div><div class="hv__b ui"><div class="hv__ready">${uiIcon("check")}<div><b>Ready to release</b><small>All checks passed on every target</small></div></div></div>`,
    problemPhoto: "qa-release-review",
    buildsPhoto: true,
    builds: () => photoCard("qa-device-testing", "pcard--fill", "Phones and tablets on a device-testing bench"),
  },
  "devops-cloud": {
    tone: "dark",
    heroKind: "photo",
    buildsKind: "devops",
    center: "deploy",
    process: "vertical",
    hero: () =>
      `<div class="hv__a">${photoCard("devops-engineer-monitoring", "pcard--fill", "An engineer monitoring production")}</div><div class="hv__b ui">${pipeline()}</div>`,
    problemPhoto: "devops-deployment-team",
    builds: () => `<div class="bv__a">${infraDiagram()}</div>`,
  },
  "support-maintenance": {
    tone: "light",
    heroKind: "photo",
    center: "health",
    process: "loop",
    hero: () =>
      `<div class="hv__a">${photoCard("support-engineer", "pcard--fill", "A support engineer maintaining a live product")}</div><div class="hv__b ui"><div class="hp__chart hp__chart--hero"><div class="hp__ch"><b>Response time · checkout</b><span class="hp__state">Healthy</span></div><svg viewBox="0 0 400 140" preserveAspectRatio="none" class="hp__svg" aria-hidden="true"><path d="M0 90 C40 88 70 92 100 86 S150 90 180 84 S220 88 250 86 S330 70 400 62" class="hp__l hp__l--fixed" style="opacity:1"/><path d="M0 110 H400" class="hp__th"/></svg></div></div>`,
    problemPhoto: "support-team-review",
    buildsPhoto: true,
    builds: () => photoCard("support-platform-care", "pcard--fill", "Engineers improving a live platform"),
  },
};

// AI & Automation: "By industry" cards linking to the industry pages
function byIndustry() {
  return buildCards(
    INDUSTRIES.map((i) => [i.name, i.aiCard, `/industries/${i.slug}`]),
    { title: "By industry", lead: "The same AI building blocks, applied to the work your industry does every day." }
  ).replace('class="bld section"', 'class="bld bld--ind section"');
}

// Custom Software: link to the legacy-modernization page
function legacyLink() {
  return `
<section class="sbox section">
  <div class="wrap">
    <div class="sbox__card" data-reveal>
      <div>
        ${eyebrow("Legacy modernization")}
        <h2 class="sbox__t">Still running on Microsoft Access or VB6?</h2>
        <p class="sbox__sub">We rebuild old Access, VB6 and early .NET applications as modern, secure .NET web apps, keeping the business rules your team depends on.</p>
      </div>
      <div class="sbox__actions">${btn("See legacy modernization", "/legacy-modernization", "dark")}</div>
    </div>
  </div>
</section>`;
}

export default function serviceV2Page(s) {
  const c = CONFIG[s.slug];
  return {
    title: SERVICE_SEO[s.slug][0],
    description: SERVICE_SEO[s.slug][1],
    crumb: s.name,
    jsonLd: [serviceLd(s), faqLd(s.faqs)],
    theme: c.tone,
    mount: "service",
    html: [
      hero(s, c),
      problem(s, c),
      CENTER[c.center](),
      builds(s, c),
      process(s, c),
      tech(s),
      faqs(s),
      s.slug === "ai-automation" ? byIndustry() : "",
      s.slug === "custom-software" ? legacyLink() : "",
      related(s),
      startSmall({ compact: true }),
      ctaBand({ slot: `svc-${s.slug}-cta` }),
    ].join(""),
  };
}
