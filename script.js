/* =========================================================
   SMART ELECTIVE RECOMMENDATION SYSTEM
   All logic runs locally in the browser. No backend, no
   external API calls, no randomness — every score is a
   deterministic function of the student profile.
   ========================================================= */

/* ---------- REFERENCE LISTS ---------- */
const INTERESTS = [
  "Artificial Intelligence", "Machine Learning", "Data Science", "Programming",
  "Web Development", "Cyber Security", "Cloud Computing", "IoT", "Robotics"
];

const SKILLS = [
  "Python", "Java", "C/C++", "SQL", "Statistics",
  "HTML/CSS/JavaScript", "Networking", "Problem Solving"
];

const CAREERS = [
  "AI Engineer", "Data Scientist", "Software Developer", "Cybersecurity Engineer",
  "Cloud Engineer", "Data Analyst", "Full Stack Developer", "IoT Engineer", "ML Engineer"
];

/* ---------- ELECTIVE CATALOG ----------
   Each course lists:
   - interests / skills it draws on (used for match %)
   - careers.primary  -> careers this course strongly serves (100% career match)
   - careers.secondary-> careers this course partly serves (60% career match)
   - academicRequirement -> minimum recommended prior academic % for a comfortable fit
   - difficulty -> shown as a label, and informs the requirement above
*/
const COURSES = [
  {
    id: "ml", name: "Machine Learning",
    description: "Core algorithms for building predictive models from data — regression, classification, and clustering.",
    interests: ["Artificial Intelligence", "Machine Learning", "Data Science"],
    skills: ["Python", "Statistics", "Problem Solving"],
    careers: { primary: ["ML Engineer", "AI Engineer"], secondary: ["Data Scientist"] },
    difficulty: "Advanced", academicRequirement: 75,
    careerBenefit: "Builds the predictive-modeling foundation most AI and ML roles are built on."
  },
  {
    id: "dl", name: "Deep Learning",
    description: "Neural network architectures — CNNs, RNNs, and transformers — for complex pattern recognition.",
    interests: ["Artificial Intelligence", "Machine Learning"],
    skills: ["Python", "Statistics", "Problem Solving"],
    careers: { primary: ["AI Engineer", "ML Engineer"], secondary: ["Data Scientist"] },
    difficulty: "Advanced", academicRequirement: 80,
    careerBenefit: "Prepares you for advanced model-building roles in modern AI systems."
  },
  {
    id: "ds", name: "Data Science",
    description: "End-to-end data analysis: cleaning, exploration, statistical inference, and storytelling with data.",
    interests: ["Data Science", "Artificial Intelligence", "Machine Learning"],
    skills: ["Python", "SQL", "Statistics"],
    careers: { primary: ["Data Scientist", "Data Analyst"], secondary: ["ML Engineer"] },
    difficulty: "Intermediate", academicRequirement: 65,
    careerBenefit: "Directly maps to the day-to-day toolkit of data scientists and analysts."
  },
  {
    id: "nlp", name: "Natural Language Processing",
    description: "Teaching machines to understand and generate human language — from tokenization to modern LLMs.",
    interests: ["Artificial Intelligence", "Machine Learning", "Programming"],
    skills: ["Python", "Statistics", "Problem Solving"],
    careers: { primary: ["AI Engineer", "ML Engineer"], secondary: ["Data Scientist"] },
    difficulty: "Advanced", academicRequirement: 78,
    careerBenefit: "A specialization in high demand for conversational AI and language-tech roles."
  },
  {
    id: "cv", name: "Computer Vision",
    description: "Image processing and visual recognition systems, from filters to object detection pipelines.",
    interests: ["Artificial Intelligence", "Machine Learning", "Robotics"],
    skills: ["Python", "Statistics", "Problem Solving"],
    careers: { primary: ["AI Engineer", "ML Engineer"], secondary: ["IoT Engineer"] },
    difficulty: "Advanced", academicRequirement: 78,
    careerBenefit: "Opens doors into robotics, autonomous systems, and visual AI products."
  },
  {
    id: "cloud", name: "Cloud Computing",
    description: "Designing and deploying scalable systems on cloud platforms — compute, storage, and networking.",
    interests: ["Cloud Computing", "Programming"],
    skills: ["Networking", "Problem Solving", "SQL"],
    careers: { primary: ["Cloud Engineer"], secondary: ["Full Stack Developer", "Software Developer"] },
    difficulty: "Intermediate", academicRequirement: 60,
    careerBenefit: "Essential for infrastructure-focused roles and scalable application delivery."
  },
  {
    id: "cyber", name: "Cyber Security",
    description: "Defensive and offensive security fundamentals — threat modeling, cryptography, and network defense.",
    interests: ["Cyber Security", "Programming"],
    skills: ["Networking", "Problem Solving", "C/C++"],
    careers: { primary: ["Cybersecurity Engineer"], secondary: ["Cloud Engineer"] },
    difficulty: "Intermediate", academicRequirement: 62,
    careerBenefit: "A direct path into security operations, penetration testing, and defense roles."
  },
  {
    id: "iot", name: "Internet of Things",
    description: "Connecting sensors, embedded devices, and networks to build smart, data-driven physical systems.",
    interests: ["IoT", "Robotics", "Programming"],
    skills: ["C/C++", "Networking", "Problem Solving"],
    careers: { primary: ["IoT Engineer"], secondary: ["Cloud Engineer"] },
    difficulty: "Intermediate", academicRequirement: 60,
    careerBenefit: "Builds the embedded and connectivity skills IoT engineering roles require."
  },
  {
    id: "bda", name: "Big Data Analytics",
    description: "Processing and analyzing datasets at scale using distributed data tools and statistical methods.",
    interests: ["Data Science", "Cloud Computing"],
    skills: ["SQL", "Statistics", "Python"],
    careers: { primary: ["Data Analyst", "Data Scientist"], secondary: ["Cloud Engineer"] },
    difficulty: "Intermediate", academicRequirement: 65,
    careerBenefit: "Prepares you to work with the large-scale datasets analyst roles depend on."
  },
  {
    id: "webdev", name: "Web Development",
    description: "Building responsive websites and web applications with modern front-end and back-end practices.",
    interests: ["Web Development", "Programming"],
    skills: ["HTML/CSS/JavaScript", "Problem Solving"],
    careers: { primary: ["Full Stack Developer", "Software Developer"], secondary: ["Cloud Engineer"] },
    difficulty: "Beginner", academicRequirement: 50,
    careerBenefit: "The most direct route into full-stack and front-end development roles."
  },
  {
    id: "mobile", name: "Mobile Application Development",
    description: "Designing and building native and cross-platform mobile apps for Android and iOS.",
    interests: ["Web Development", "Programming"],
    skills: ["Java", "HTML/CSS/JavaScript", "Problem Solving"],
    careers: { primary: ["Software Developer", "Full Stack Developer"], secondary: [] },
    difficulty: "Intermediate", academicRequirement: 55,
    careerBenefit: "Adds a mobile specialization that complements general software development."
  },
  {
    id: "blockchain", name: "Blockchain Technology",
    description: "Distributed ledgers, smart contracts, and consensus mechanisms behind decentralized systems.",
    interests: ["Programming", "Cyber Security"],
    skills: ["Java", "C/C++", "Problem Solving"],
    careers: { primary: ["Software Developer"], secondary: ["Cybersecurity Engineer", "Full Stack Developer"] },
    difficulty: "Advanced", academicRequirement: 70,
    careerBenefit: "A differentiating skill for developers moving into decentralized systems."
  },
  {
    id: "genai", name: "Generative AI",
    description: "Building and applying generative models — text, image, and code generation systems.",
    interests: ["Artificial Intelligence", "Machine Learning", "Data Science"],
    skills: ["Python", "Statistics", "Problem Solving"],
    careers: { primary: ["AI Engineer", "ML Engineer"], secondary: ["Data Scientist"] },
    difficulty: "Advanced", academicRequirement: 80,
    careerBenefit: "One of the fastest-growing specializations across AI-driven industries."
  },
  {
    id: "robotics", name: "Robotics",
    description: "Combining mechanical systems, embedded control, and perception to build autonomous machines.",
    interests: ["Robotics", "IoT", "Artificial Intelligence"],
    skills: ["C/C++", "Problem Solving", "Networking"],
    careers: { primary: ["IoT Engineer"], secondary: ["AI Engineer", "ML Engineer"] },
    difficulty: "Advanced", academicRequirement: 72,
    careerBenefit: "Bridges hardware and AI skills for careers in autonomous systems."
  },
  {
    id: "bi", name: "Business Intelligence",
    description: "Turning organizational data into dashboards and insights that support business decisions.",
    interests: ["Data Science", "Cloud Computing"],
    skills: ["SQL", "Statistics", "Problem Solving"],
    careers: { primary: ["Data Analyst"], secondary: ["Data Scientist", "Cloud Engineer"] },
    difficulty: "Beginner", academicRequirement: 55,
    careerBenefit: "A practical, business-facing entry point into the data analyst career track."
  }
];

