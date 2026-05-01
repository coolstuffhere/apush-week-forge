const periodColors = ["#c84f4a", "#d88334", "#3c8b70", "#4276b6", "#7b609f", "#b55f7b", "#607d3f", "#4c8794", "#8b6f3d"];

const periods = [
  {
    id: 1,
    years: "1491-1607",
    title: "Native Worlds and Contact",
    themes: ["Native diversity", "Environment", "Exchange", "European rivalry", "Labor systems"],
    events: [
      ["1491", "Complex Native societies exist across North America"],
      ["1492", "Columbian Exchange begins"],
      ["1607", "Jamestown creates a lasting English foothold"]
    ],
    terms: ["Pueblo", "Iroquois Confederacy", "Columbian Exchange", "Encomienda", "Spanish mission system", "Cahokia"],
    chain: ["European demand for wealth", "Exploration and conquest", "Disease, exchange, and empire"],
    why: "The exam often uses this period to test Native adaptation, environmental context, and how European colonization changed labor and power.",
    quiz: "Explain one way Native societies adapted to their environments before European contact."
  },
  {
    id: 2,
    years: "1607-1754",
    title: "Colonial Regions",
    themes: ["Regional economies", "Slavery", "Religion", "Self-government", "Imperial competition"],
    events: [
      ["1619", "First enslaved Africans arrive in Virginia"],
      ["1630", "Puritan migration shapes New England"],
      ["1730s", "First Great Awakening spreads revival religion"]
    ],
    terms: ["House of Burgesses", "Mayflower Compact", "Bacon's Rebellion", "Salutary neglect", "Middle Passage", "Great Awakening"],
    chain: ["Land and labor demand", "Indenture and slavery expand", "Regional colonial societies harden"],
    why: "Use this period for comparison: New England, Chesapeake, Middle Colonies, and the South developed different economies and cultures.",
    quiz: "Compare the Chesapeake and New England colonies using one economic and one social difference."
  },
  {
    id: 3,
    years: "1754-1800",
    title: "Revolution and Republic",
    themes: ["Republicanism", "Constitution", "Political parties", "Rights", "Federal power"],
    events: [
      ["1763", "French and Indian War reshapes empire"],
      ["1776", "Declaration of Independence"],
      ["1787", "Constitutional Convention"]
    ],
    terms: ["Stamp Act", "Common Sense", "Articles of Confederation", "Federalist Papers", "Bill of Rights", "Whiskey Rebellion"],
    chain: ["Imperial debt and taxation", "Colonial protest escalates", "Independence and constitutional debate"],
    why: "This period anchors arguments about liberty, republican government, constitutional compromise, and limits of revolutionary change.",
    quiz: "Was the American Revolution more radical or conservative? Defend with two pieces of evidence."
  },
  {
    id: 4,
    years: "1800-1848",
    title: "Democracy, Markets, Reform",
    themes: ["Jacksonian democracy", "Market revolution", "Reform", "Expansion", "Second party system"],
    events: [
      ["1803", "Louisiana Purchase"],
      ["1820", "Missouri Compromise"],
      ["1848", "Seneca Falls Convention"]
    ],
    terms: ["Marbury v. Madison", "Monroe Doctrine", "Indian Removal Act", "Lowell mills", "Second Great Awakening", "Nullification Crisis"],
    chain: ["Market growth and expansion", "Social disruption", "Reform movements and political conflict"],
    why: "Great for continuity/change prompts about democracy expanding for white men while Native people, women, and enslaved people faced limits.",
    quiz: "Explain how the market revolution changed work, family, or reform in the early republic."
  },
  {
    id: 5,
    years: "1844-1877",
    title: "Sectionalism to Reconstruction",
    themes: ["Manifest Destiny", "Slavery", "Civil War", "Emancipation", "Reconstruction"],
    events: [
      ["1848", "Mexican Cession intensifies slavery debate"],
      ["1861", "Civil War begins"],
      ["1865", "13th Amendment abolishes slavery"]
    ],
    terms: ["Compromise of 1850", "Kansas-Nebraska Act", "Dred Scott", "Emancipation Proclamation", "14th Amendment", "Sharecropping"],
    chain: ["Western expansion", "Slavery debate intensifies", "War, emancipation, and contested freedom"],
    why: "This is one of the highest-yield periods for causation, evidence, and debates over federal power and citizenship.",
    quiz: "Identify two causes of the Civil War and explain which was more significant."
  },
  {
    id: 6,
    years: "1865-1898",
    title: "Industrial America",
    themes: ["Industrial capitalism", "Labor", "Immigration", "West", "Gilded Age politics"],
    events: [
      ["1869", "Transcontinental railroad completed"],
      ["1882", "Chinese Exclusion Act"],
      ["1896", "Plessy v. Ferguson"]
    ],
    terms: ["Social Darwinism", "Knights of Labor", "Populist Party", "Dawes Act", "Gospel of Wealth", "Interstate Commerce Act"],
    chain: ["Industrial growth", "Inequality and labor conflict", "Reform pressure builds"],
    why: "Use this period for arguments about capitalism, immigration, western settlement, and the limits of late-1800s reform.",
    quiz: "Explain one response by workers or farmers to industrial capitalism."
  },
  {
    id: 7,
    years: "1890-1945",
    title: "Reform, Empire, Crisis",
    themes: ["Progressivism", "Imperialism", "World War I", "1920s culture", "New Deal", "World War II"],
    events: [
      ["1898", "Spanish-American War"],
      ["1917", "U.S. enters World War I"],
      ["1933", "New Deal begins"]
    ],
    terms: ["Muckrakers", "Roosevelt Corollary", "Sedition Act", "Harlem Renaissance", "FDIC", "Lend-Lease"],
    chain: ["Modern economy and empire", "Reform and backlash", "Depression and expanded federal state"],
    why: "This period is central for federal power, reform traditions, foreign policy shifts, and social change.",
    quiz: "Compare Progressive reform and New Deal reform using one similarity and one difference."
  },
  {
    id: 8,
    years: "1945-1980",
    title: "Cold War and Rights",
    themes: ["Containment", "Civil rights", "Suburbanization", "Vietnam", "Great Society", "Conservatism"],
    events: [
      ["1947", "Truman Doctrine"],
      ["1954", "Brown v. Board of Education"],
      ["1965", "Voting Rights Act"]
    ],
    terms: ["Marshall Plan", "NATO", "GI Bill", "Montgomery Bus Boycott", "Gulf of Tonkin Resolution", "Title IX"],
    chain: ["Cold War consensus", "Domestic prosperity and inequality", "Rights movements and political backlash"],
    why: "Use this period to connect foreign policy, social movements, federal action, and the rise of modern conservatism.",
    quiz: "Explain how the Cold War affected domestic politics or culture in the United States."
  },
  {
    id: 9,
    years: "1980-present",
    title: "Modern America",
    themes: ["Conservatism", "Globalization", "Technology", "Culture wars", "Post-Cold War foreign policy"],
    events: [
      ["1980", "Reagan elected"],
      ["1991", "Cold War ends"],
      ["2001", "September 11 attacks"]
    ],
    terms: ["Supply-side economics", "NAFTA", "War on Terror", "Affordable Care Act", "Internet economy", "Immigration debates"],
    chain: ["Conservative resurgence", "Globalization and technology", "New political and security conflicts"],
    why: "This period helps with synthesis and continuity/change from earlier debates over federal power, rights, markets, and foreign policy.",
    quiz: "Explain one continuity between the Reagan era and earlier debates over the role of government."
  }
];

