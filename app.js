// Lloura Standalone Landing Page — Blurred Slow Fluid Flow & Human Segments
// Strictly flat solid fills & strokes (zero gradients, zero checks/tags/alerts)

const PORTRAITS = {
  woman1: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=160&q=80",
  woman2: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=160&q=80",
  man1: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=160&q=80",
  man2: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=160&q=80",
};

const PRESETS = {
  fintech: {
    query: "Fintech founders in Lagos & London",
    regionTag: "Africa · UK · US",
    title: "B2B Fintech & Payments",
    desc: "Payment rails, treasury tools, and merchant infrastructure teams.",
    buyers: "Founder, CEO, Head of Growth",
    markets: "Lagos · London · New York",
    privacy: "UK-GDPR & opt-out",
    samples: [
      { avatar: PORTRAITS.man1, company: "Moniepoint", person: "Tunde Adeyemi · Head of Growth", email: "tunde@moniepoint.com" },
      { avatar: PORTRAITS.woman1, company: "Kora Payments", person: "Chioma Nwosu · VP Partnerships", email: "chioma@korahq.com" },
    ],
  },
  logistics: {
    query: "Logistics companies in Northern Europe",
    regionTag: "Europe · EU",
    title: "Logistics & Supply Chain",
    desc: "Freight forwarders, cold-chain operators, and port software teams.",
    buyers: "Co-Founder, COO, Commercial Director",
    markets: "Stockholm · Rotterdam · Hamburg",
    privacy: "EU-GDPR defaults",
    samples: [
      { avatar: PORTRAITS.woman2, company: "Nordic Freight", person: "Astrid Lindholm · Co-Founder", email: "astrid@nordicfreight.se" },
      { avatar: PORTRAITS.man2, company: "HarborLine BV", person: "Bram Vermeer · Commercial Director", email: "bram@harborline.nl" },
    ],
  },
  dtc: {
    query: "DTC skincare brands in the US",
    regionTag: "North America",
    title: "DTC Consumer & Skincare",
    desc: "Independent skincare and wellness brands scaling retail and retention.",
    buyers: "Founder, Head of Marketing",
    markets: "New York · Los Angeles · Austin",
    privacy: "CAN-SPAM opt-out",
    samples: [
      { avatar: PORTRAITS.woman2, company: "Solis Botanicals", person: "Maya Lin · Founder", email: "maya@solisbotanicals.com" },
      { avatar: PORTRAITS.woman1, company: "Atelier Loom", person: "Hannah Brooks · Head of Marketing", email: "hannah@atelierloom.co" },
    ],
  },
  health: {
    query: "Digital health clinics in UK & Canada",
    regionTag: "UK · Canada",
    title: "Digital Health & Clinics",
    desc: "Modern outpatient groups and telehealth practices growing bookings.",
    buyers: "Founder, Medical Director",
    markets: "London · Toronto · Manchester",
    privacy: "UK-GDPR & CASL",
    samples: [
      { avatar: PORTRAITS.woman2, company: "Kestrel Health", person: "Claire Bennett · Founder & CEO", email: "claire@kestrelhealth.co" },
      { avatar: PORTRAITS.man1, company: "Northway Care", person: "Dr. Samir Patel · Co-Founder", email: "samir@northwaycare.ca" },
    ],
  },
  devtools: {
    query: "Developer tools startups in US & APAC",
    regionTag: "US · APAC",
    title: "Cloud & Developer Tools",
    desc: "Infrastructure and API teams converting adoption into contracts.",
    buyers: "Co-Founder, CTO, Head of DevRel",
    markets: "San Francisco · Singapore · Sydney",
    privacy: "Global opt-out",
    samples: [
      { avatar: PORTRAITS.man2, company: "StackTrace IO", person: "Kenji Sato · Co-Founder & CTO", email: "kenji@stacktrace.io" },
      { avatar: PORTRAITS.man1, company: "ForgeRun Cloud", person: "Liam O'Connor · Head of Growth", email: "liam@forgerun.dev" },
    ],
  },
};