/* ---------- APP STATE ---------- */
let currentStudent = null;   // profile used for the main recommendation run
let currentScored = null;    // scored + sorted course list for currentStudent

/* ---------- UTILITIES ---------- */
function clamp(value, min, max){
  return Math.max(min, Math.min(max, value));
}

function difficultyTagClass(difficulty){
  return "tag-difficulty-" + difficulty.toLowerCase();
}

/* ---------- SCORING ENGINE ----------
   Deterministic scoring — no randomness anywhere.
*/
function careerMatchScore(course, careerGoal){
  if (!careerGoal) return 0;
  if (course.careers.primary.includes(careerGoal)) return 100;
  if (course.careers.secondary.includes(careerGoal)) return 60;
  return 25;
}

function overlapPercent(courseList, studentList){
  if (!courseList.length) return 0;
  const matched = courseList.filter(item => studentList.includes(item));
  return clamp((matched.length / courseList.length) * 100, 0, 100);
}

function academicMatchScore(course, academicScore){
  const diff = academicScore - course.academicRequirement;
  // Meeting the requirement exactly lands at 80; each point above or
  // below shifts the score, clamped to a 0-100 range.
  return clamp(80 + diff * 1.2, 0, 100);
}

function scoreCourse(course, student, careerGoalOverride){
  const careerGoal = careerGoalOverride || student.career;
  const careerMatch = careerMatchScore(course, careerGoal);
  const interestMatch = overlapPercent(course.interests, student.interests);
  const skillMatch = overlapPercent(course.skills, student.skills);
  const academicMatch = academicMatchScore(course, student.academic);

  const final = (careerMatch * 0.35) + (interestMatch * 0.25) +
                (skillMatch * 0.20) + (academicMatch * 0.20);

  return {
    course,
    careerMatch: Math.round(careerMatch),
    interestMatch: Math.round(interestMatch),
    skillMatch: Math.round(skillMatch),
    academicMatch: Math.round(academicMatch),
    final: Math.round(final),
    matchedInterests: course.interests.filter(i => student.interests.includes(i)),
    matchedSkills: course.skills.filter(s => student.skills.includes(s))
  };
}