const plan = [
  ["Periods 1-2", "Native societies, colonization, early British colonies", ["Recall colonial regions", "Build a Native-to-European contact timeline", "Write one comparison SAQ"]],
  ["Period 3", "Revolution, Constitution, early republic", ["Quiz causes of revolution", "Map Articles vs. Constitution", "Draft a thesis on revolutionary change"]],
  ["Period 4", "Democracy, reform, market revolution", ["Review reform movements", "Connect market revolution to family life", "Practice one causation prompt"]],
  ["Period 5", "Slavery, sectionalism, Civil War, Reconstruction", ["Drill Civil War causes", "Build Reconstruction evidence bank", "Write one LEQ outline"]],
  ["Periods 6-7", "Industrialization through the 1920s", ["Compare Populists and Progressives", "Timeline empire and WWI", "Practice one SAQ set"]],
  ["Periods 7-8", "Depression, WWII, Cold War, civil rights", ["Review New Deal agencies", "Connect WWII to Cold War", "Plan a civil rights DBQ"]],
  ["Period 9", "Modern politics, full review, final cram", ["Run mistake notebook", "Complete mixed timeline review", "Write final DBQ/LEQ thesis set"]]
];

const themeColors = {
  Politics: "#20314f",
  Economy: "#d89b34",
  Society: "#c84f4a",
  "Foreign Policy": "#4276b6",
  "Rights/Reform": "#3c8b70"
};