// ============================================================================
// SLOW EASED ALIGNED FLUID NODE FLOW (STRICTLY FLAT, ZERO GRADIENTS)
// ============================================================================
function initHeroCanvas() {
  const stage = document.getElementById("hero-stage");
  const canvas = document.getElementById("hero-bg-canvas");
  if (!stage || !canvas) return { triggerPulse: () => {} };

  const ctx = canvas.getContext("2d");
  if (!ctx) return { triggerPulse: () => {} };

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const CELL = 48;
  const POINTER_RADIUS = 170;

  // Unified gentle flow direction: bottom-left -> top-right (~ -18 deg)
  const FLOW_ANGLE = -0.31;
  const FLOW_COS = Math.cos(FLOW_ANGLE);
  const FLOW_SIN = Math.sin(FLOW_ANGLE);

  let width = 0;
  let height = 0;
  let cols = 0;
  let rows = 0;
  let offsetX = 0;
  let offsetY = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let lastTime = performance.now();
  let elapsed = 0;

  const targetPointer = { x: -9999, y: -9999, active: false };
  const smoothPointer = { x: -9999, y: -9999, strength: 0 };

  const ripples = [];
  const streams = [];

  function easeInOutCubic(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lifeEnvelope(p) {
    if (p <= 0 || p >= 1) return 0;
    if (p < 0.22) return easeInOutCubic(p / 0.22);
    if (p > 0.78) return easeInOutCubic((1 - p) / 0.22);
    return 1;
  }

  function createStreamNode(index, total, stagger) {
    const laneCount = Math.max(6, Math.round(height / 82));
    const laneIdx = index % laneCount;
    const laneSpacing = (height + 240) / laneCount;
    const baseY = laneIdx * laneSpacing - 60 + ((index % 3) - 1) * 14;
    const isAccent = index % 3 === 0;
    const isSquare = index % 2 === 0;

    return {
      progress: stagger ? (index / total) * 0.95 : 0,
      speed: 0.022 + (laneIdx % 3) * 0.0035,
      baseY,
      waveAmp: 16 + (laneIdx % 3) * 5,
      waveFreq: 0.0042,
      phaseOffset: laneIdx * 0.45,
      size: isAccent ? 6.5 : 4.6,
      isAccent,
      isSquare,
      history: [],
    };
  }

  function getStreamPosition(node, t) {
    const travel = width + 220;
    const x = -110 + node.progress * travel;
    const slopeY = x * FLOW_SIN;
    const fluidSway =
      Math.sin(x * node.waveFreq - t * 0.55 + node.phaseOffset) * node.waveAmp +
      Math.cos(x * node.waveFreq * 0.5 - t * 0.32) * 7;
    let y = node.baseY + slopeY + fluidSway;

    if (smoothPointer.strength > 0.01) {
      const dx = x - smoothPointer.x;
      const dy = y - smoothPointer.y;
      const dist = Math.hypot(dx, dy);
      if (dist < POINTER_RADIUS && dist > 0.01) {
        const falloff = easeInOutCubic(1 - dist / POINTER_RADIUS) * smoothPointer.strength;
        y += (dy / dist) * falloff * 18;
      }
    }

    return { x, y };
  }

  function resize() {
    const rect = stage.getBoundingClientRect();
    width = rect.width;
    height = rect.height;
    dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    cols = Math.ceil(width / CELL) + 2;
    rows = Math.ceil(height / CELL) + 2;
    offsetX = Math.floor((width - (cols - 1) * CELL) / 2);
    offsetY = Math.floor((height - (rows - 1) * CELL) / 2);

    streams.length = 0;
    const count = width < 680 ? 16 : 30;
    for (let i = 0; i < count; i++) {
      streams.push(createStreamNode(i, count, true));
    }
  }

  function triggerPulse(clientX, clientY) {
    const rect = stage.getBoundingClientRect();
    const x = typeof clientX === "number" ? clientX - rect.left : width * 0.35;
    const y = typeof clientY === "number" ? clientY - rect.top : height * 0.55;
    ripples.push({
      originX: x,
      originY: y,
      progress: 0,
      duration: 2.2,
      maxDist: Math.max(width, height) * 0.85,
    });
  }

  stage.addEventListener("pointermove", (e) => {
    const rect = stage.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;
    if (!targetPointer.active) {
      smoothPointer.x = px;
      smoothPointer.y = py;
    }
    targetPointer.x = px;
    targetPointer.y = py;
    targetPointer.active = true;
  });

  stage.addEventListener("pointerleave", () => {
    targetPointer.active = false;
  });

  stage.addEventListener("click", (e) => {
    if (e.target.closest("button, a, input, form")) return;
    triggerPulse(e.clientX, e.clientY);
  });

  function drawStaticGrid() {
    ctx.clearRect(0, 0, width, height);
    ctx.fillStyle = "#D6CFC7";
    for (let c = 0; c < cols; c++) {
      for (let r = 0; r < rows; r++) {
        ctx.fillRect(offsetX + c * CELL - 1, offsetY + r * CELL - 1, 2, 2);
      }
    }
  }

  function renderFrame(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    elapsed += dt;

    if (targetPointer.active) {
      smoothPointer.x += (targetPointer.x - smoothPointer.x) * Math.min(1, dt * 6);
      smoothPointer.y += (targetPointer.y - smoothPointer.y) * Math.min(1, dt * 6);
      smoothPointer.strength += (1 - smoothPointer.strength) * Math.min(1, dt * 4.5);
    } else {
      smoothPointer.strength += (0 - smoothPointer.strength) * Math.min(1, dt * 3);
    }

    ctx.clearRect(0, 0, width, height);

    const introEase = easeInOutCubic(Math.min(1, elapsed / 1.8));

    for (let i = ripples.length - 1; i >= 0; i--) {
      ripples[i].progress += dt / ripples[i].duration;
      if (ripples[i].progress >= 1) ripples.splice(i, 1);
    }

    // Parallel fluid guide curves aligned with flow direction
    ctx.strokeStyle = `rgba(24, 20, 18, ${(0.036 * introEase).toFixed(3)})`;
    ctx.lineWidth = 1;
    const laneCount = Math.max(6, Math.round(height / 82));
    const laneSpacing = (height + 240) / laneCount;
    ctx.beginPath();
    for (let l = 0; l < laneCount; l++) {
      const baseY = l * laneSpacing - 60;
      const phase = l * 0.45;
      for (let x = -40; x <= width + 40; x += 28) {
        const y =
          baseY +
          x * FLOW_SIN +
          Math.sin(x * 0.0042 - elapsed * 0.55 + phase) * (16 + (l % 3) * 5) +
          Math.cos(x * 0.0021 - elapsed * 0.32) * 7;
        if (x === -40) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
    }
    ctx.stroke();

    // Synchronized fluid grid nodes moving in unison
    for (let c = 0; c < cols; c++) {
      const baseX = offsetX + c * CELL;
      for (let r = 0; r < rows; r++) {
        const baseY = offsetY + r * CELL;

        const proj = baseX * FLOW_COS + baseY * FLOW_SIN;
        const wave = Math.sin(proj * 0.011 - elapsed * 0.72);
        const crest = easeInOutCubic((wave + 1) * 0.5);

        let drawX = baseX + FLOW_COS * (crest - 0.5) * 14 * introEase;
        let drawY =
          baseY +
          FLOW_SIN * (crest - 0.5) * 14 * introEase +
          Math.cos(proj * 0.009 - elapsed * 0.55) * 3.5 * introEase;

        let pointerBoost = 0;
        if (smoothPointer.strength > 0.01) {
          const dx = baseX - smoothPointer.x;
          const dy = baseY - smoothPointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < POINTER_RADIUS && dist > 0.01) {
            pointerBoost = easeInOutCubic(1 - dist / POINTER_RADIUS) * smoothPointer.strength;
            drawX += FLOW_COS * pointerBoost * 10;
            drawY += FLOW_SIN * pointerBoost * 10;
          }
        }

        let pulseBoost = 0;
        for (const rp of ripples) {
          const easedDist = easeInOutCubic(rp.progress) * rp.maxDist;
          const d = Math.hypot(baseX - rp.originX, baseY - rp.originY);
          const band = Math.max(0, 1 - Math.abs(d - easedDist) / 56);
          if (band > pulseBoost) {
            pulseBoost = band * (1 - rp.progress);
          }
        }

        const energy = Math.min(1, crest * 0.45 + pointerBoost * 0.75 + pulseBoost);

        if (pulseBoost > 0.38 || pointerBoost > 0.52) {
          const len = 3.2 + energy * 3;
          ctx.strokeStyle = `rgba(194, 65, 12, ${(0.72 * introEase).toFixed(2)})`;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(drawX - FLOW_COS * len, drawY - FLOW_SIN * len);
          ctx.lineTo(drawX + FLOW_COS * len, drawY + FLOW_SIN * len);
          ctx.stroke();
        } else if (crest > 0.74) {
          const alpha = ((crest - 0.74) / 0.26) * 0.48 * introEase;
          ctx.fillStyle = `rgba(194, 65, 12, ${alpha.toFixed(2)})`;
          ctx.fillRect(drawX - 1.5, drawY - 1.5, 3, 3);
        } else {
          ctx.fillStyle = `rgba(168, 162, 158, ${((0.26 + crest * 0.25) * introEase).toFixed(2)})`;
          ctx.fillRect(drawX - 1, drawY - 1, 2, 2);
        }
      }
    }

    // Aligned drifting fluid nodes
    const livePositions = [];
    for (let i = 0; i < streams.length; i++) {
      const node = streams[i];
      node.progress += node.speed * dt;

      if (node.progress >= 1) {
        streams[i] = createStreamNode(i, streams.length, false);
        continue;
      }

      const env = lifeEnvelope(node.progress) * introEase;
      if (env <= 0.01) continue;

      const pos = getStreamPosition(node, elapsed);
      node.history.unshift(pos);
      if (node.history.length > 14) node.history.pop();

      livePositions.push({ x: pos.x, y: pos.y, env, isAccent: node.isAccent });

      for (let h = 1; h < node.history.length; h++) {
        const prev = node.history[h - 1];
        const curr = node.history[h];
        const trailAlpha = (1 - h / node.history.length) * 0.42 * env;
        ctx.strokeStyle = node.isAccent
          ? `rgba(194, 65, 12, ${trailAlpha.toFixed(3)})`
          : `rgba(24, 20, 18, ${(trailAlpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = node.isAccent ? 1.5 : 1.15;
        ctx.beginPath();
        ctx.moveTo(prev.x, prev.y);
        ctx.lineTo(curr.x, curr.y);
        ctx.stroke();
      }

      const s = node.size * (0.65 + 0.35 * env);
      ctx.fillStyle = node.isAccent
        ? `rgba(194, 65, 12, ${(0.88 * env).toFixed(2)})`
        : `rgba(24, 20, 18, ${(0.62 * env).toFixed(2)})`;

      if (node.isSquare) {
        ctx.fillRect(pos.x - s / 2, pos.y - s / 2, s, s);
      } else {
        ctx.beginPath();
        ctx.arc(pos.x, pos.y, s * 0.58, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Subtle solid connectors linking neighboring aligned nodes
    ctx.lineWidth = 1;
    for (let i = 0; i < livePositions.length; i++) {
      const a = livePositions[i];
      for (let j = i + 1; j < livePositions.length; j++) {
        const b = livePositions[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 135) {
          const linkAlpha = easeInOutCubic(1 - d / 135) * Math.min(a.env, b.env) * 0.16;
          ctx.strokeStyle =
            a.isAccent || b.isAccent
              ? `rgba(194, 65, 12, ${linkAlpha.toFixed(3)})`
              : `rgba(24, 20, 18, ${linkAlpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }
    }

    window.requestAnimationFrame(renderFrame);
  }

  resize();
  window.addEventListener("resize", resize);

  if (prefersReducedMotion) {
    drawStaticGrid();
  } else {
    window.requestAnimationFrame(renderFrame);
  }

  return { triggerPulse };
}

const heroCanvas = initHeroCanvas();

// ============================================================================
// HERO SEARCH & OPEN SWISS EDITORIAL SEGMENTS INDEX
// ============================================================================
const icpForm = document.getElementById("icp-search-form");
const icpInput = document.getElementById("icp-search-input");
const segmentIndex = document.getElementById("segment-index");

const SEGMENT_ORDER = ["fintech", "logistics", "dtc", "health", "devtools"];
let openSegmentKey = "fintech";

function renderSegmentIndex() {
  if (!segmentIndex) return;

  segmentIndex.innerHTML = SEGMENT_ORDER.map((key, idx) => {
    const seg = PRESETS[key];
    const isOpen = key === openSegmentKey;
    const num = String(idx + 1).padStart(2, "0");

    return `
      <div class="segment-row${isOpen ? " is-open" : ""}" data-seg-row="${key}">
        <button
          type="button"
          class="segment-trigger"
          aria-expanded="${isOpen}"
          data-seg-toggle="${key}"
        >
          <span class="segment-row-num">${num}</span>
          <span class="segment-row-title">${seg.title}</span>
          <span class="segment-row-markets">${seg.markets}</span>
          <span class="segment-row-toggle" aria-hidden="true">+</span>
        </button>

        <div class="segment-expand">
          <div class="segment-expand-spacer"></div>
          <div>
            <p class="segment-expand-desc">${seg.desc}</p>
            <div class="segment-facts">
              <span><strong>Buyers:</strong> ${seg.buyers}</span>
              <span><strong>Privacy:</strong> ${seg.privacy}</span>
            </div>
            <a href="https://app.lloura.space" class="segment-action-link">Start with ${seg.title} &rarr;</a>
          </div>

          <div class="segment-people">
            ${seg.samples
              .map(
                (s) => `
              <div class="segment-person-line">
                <div class="segment-person-left">
                  <img class="person-avatar" src="${s.avatar}" alt="${s.person}" />
                  <div>
                    <div class="co-name">${s.company}</div>
                    <div class="co-person">${s.person}</div>
                  </div>
                </div>
                <span class="person-email">${s.email}</span>
              </div>`
              )
              .join("")}
          </div>
        </div>
      </div>
    `;
  }).join("");

  segmentIndex.querySelectorAll("button[data-seg-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.segToggle;
      if (!key) return;
      openSegmentKey = openSegmentKey === key ? "" : key;
      renderSegmentIndex();
    });
  });
}