function scoreAllCourses(student, careerGoalOverride){
  return COURSES
    .map(course => scoreCourse(course, student, careerGoalOverride))
    .sort((a, b) => b.final - a.final);
}

/* ---------- EXPLANATION GENERATOR ---------- */
function buildExplanation(result, student, careerGoal){
  const { course, matchedInterests, matchedSkills } = result;
  const parts = [];

  if (matchedInterests.length){
    parts.push(`your interest in ${matchedInterests.join(" and ")} matches this course`);
  }
  if (matchedSkills.length){
    parts.push(`your ${matchedSkills.join(" and ")} skills support the prerequisites`);
  }

  const isPrimaryCareer = course.careers.primary.includes(careerGoal);
  const isSecondaryCareer = course.careers.secondary.includes(careerGoal);
  if (isPrimaryCareer){
    parts.push(`it strongly aligns with your goal of becoming a ${careerGoal}`);
  } else if (isSecondaryCareer){
    parts.push(`it partially supports your goal of becoming a ${careerGoal}`);
  }

  if (!parts.length){
    return `${course.name} rounds out your profile with a solid academic fit, even though it shares fewer direct overlaps with your selected interests and skills.`;
  }

  const joined = parts.length === 1
    ? parts[0]
    : parts.slice(0, -1).join(", ") + ", and " + parts[parts.length - 1];

  return `${course.name} is highly suitable for you because ${joined}.`;
}