const timelineEvents = [
  { year: "1491", title: "Native societies before contact", period: 1, theme: "Society", text: "Diverse political, economic, and environmental adaptations existed before Europeans arrived." },
  { year: "1607", title: "Jamestown", period: 2, theme: "Economy", text: "Tobacco, land hunger, and labor needs shaped Chesapeake development." },
  { year: "1776", title: "Independence", period: 3, theme: "Politics", text: "Republican ideals challenged monarchy but did not equally transform all groups." },
  { year: "1820", title: "Missouri Compromise", period: 4, theme: "Politics", text: "Expansion repeatedly forced national debate over slavery." },
  { year: "1863", title: "Emancipation Proclamation", period: 5, theme: "Rights/Reform", text: "The Civil War became a war for Union and freedom." },
  { year: "1896", title: "Plessy v. Ferguson", period: 6, theme: "Society", text: "Segregation was constitutionalized as Reconstruction's promises were narrowed." },
  { year: "1933", title: "New Deal", period: 7, theme: "Economy", text: "The federal government expanded its role in economic security." },
  { year: "1954", title: "Brown v. Board", period: 8, theme: "Rights/Reform", text: "Civil rights litigation challenged segregation and sparked broader activism." },
  { year: "2001", title: "War on Terror", period: 9, theme: "Foreign Policy", text: "National security policy shifted after September 11." }
];

const prompts = [
  { type: "SAQ", title: "Colonial comparison", text: "Briefly compare one economic difference between the Chesapeake and New England colonies.", skill: "Comparison" },
  { type: "LEQ", title: "Revolutionary change", text: "Evaluate the extent to which the American Revolution changed society from 1776 to 1800.", skill: "Continuity/change" },
  { type: "SAQ", title: "Market revolution", text: "Explain one way the market revolution affected reform movements before 1848.", skill: "Causation" },
  { type: "DBQ", title: "Reconstruction", text: "Evaluate the extent to which Reconstruction transformed citizenship and political power.", skill: "Evidence sourcing" },
  { type: "LEQ", title: "Federal power", text: "Compare the goals and effects of Progressive reform and New Deal reform.", skill: "Comparison" },
  { type: "DBQ", title: "Civil rights", text: "Evaluate the factors that contributed to civil rights gains from 1945 to 1968.", skill: "Causation" }
];

const cramModes = {
  30: [
    "8 min: Review the top weak items in your mistake notebook.",
    "7 min: Drill one high-yield timeline chain from Periods 5-8.",
    "8 min: Write one thesis and two evidence pairs.",
    "7 min: Redo missed cards and mark confidence honestly."
  ],
  60: [
    "12 min: Memory Gym mixed recall across old and new periods.",
    "12 min: Scan today period page and explain each cause-effect chain aloud.",
    "14 min: Complete one SAQ or LEQ outline in the prompt center.",
    "10 min: Timeline connection drill across two periods.",
    "12 min: Mistake notebook cleanup and final evidence bank."
  ],
  120: [
    "20 min: Active recall sweep of all weak cards.",
    "25 min: Two period pages with timelines and must-know evidence.",
    "20 min: Period comparison tool plus one continuity/change thesis.",
    "30 min: DBQ or LEQ planning session with rubric checks.",
    "15 min: Theme tracker review across politics, rights, economy, and foreign policy.",
    "10 min: Final retest of missed items."
  ]
};