function selectSegment(key) {
  openSegmentKey = key in PRESETS ? key : "fintech";
  renderSegmentIndex();
}

icpForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = (icpInput?.value || "").trim();
  const lower = q.toLowerCase();
  let key = "fintech";
  if (lower.includes("logistic") || lower.includes("freight") || lower.includes("europe")) {
    key = "logistics";
  } else if (lower.includes("skin") || lower.includes("dtc") || lower.includes("retail")) {
    key = "dtc";
  } else if (lower.includes("health") || lower.includes("clinic")) {
    key = "health";
  } else if (lower.includes("dev") || lower.includes("cloud") || lower.includes("saas")) {
    key = "devtools";
  }

  selectSegment(key);
  heroCanvas.triggerPulse();
  window.setTimeout(() => {
    document.getElementById("segments")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, 240);
});

// ============================================================================
// DARK OBSIDIAN REVIEW ACTION (NO STATUS BADGE / ALERT)
// ============================================================================
const stampBtn = document.getElementById("stamp-btn");
const stampMeta = document.getElementById("stamp-meta");

stampBtn?.addEventListener("click", () => {
  const isSigned = stampBtn.dataset.signed === "true";
  if (isSigned) {
    stampBtn.dataset.signed = "false";
    stampBtn.textContent = "Approve & send";
    stampBtn.classList.remove("btn-accent");
    stampBtn.classList.add("btn-light");
    if (stampMeta) stampMeta.textContent = "tunde@moniepoint.com";
  } else {
    stampBtn.dataset.signed = "true";
    stampBtn.textContent = "Queued to send";
    stampBtn.classList.remove("btn-light");
    stampBtn.classList.add("btn-accent");
    if (stampMeta) stampMeta.textContent = "Signed off for delivery";
  }
});