/* ---------- DOM READY ---------- */
document.addEventListener("DOMContentLoaded", () => {
  buildChipGroup(document.getElementById("interestChips"), INTERESTS, "interest");
  buildChipGroup(document.getElementById("skillChips"), SKILLS, "skill");
  buildCareerOptions(document.getElementById("careerGoal"));
  buildCareerOptions(document.getElementById("whatifGoal"));
  renderElectiveCatalog(null);

  document.getElementById("profileForm").addEventListener("submit", handleFormSubmit);
  document.getElementById("whatifBtn").addEventListener("click", handleWhatIf);
});

/* ---------- FORM BUILDING HELPERS ---------- */
function buildChipGroup(container, items, prefix){
  container.innerHTML = "";
  items.forEach((item, index) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "chip";
    chip.textContent = item;
    chip.dataset.value = item;
    chip.id = `${prefix}-${index}`;
    chip.setAttribute("aria-pressed", "false");
    chip.addEventListener("click", () => {
      const nowSelected = !chip.classList.contains("selected");
      chip.classList.toggle("selected", nowSelected);
      chip.setAttribute("aria-pressed", String(nowSelected));
    });
    container.appendChild(chip);
  });
}

function buildCareerOptions(selectEl){
  CAREERS.forEach(career => {
    const opt = document.createElement("option");
    opt.value = career;
    opt.textContent = career;
    selectEl.appendChild(opt);
  });
}

function getSelectedChipValues(container){
  return Array.from(container.querySelectorAll(".chip.selected")).map(chip => chip.dataset.value);
}

/* ---------- VALIDATION ---------- */
function setError(fieldId, inputEl, message){
  const errorEl = document.getElementById(fieldId);
  errorEl.textContent = message || "";
  if (inputEl) inputEl.classList.toggle("invalid", Boolean(message));
}

function validateProfile(student, nameInput, careerSelect, academicInput){
  let valid = true;

  if (!student.name){
    setError("err-name", nameInput, "Please enter the student's name.");
    valid = false;
  } else {
    setError("err-name", nameInput, "");
  }

  if (student.interests.length === 0){
    setError("err-interests", null, "Please select at least one interest.");
    valid = false;
  } else {
    setError("err-interests", null, "");
  }

  if (student.skills.length === 0){
    setError("err-skills", null, "Please select at least one skill.");
    valid = false;
  } else {
    setError("err-skills", null, "");
  }

  if (!student.career){
    setError("err-career", careerSelect, "Please select a career goal.");
    valid = false;
  } else {
    setError("err-career", careerSelect, "");
  }

  if (Number.isNaN(student.academic) || student.academic < 0 || student.academic > 100){
    setError("err-academic", academicInput, "Enter a value between 0 and 100.");
    valid = false;
  } else {
    setError("err-academic", academicInput, "");
  }

  return valid;
}