const playbookItems = [
  ["Federal Power", "The biggest APUSH through-line is when government power expands, who benefits, and who resists."],
  ["Freedom Limits", "For nearly every period, ask who gained liberty and who was excluded from it."],
  ["Reform Cycles", "Reform often follows disruption: markets, war, depression, migration, or rights activism."],
  ["Evidence Rule", "Use specific nouns: acts, court cases, movements, people, wars, and amendments beat vague summaries."],
  ["Essay Move", "A strong thesis says extent, category, and reason. Avoid just restating the prompt."],
  ["DBQ Move", "Group documents by argument, not by document number. Source the document when purpose or audience matters."],
  ["Comparison Move", "Name one similarity, one difference, and why the difference mattered historically."],
  ["Causation Move", "Separate background conditions from the trigger event and the long-term consequence."]
];

const themeTracker = {
  Democracy: [2, 3, 4, 5, 7, 8, 9],
  Race: [1, 2, 5, 6, 7, 8, 9],
  Capitalism: [2, 4, 6, 7, 9],
  Reform: [3, 4, 5, 6, 7, 8],
  Migration: [1, 2, 4, 6, 8, 9],
  "Foreign policy": [1, 3, 7, 8, 9]
};

const aiModes = [
  "Quick explain",
  "Quiz me",
  "Grade writing",
  "Evidence help",
  "Cause-effect"
];

const aiSkills = [
  "Causation",
  "Comparison",
  "Continuity/change",
  "Contextualization",
  "Evidence",
  "DBQ sourcing",
  "Thesis writing"
];

const recallCards = periods.flatMap((period) => [
  {
    id: `p${period.id}-quiz`,
    period: `Period ${period.id}`,
    question: period.quiz,
    answer: `${period.why} Useful evidence: ${period.terms.slice(0, 3).join(", ")}.`
  },
  {
    id: `p${period.id}-chain`,
    period: `Period ${period.id}`,
    question: `Explain this cause-effect chain: ${period.chain.join(" -> ")}.`,
    answer: `A strong answer names the starting pressure, explains the middle change, and ends with the larger historical consequence. For ${period.title}, the chain is: ${period.chain.join(" -> ")}.`
  }
]);

function createDefaultState() {
  return {
    reviews: 0,
    mastered: [],
    weak: [],
    tasks: {},
    activePeriod: 1,
    activeTheme: "All",
    cardIndex: 0,
    cramMode: 30,
    compareA: 3,
    compareB: 7,
    aiMode: "Quick explain",
    theme: window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"
  };
}

let state = loadState();
applyTheme(state.theme);

function loadState() {
  const saved = localStorage.getItem("apush-week-forge");
  return saved ? { ...createDefaultState(), ...JSON.parse(saved) } : createDefaultState();
}

function saveState() {
  localStorage.setItem("apush-week-forge", JSON.stringify(state));
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme === "dark" ? "dark" : "light";
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#101821" : "#20314f");
}

function todayIndex() {
  return Math.min(6, Math.floor(state.reviews / 3));
}

function renderDashboard() {
  const day = todayIndex();
  document.getElementById("todayLabel").textContent = `Day ${day + 1}`;
  document.getElementById("todayTopic").textContent = plan[day][0];
  document.getElementById("todaySkill").textContent = plan[day][1];
  document.getElementById("reviewCount").textContent = state.reviews;
  document.getElementById("weakCount").textContent = state.weak.length;
  document.getElementById("masteredCount").textContent = state.mastered.length;

  const rings = document.getElementById("periodRings");
  rings.innerHTML = periods.map((period, index) => {
    const total = recallCards.filter((card) => card.period === `Period ${period.id}`).length;
    const done = recallCards.filter((card) => card.period === `Period ${period.id}` && state.mastered.includes(card.id)).length;
    const pct = Math.round((done / total) * 100);
    const color = periodColors[index];
    return `
      <div class="ring">
        <div class="ring-graphic" style="background: conic-gradient(${color} ${pct}%, #e7ebf0 0);">
          <span>${pct}%</span>
        </div>
        <small>P${period.id}</small>
      </div>
    `;
  }).join("");
}