// Closing CTA confirmation (no checkmark)
const footerForm = document.getElementById("footer-cta-form");
const footerInput = document.getElementById("footer-cta-input");

footerForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const btn = footerForm.querySelector("button[type='submit']");
  const email = (footerInput?.value || "").trim();
  if (!btn) return;
  if (!email.includes("@")) {
    footerInput?.focus();
    return;
  }
  btn.textContent = "Workspace ready";
  btn.classList.remove("btn-dark");
  btn.classList.add("btn-accent");
});

// ============================================================================
// 02 — INTERACTIVE 9:16 DIRECTOR'S REEL
// ============================================================================
const reelBeats = Array.from(document.querySelectorAll("#reel-timeline .reel-beat"));
const reelScenes = Array.from(document.querySelectorAll("#reel-frame .reel-scene"));
const reelBars = Array.from(document.querySelectorAll("#reel-frame .reel-bar"));
const reelPlayBtn = document.getElementById("reel-play-btn");

let activeScene = 0;
let reelTimer = null;

function showReelScene(idx) {
  activeScene = idx % reelScenes.length;
  reelBeats.forEach((b, i) => b.classList.toggle("is-active", i === activeScene));
  reelScenes.forEach((s, i) => s.classList.toggle("is-active", i === activeScene));
  reelBars.forEach((bar, i) => {
    bar.classList.toggle("is-done", i < activeScene);
    bar.classList.toggle("is-active", i === activeScene);
  });
}