/* ---------- MAIN FORM SUBMIT ---------- */
function handleFormSubmit(event){
  event.preventDefault();

  const nameInput = document.getElementById("studentName");
  const careerSelect = document.getElementById("careerGoal");
  const academicInput = document.getElementById("academicScore");

  const student = {
    name: nameInput.value.trim(),
    interests: getSelectedChipValues(document.getElementById("interestChips")),
    skills: getSelectedChipValues(document.getElementById("skillChips")),
    career: careerSelect.value,
    academic: parseFloat(academicInput.value)
  };

  if (!validateProfile(student, nameInput, careerSelect, academicInput)){
    return;
  }

  currentStudent = student;
  currentScored = scoreAllCourses(student);

  renderElectiveCatalog(currentScored);
  renderRankingList(currentScored);
  renderTop3(currentScored, student, student.career);
  renderBreakdown(currentScored.slice(0, 3), student, student.career);
  primeWhatIf(student);

  document.getElementById("results").scrollIntoView({ behavior: "smooth" });
}

/* ---------- RENDER: ELECTIVE CATALOG ---------- */
function renderElectiveCatalog(scored){
  const grid = document.getElementById("electiveGrid");
  grid.innerHTML = "";

  const list = scored
    ? scored
    : COURSES.map(course => ({ course, final: null }));

  list.forEach(entry => {
    const { course, final } = entry;
    const card = document.createElement("article");
    card.className = "elective-card";

    const pillClass = final === null ? "elective-score-pill" : "elective-score-pill scored";
    const pillText = final === null ? "Not yet scored" : `${final}% match`;

    card.innerHTML = `
      <div class="elective-card-top">
        <h3>${course.name}</h3>
        <span class="${pillClass}">${pillText}</span>
      </div>
      <p class="elective-desc">${course.description}</p>
      <div class="elective-meta">
        <span class="tag ${difficultyTagClass(course.difficulty)}">${course.difficulty}</span>
        <span class="tag">Requires ${course.academicRequirement}%+</span>
      </div>
      <div class="progress-track"><div class="progress-fill" style="width:${final || 0}%"></div></div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- RENDER: RANKING LIST ---------- */
function renderRankingList(scored){
  document.getElementById("resultsEmpty").hidden = true;
  const list = document.getElementById("rankingList");
  list.hidden = false;
  list.innerHTML = "";

  scored.forEach((result, index) => {
    const rank = index + 1;
    const li = document.createElement("li");
    li.className = "ranking-item";
    const badgeClass = rank <= 3 ? `rank-badge rank-${rank}` : "rank-badge";
    li.innerHTML = `
      <span class="${badgeClass}">${rank}</span>
      <span class="ranking-name">${result.course.name}<span>${result.course.difficulty} · Requires ${result.course.academicRequirement}%+</span></span>
      <span class="progress-track"><span class="progress-fill" style="width:${result.final}%"></span></span>
      <span class="ranking-score">${result.final}%</span>
    `;
    list.appendChild(li);
  });
}

/* ---------- RENDER: TOP 3 ---------- */
function renderTop3(scored, student, careerGoal){
  document.getElementById("top3Empty").hidden = true;
  const grid = document.getElementById("top3Grid");
  grid.hidden = false;
  grid.innerHTML = "";

  scored.slice(0, 3).forEach((result, index) => {
    const rank = index + 1;
    const explanation = buildExplanation(result, student, careerGoal);
    const card = document.createElement("article");
    card.className = `top3-card rank-${rank}`;
    card.innerHTML = `
      <div class="top3-head">
        <span class="top3-rank">Rank ${rank}</span>
        <span class="top3-score">${result.final}%</span>
      </div>
      <h3>${result.course.name}</h3>
      <p class="top3-desc">${result.course.description}</p>
      <p class="top3-why">${explanation}</p>
      <p class="top3-benefit"><strong>Career benefit:</strong> ${result.course.careerBenefit}</p>
      <div class="top3-matches">
        ${result.matchedInterests.map(i => `<span class="tag">${i}</span>`).join("")}
        ${result.matchedSkills.map(s => `<span class="tag">${s}</span>`).join("")}
      </div>
    `;
    grid.appendChild(card);
  });
}

/* ---------- RENDER: SCORE BREAKDOWN ---------- */
function renderBreakdown(topResults, student, careerGoal){
  document.getElementById("breakdownEmpty").hidden = true;
  const list = document.getElementById("breakdownList");
  list.hidden = false;
  list.innerHTML = "";

  topResults.forEach(result => {
    const card = document.createElement("div");
    card.className = "breakdown-card";
    card.innerHTML = `
      <div class="breakdown-title">
        <h3>${result.course.name}</h3>
        <span class="final-score">${result.final}% final suitability</span>
      </div>
      ${breakdownRow("Career Match", result.careerMatch, "bar-career")}
      ${breakdownRow("Interest Match", result.interestMatch, "bar-interest")}
      ${breakdownRow("Skill Match", result.skillMatch, "bar-skill")}
      ${breakdownRow("Academic Match", result.academicMatch, "bar-academic")}
    `;
    list.appendChild(card);
  });
}

function breakdownRow(label, value, barClass){
  return `
    <div class="breakdown-row">
      <span class="breakdown-label">${label}</span>
      <span class="progress-track ${barClass}"><span class="progress-fill" style="width:${value}%"></span></span>
      <span class="breakdown-value">${value}%</span>
    </div>
  `;
}

/* ---------- WHAT-IF CAREER CHANGE ---------- */
function primeWhatIf(student){
  document.getElementById("whatifLocked").hidden = true;
  document.getElementById("whatifPanel").hidden = false;
  document.getElementById("currentGoalDisplay").textContent = student.career;
  document.getElementById("whatifMessage").hidden = true;
  document.getElementById("whatifCompare").hidden = true;
  document.getElementById("whatifGoal").value = "";
}

function handleWhatIf(){
  if (!currentStudent){
    return;
  }
  const newGoal = document.getElementById("whatifGoal").value;
  if (!newGoal){
    alert("Please select a career goal to compare against.");
    return;
  }

  const beforeScored = currentScored; // already computed for the current career goal
  const afterScored = scoreAllCourses(currentStudent, newGoal);

  const beforeTop3 = beforeScored.slice(0, 3);
  const afterTop3 = afterScored.slice(0, 3);

  document.getElementById("beforeGoalTag").textContent = currentStudent.career;
  document.getElementById("afterGoalTag").textContent = newGoal;

  renderWhatIfList(document.getElementById("beforeList"), beforeTop3);
  renderWhatIfList(document.getElementById("afterList"), afterTop3);

  const beforeNames = new Set(beforeTop3.map(r => r.course.id));
  const afterNames = new Set(afterTop3.map(r => r.course.id));
  const changed = beforeTop3.some(r => !afterNames.has(r.course.id)) ||
                  afterTop3.some(r => !beforeNames.has(r.course.id));

  const messageEl = document.getElementById("whatifMessage");
  messageEl.hidden = false;
  messageEl.textContent = changed
    ? "Your recommendations changed because your new career goal has different skill and course requirements."
    : "Your top recommendations stayed largely the same — these electives serve both career goals well.";

  document.getElementById("whatifCompare").hidden = false;
}

function renderWhatIfList(container, results){
  container.innerHTML = "";
  results.forEach((result, index) => {
    const li = document.createElement("li");
    li.className = "whatif-mini-item";
    li.innerHTML = `
      <span class="name">${index + 1}. ${result.course.name}</span>
      <span class="score">${result.final}%</span>
    `;
    container.appendChild(li);
  });
}