function renderPlan() {
  const grid = document.getElementById("dayGrid");
  const today = todayIndex();
  grid.innerHTML = plan.map((day, index) => {
    const tasks = day[2].map((task, taskIndex) => {
      const id = `d${index}-t${taskIndex}`;
      const checked = state.tasks[id] ? "checked" : "";
      return `<label><input type="checkbox" data-task="${id}" ${checked} /> ${task}</label>`;
    }).join("");
    return `
      <article class="day-card ${index === today ? "is-today" : ""}">
        <span>Day ${index + 1}</span>
        <strong>${day[0]}</strong>
        <p>${day[1]}</p>
        <div class="task-list">${tasks}</div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-task]").forEach((box) => {
    box.addEventListener("change", (event) => {
      state.tasks[event.target.dataset.task] = event.target.checked;
      saveState();
    });
  });
}

function renderPeriods() {
  const tabs = document.getElementById("periodTabs");
  tabs.innerHTML = periods.map((period) => `
    <button class="period-tab ${period.id === state.activePeriod ? "active" : ""}" type="button" data-period="${period.id}">
      Period ${period.id}<br><small>${period.years}</small>
    </button>
  `).join("");

  tabs.querySelectorAll("[data-period]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activePeriod = Number(button.dataset.period);
      saveState();
      renderPeriods();
    });
  });

  const period = periods.find((item) => item.id === state.activePeriod);
  const color = periodColors[period.id - 1];
  document.getElementById("periodDetail").innerHTML = `
    <p class="eyebrow">Period ${period.id} | ${period.years}</p>
    <h2>${period.title}</h2>
    <p>${period.why}</p>

    <h3>Essential themes</h3>
    <div class="theme-grid">${period.themes.map((theme) => `<span class="theme-chip">${theme}</span>`).join("")}</div>

    <h3>Timeline anchors</h3>
    <div class="mini-timeline">
      ${period.events.map((event) => `
        <div class="mini-event" style="background:${color}">
          <strong>${event[0]}</strong>
          <span>${event[1]}</span>
        </div>
      `).join("")}
    </div>

    <h3>Must-know evidence</h3>
    <div class="term-grid">${period.terms.map((term) => `<span class="term-pill">${term}</span>`).join("")}</div>

    <h3>Cause-effect chain</h3>
    <div class="chain-grid">${period.chain.map((node) => `<div class="chain-node">${node}</div>`).join("")}</div>

    <div class="quiz-box">
      <strong>Mini quiz:</strong>
      <p>${period.quiz}</p>
    </div>
  `;
}

function renderTimeline() {
  const filters = ["All", ...Object.keys(themeColors)];
  document.getElementById("timelineFilters").innerHTML = filters.map((theme) => `
    <button type="button" class="filter-chip ${theme === state.activeTheme ? "active" : ""}" data-theme="${theme}">${theme}</button>
  `).join("");

  document.querySelectorAll("[data-theme]").forEach((button) => {
    button.addEventListener("click", () => {
      state.activeTheme = button.dataset.theme;
      saveState();
      renderTimeline();
    });
  });

  const events = state.activeTheme === "All"
    ? timelineEvents
    : timelineEvents.filter((event) => event.theme === state.activeTheme);

  document.getElementById("timelineTrack").innerHTML = events.map((event) => `
    <article class="timeline-event" style="border-top-color:${themeColors[event.theme]}">
      <strong>${event.year}: ${event.title}</strong>
      <p>${event.text}</p>
      <span class="tag" style="background:${themeColors[event.theme]}">${event.theme}</span>
      <span class="tag" style="background:${periodColors[event.period - 1]}">Period ${event.period}</span>
    </article>
  `).join("");

  const first = events[0] || timelineEvents[0];
  const last = events[events.length - 1] || timelineEvents[timelineEvents.length - 1];
  document.getElementById("connectionPrompt").innerHTML = `
    <strong>Connection drill:</strong>
    Explain how <b>${first.title}</b> connects to <b>${last.title}</b> through causation, continuity/change, or comparison.
  `;
}

function renderPrompts() {
  document.getElementById("promptList").innerHTML = prompts.map((prompt) => `
    <article class="prompt-card">
      <span class="tag" style="background:${prompt.type === "DBQ" ? themeColors["Rights/Reform"] : prompt.type === "LEQ" ? themeColors.Politics : themeColors.Economy}">${prompt.type}</span>
      <span class="tag" style="background:${themeColors["Foreign Policy"]}">${prompt.skill}</span>
      <h3>${prompt.title}</h3>
      <p>${prompt.text}</p>
      <small>Plan: context -> thesis -> evidence -> reasoning -> rubric check.</small>
    </article>
  `).join("");
}

function renderCramMode() {
  const options = document.getElementById("cramOptions");
  options.innerHTML = Object.keys(cramModes).map((mode) => `
    <button type="button" class="${Number(mode) === state.cramMode ? "active" : ""}" data-cram="${mode}">
      ${mode} min
    </button>
  `).join("");

  options.querySelectorAll("[data-cram]").forEach((button) => {
    button.addEventListener("click", () => {
      state.cramMode = Number(button.dataset.cram);
      saveState();
      renderCramMode();
    });
  });

  document.getElementById("cramList").innerHTML = cramModes[state.cramMode]
    .map((item) => `<li>${item}</li>`)
    .join("");
}

function renderComparison() {
  const selectA = document.getElementById("compareA");
  const selectB = document.getElementById("compareB");
  const options = periods.map((period) => `<option value="${period.id}">Period ${period.id}: ${period.years}</option>`).join("");
  selectA.innerHTML = options;
  selectB.innerHTML = options;
  selectA.value = state.compareA;
  selectB.value = state.compareB;

  [selectA, selectB].forEach((select) => {
    select.onchange = () => {
      state.compareA = Number(selectA.value);
      state.compareB = Number(selectB.value);
      saveState();
      renderComparisonOutput();
    };
  });

  renderComparisonOutput();
}

function renderComparisonOutput() {
  const first = periods.find((period) => period.id === state.compareA);
  const second = periods.find((period) => period.id === state.compareB);
  const sharedTheme = first.themes.find((theme) => second.themes.includes(theme)) || "power and change";

  document.getElementById("comparisonOutput").innerHTML = `
    <div><strong>Shared angle:</strong> Both can support an argument about ${sharedTheme.toLowerCase()}.</div>
    <div><strong>${first.title} evidence:</strong> ${first.terms.slice(0, 3).join(", ")}.</div>
    <div><strong>${second.title} evidence:</strong> ${second.terms.slice(0, 3).join(", ")}.</div>
    <div><strong>Writing move:</strong> Explain what stayed similar, then prove why the later period changed the stakes.</div>
  `;
}

function renderThemeTracker() {
  document.getElementById("themeMatrix").innerHTML = Object.entries(themeTracker).map(([theme, activePeriods]) => `
    <div class="theme-row">
      <strong>${theme}</strong>
      ${periods.map((period) => `
        <span class="theme-cell ${activePeriods.includes(period.id) ? "hot" : ""}" title="${theme}, Period ${period.id}"></span>
      `).join("")}
    </div>
  `).join("");
}

function renderScoreFocus() {
  const mcq = Number(document.getElementById("mcqScore").value);
  const writing = Number(document.getElementById("writingScore").value);
  const recall = Number(document.getElementById("recallScore").value);
  const weighted = Math.round(mcq * 0.4 + writing * 0.4 + recall * 0.2);
  const score = weighted >= 82 ? "5 range" : weighted >= 68 ? "4 range" : weighted >= 52 ? "3 range" : "needs rescue mode";
  const advice = weighted >= 68
    ? "Protect the score by practicing timed writing and avoiding vague evidence."
    : "Best next step: use Memory Gym, then write one thesis plus two evidence pairs.";

  document.getElementById("scoreOutput").innerHTML = `
    <strong>${score}</strong>
    <span>Estimated readiness: ${weighted}%</span>
    <p>${advice}</p>
  `;
}

function renderPlaybook() {
  document.getElementById("playbookGrid").innerHTML = playbookItems.map((item) => `
    <article class="playbook-card">
      <span>${item[0]}</span>
      <p>${item[1]}</p>
    </article>
  `).join("");
}

function renderStudyTools() {
  renderCramMode();
  renderComparison();
  renderThemeTracker();
  renderScoreFocus();
  renderPlaybook();
}

function renderAiCoach() {
  document.getElementById("aiModeRow").innerHTML = aiModes.map((mode) => `
    <button type="button" class="${mode === state.aiMode ? "active" : ""}" data-ai-mode="${mode}">${mode}</button>
  `).join("");

  document.querySelectorAll("[data-ai-mode]").forEach((button) => {
    button.addEventListener("click", () => {
      state.aiMode = button.dataset.aiMode;
      saveState();
      renderAiCoach();
    });
  });

  const periodSelect = document.getElementById("aiPeriod");
  periodSelect.innerHTML = [
    `<option value="Mixed review">Mixed review</option>`,
    ...periods.map((period) => `<option value="Period ${period.id}: ${period.title}">Period ${period.id}: ${period.title}</option>`)
  ].join("");

  const skillSelect = document.getElementById("aiSkill");
  skillSelect.innerHTML = aiSkills.map((skill) => `<option value="${skill}">${skill}</option>`).join("");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function formatAiAnswer(text) {
  const safe = escapeHtml(text || "No response returned.");
  return safe
    .split(/\n{2,}/)
    .map((block) => `<p>${block.replaceAll("\n", "<br>")}</p>`)
    .join("");
}

function setAiStatus(message, isError = false) {
  const status = document.getElementById("aiStatus");
  status.textContent = message;
  status.style.color = isError ? "var(--red)" : "var(--muted)";
}

async function askAiCoach() {
  const questionBox = document.getElementById("aiQuestion");
  const responseBox = document.getElementById("aiResponse");
  const question = questionBox.value.trim();

  if (!question) {
    setAiStatus("Add a question, thesis, answer, or prompt first.", true);
    questionBox.focus();
    return;
  }

  const payload = {
    mode: state.aiMode,
    period: document.getElementById("aiPeriod").value,
    skill: document.getElementById("aiSkill").value,
    question,
    weakItems: state.weak.slice(0, 5).map((id) => {
      const card = recallCards.find((item) => item.id === id);
      return card ? `${card.period}: ${card.question}` : id;
    })
  };

  setAiStatus("Coach is thinking. Keep it targeted so tokens stay low.");
  responseBox.innerHTML = `<p>Working...</p>`;

  try {
    const result = await fetch("/api/tutor", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Study-Client": getStudyClientId()
      },
      body: JSON.stringify(payload)
    });

    const data = await result.json().catch(() => ({}));
    if (!result.ok) {
      throw new Error(data.error || "AI coach is not available yet.");
    }

    responseBox.innerHTML = formatAiAnswer(data.answer);
    setAiStatus(data.remaining ? `Answer ready. Estimated requests left this hour: ${data.remaining}.` : "Answer ready.");
  } catch (error) {
    responseBox.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
    setAiStatus("AI needs the secure backend deployed with a fresh server-side key.", true);
  }
}

function getStudyClientId() {
  const key = "apush-week-forge-client";
  let value = localStorage.getItem(key);
  if (!value) {
    value = globalThis.crypto && globalThis.crypto.randomUUID ? globalThis.crypto.randomUUID() : `${Date.now()}-${Math.random()}`;
    localStorage.setItem(key, value);
  }
  return value;
}

function renderMemory() {
  const card = recallCards[state.cardIndex % recallCards.length];
  document.getElementById("cardPeriod").textContent = card.period;
  document.getElementById("cardType").textContent = state.weak.includes(card.id) ? "Spaced review" : "Active recall";
  document.getElementById("cardQuestion").textContent = card.question;
  document.getElementById("answerPanel").hidden = true;
  document.getElementById("answerPanel").textContent = card.answer;
  document.getElementById("recallAnswer").value = "";
  renderMistakes();
}

function renderMistakes() {
  const list = document.getElementById("mistakeList");
  if (!state.weak.length) {
    list.innerHTML = `<div class="mistake-item"><strong>Nothing here yet.</strong><span>Mark a card lost or kind of to build a custom review list.</span></div>`;
    return;
  }

  list.innerHTML = state.weak.map((id) => {
    const card = recallCards.find((item) => item.id === id);
    return `<div class="mistake-item"><strong>${card.period}</strong><span>${card.question}</span></div>`;
  }).join("");
}

function rateCurrentCard(rating) {
  const card = recallCards[state.cardIndex % recallCards.length];
  state.reviews += 1;
  state.weak = state.weak.filter((id) => id !== card.id);
  state.mastered = state.mastered.filter((id) => id !== card.id);

  if (rating === "know-it") {
    state.mastered.push(card.id);
  } else {
    state.weak.push(card.id);
  }

  const weakCardIndex = recallCards.findIndex((item) => state.weak.includes(item.id));
  state.cardIndex = weakCardIndex >= 0 && state.reviews % 3 === 0
    ? weakCardIndex
    : (state.cardIndex + 1) % recallCards.length;

  saveState();
  renderAll();
}

function bindActions() {
  document.body.classList.add("is-booting");
  window.setTimeout(() => {
    const opener = document.getElementById("openingAnimation");
    if (opener) opener.classList.add("is-hidden");
    document.body.classList.remove("is-booting");
  }, localStorage.getItem("apush-week-forge-opened") ? 450 : 1450);
  localStorage.setItem("apush-week-forge-opened", "true");

  document.getElementById("revealAnswer").addEventListener("click", () => {
    document.getElementById("answerPanel").hidden = false;
  });

  document.getElementById("nextCard").addEventListener("click", () => {
    state.cardIndex = (state.cardIndex + 1) % recallCards.length;
    saveState();
    renderMemory();
  });

  document.querySelectorAll("[data-rating]").forEach((button) => {
    button.addEventListener("click", () => rateCurrentCard(button.dataset.rating));
  });

  document.getElementById("resetProgress").addEventListener("click", () => {
    state = createDefaultState();
    applyTheme(state.theme);
    saveState();
    renderAll();
  });

  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    applyTheme(state.theme);
    document.getElementById("themeToggle").textContent = state.theme === "dark" ? "Light" : "Dark";
    saveState();
  });

  ["mcqScore", "writingScore", "recallScore"].forEach((id) => {
    document.getElementById(id).addEventListener("input", renderScoreFocus);
  });

  document.getElementById("askAi").addEventListener("click", askAiCoach);
  document.getElementById("aiUseCurrentCard").addEventListener("click", () => {
    const card = recallCards[state.cardIndex % recallCards.length];
    const cardPeriodNumber = Number(card.period.replace("Period ", ""));
    const cardPeriod = periods.find((period) => period.id === cardPeriodNumber);
    document.getElementById("aiQuestion").value = `Help me answer this APUSH recall card without writing a full essay: ${card.question}`;
    document.getElementById("aiPeriod").value = cardPeriod ? `${card.period}: ${cardPeriod.title}` : "Mixed review";
    setAiStatus("Current recall card copied into the AI coach.");
  });

  document.querySelectorAll("[data-ai-preset]").forEach((button) => {
    button.addEventListener("click", () => {
      const box = document.getElementById("aiQuestion");
      box.value = button.dataset.aiPreset;
      box.focus();
    });
  });

  const revealTargets = document.querySelectorAll(".section-band, .quickstart");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("is-visible");
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((section) => {
    section.classList.add("revealable");
    observer.observe(section);
  });
}

function renderAll() {
  document.getElementById("themeToggle").textContent = state.theme === "dark" ? "Light" : "Dark";
  renderDashboard();
  renderPlan();
  renderPeriods();
  renderTimeline();
  renderPrompts();
  renderAiCoach();
  renderStudyTools();
  renderMemory();
}

bindActions();
renderAll();