function stopReelAutoplay() {
  if (reelTimer !== null) {
    window.clearInterval(reelTimer);
    reelTimer = null;
  }
  if (reelPlayBtn) reelPlayBtn.textContent = "Play reel";
}

function startReelAutoplay() {
  stopReelAutoplay();
  if (reelPlayBtn) reelPlayBtn.textContent = "Pause reel";
  reelTimer = window.setInterval(() => {
    showReelScene((activeScene + 1) % reelScenes.length);
  }, 2600);
}

for (const beat of reelBeats) {
  beat.addEventListener("click", () => {
    stopReelAutoplay();
    showReelScene(Number(beat.dataset.scene || 0));
  });
}

reelPlayBtn?.addEventListener("click", () => {
  if (reelTimer !== null) {
    stopReelAutoplay();
  } else {
    showReelScene((activeScene + 1) % reelScenes.length);
    startReelAutoplay();
  }
});

// Interactive Instagram Reels Like button
const igLikeBtn = document.getElementById("ig-like-btn");
const igLikeCount = document.getElementById("ig-like-count");

igLikeBtn?.addEventListener("click", () => {
  const liked = igLikeBtn.classList.toggle("is-liked");
  if (igLikeCount) {
    igLikeCount.textContent = liked ? "1.9K" : "1.8K";
  }
});

// ============================================================================
// 03 — SOCIAL STUDIO: LIVE FLYER PRESS & CHANNEL ADAPTATION
// ============================================================================
const POSTER_EDITIONS = [
  {
    issue: "01",
    headline: "Less noise. Real buyers.",
    sub: "Find founders globally. Approve every send.",
  },
  {
    issue: "02",
    headline: "One calm growth desk.",
    sub: "Verified contacts, Reels, and booked calls.",
  },
  {
    issue: "03",
    headline: "Nothing ships without you.",
    sub: "Every email and post waits for your click.",
  },
];

const CHANNEL_CONTENT = {
  instagram: {
    lead: "Carousel & visual caption",
    items: [
      { num: "SLIDE 01", text: "1080×1080 cover: Less noise. Real buyers." },
      { num: "SLIDE 02", text: "One desk instead of five disconnected tabs." },
      { num: "CAPTION", text: "Twenty sharp notes beat two thousand cold blasts." },
    ],
  },
  x: {
    lead: "Three-post founder thread",
    items: [
      { num: "1/3", text: "Outbound breaks before line one: stale contacts and duplicate spend." },
      { num: "2/3", text: "Describe your market in plain English. Cache every lookup." },
      { num: "3/3", text: "Approve every message with one click. Nothing sends blind." },
    ],
  },
  linkedin: {
    lead: "Short founder note",
    items: [
      { num: "HOOK", text: "Small teams shouldn't need six tools to book ten calls." },
      { num: "POINT", text: "Keep verified buyers, Reels, and sign-off in one calm workspace." },
      { num: "CLOSE", text: "How does your team approve outbound before it goes out?" },
    ],
  },
};

const posterArtboard = document.getElementById("poster-artboard");
const posterIssue = document.getElementById("poster-issue");
const posterHeadline = document.getElementById("poster-headline");
const posterSub = document.getElementById("poster-sub");
const posterCycleBtn = document.getElementById("poster-cycle-btn");
const swatchBtns = Array.from(document.querySelectorAll(".swatch-btn"));

let posterIdx = 0;

for (const sw of swatchBtns) {
  sw.addEventListener("click", () => {
    const theme = sw.dataset.posterTheme;
    if (!theme || !posterArtboard) return;
    posterArtboard.classList.remove("theme-obsidian", "theme-terracotta", "theme-champagne");
    posterArtboard.classList.add(theme);
    swatchBtns.forEach((b) => b.classList.toggle("is-active", b === sw));
  });
}

posterCycleBtn?.addEventListener("click", () => {
  posterIdx = (posterIdx + 1) % POSTER_EDITIONS.length;
  const ed = POSTER_EDITIONS[posterIdx];
  if (posterIssue) posterIssue.textContent = ed.issue;
  if (posterHeadline) posterHeadline.textContent = ed.headline;
  if (posterSub) posterSub.textContent = ed.sub;
});

const channelLinks = Array.from(document.querySelectorAll(".channel-link"));
const channelStage = document.getElementById("channel-stage");

function selectChannel(key) {
  const data = CHANNEL_CONTENT[key] || CHANNEL_CONTENT.instagram;
  channelLinks.forEach((btn) => {
    const active = btn.dataset.channel === key;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-selected", String(active));
  });

  if (channelStage) {
    channelStage.innerHTML = `
      <p class="channel-lead">${data.lead}</p>
      <div class="channel-items">
        ${data.items
          .map(
            (item) => `
          <div class="channel-item">
            <span class="channel-item-num">${item.num}</span>
            <p>${item.text}</p>
          </div>`
          )
          .join("")}
      </div>
    `;
  }
}

for (const link of channelLinks) {
  link.addEventListener("click", () => {
    if (link.dataset.channel) selectChannel(link.dataset.channel);
  });
}

// Initial render
showReelScene(0);
selectChannel("instagram");
selectSegment("fintech");
