const one = (selector) => document.querySelector(selector);
const header = one("header");
const theme = one("#theme");
const menu = one("#menu");
const links = [...document.querySelectorAll("nav a")];
const sections = links.map((link) => one(link.hash));
const root = document.documentElement;

function displayTheme(night) {
  root.dataset.theme = night ? "night" : "day";
  one("#theme use").setAttribute("href", night ? "#sun" : "#moon");
  one('meta[name="theme-color"]').content = night ? "#091333" : "#fff7e9";
  theme.title = night ? "Switch to day mode" : "Switch to night mode";
  theme.setAttribute("aria-label", theme.title);
}
displayTheme(root.dataset.theme === "night");
theme.addEventListener("click", () => {
  displayTheme(root.dataset.theme !== "night");
  try {
    localStorage.setItem("scTheme", root.dataset.theme);
  } catch {}
});

function toggleMenu(open) {
  header.classList.toggle("expanded", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}
menu.addEventListener("click", () => toggleMenu(!header.classList.contains("expanded")));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) toggleMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && header.classList.contains("expanded")) {
    toggleMenu(false);
    menu.focus();
  }
});
header.addEventListener("focusout", (e) => {
  if (e.relatedTarget && !header.contains(e.relatedTarget)) toggleMenu(false);
});

function showCurrentSection() {
  header.classList.toggle("scrolled", scrollY > 28);
  const atEnd = scrollY + innerHeight >= root.scrollHeight - 10;
  const active = sections.findLastIndex(
    (section) => section.getBoundingClientRect().top < innerHeight * 0.32,
  );
  links.forEach((link, i) => {
    if (i === active && !atEnd) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", showCurrentSection, { passive: true });
window.addEventListener("resize", showCurrentSection);
showCurrentSection();

const singapore = new Intl.DateTimeFormat("en-US", {
  timeZone: "Asia/Singapore",
  hour: "numeric",
  minute: "2-digit",
  hour12: true,
});
function updateClock() {
  const now = new Date();
  one("#clock").dateTime = now.toISOString();
  one("#clock").textContent = singapore.format(now);
}
updateClock();
setInterval(updateClock, 10000);

const dialog = one("#markets");
one("#markets-button").addEventListener("click", () => dialog.showModal());
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.querySelector(".close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target !== dialog) return;
    const { top, bottom, left, right } = dialog.getBoundingClientRect();
    if (event.clientY < top || event.clientY > bottom || event.clientX < left || event.clientX > right)
      dialog.close();
  });
});

let statusTimer;
one("#copy-email").addEventListener("click", async () => {
  const link = one(".email a");
  const status = one(".email span");
  try {
    await navigator.clipboard.writeText(link.textContent);
    status.textContent = "Email copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(link);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    status.textContent = "Email selected for copying";
  }
  clearTimeout(statusTimer);
  statusTimer = setTimeout(() => (status.textContent = ""), 2400);
});

const marketButtons = [...document.querySelectorAll(".markets button")];
const routes = [...document.querySelectorAll(".map g")];
let selectedMarket = 0;
function showMarket(index) {
  selectedMarket = index;
  marketButtons.forEach((b, i) => {
    b.setAttribute("aria-pressed", String(i === index));
    routes[i].classList.toggle("selected", i === index);
  });
  const { zone, city } = marketButtons[index].dataset;
  const time = new Intl.DateTimeFormat("en-US", {
    timeZone: zone,
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date());
  one(".local-time").textContent = city + " · " + time;
}
marketButtons.forEach((b, i) => b.addEventListener("click", () => showMarket(i)));
one("#markets-button").addEventListener("click", () => showMarket(0));
setInterval(() => {
  if (dialog.open) showMarket(selectedMarket);
}, 10000);

const questions = [
  {
    prompt: "When it’s 9 AM in Kolkata, what time is it in Singapore?",
    options: ["10:30 AM", "11:30 AM", "12:30 PM"],
    correct: 1,
    fact: "Singapore is two and a half hours ahead of Kolkata all year round.",
  },
  {
    prompt: "Which city is home to Asia’s oldest stock exchange?",
    options: ["Mumbai", "Tokyo", "Hong Kong"],
    correct: 0,
    fact: "The Bombay Stock Exchange was founded in Mumbai in 1875.",
  },
  {
    prompt: "In Linux, what does Bash stand for?",
    options: ["Base Shell", "Binary Application Shell", "Bourne Again Shell"],
    correct: 2,
    fact: "Bourne Again Shell is a play on the name of Stephen Bourne, who wrote the original Bourne shell.",
  },
];
const quiz = one("#quiz");
const next = one("#next");
let step, score;
function showQuestion() {
  const q = questions[step];
  one("#progress").textContent = q ? "Question " + (step + 1) + " of " + questions.length : "Quiz complete";
  one("#question").textContent = q ? q.prompt : score + " out of " + questions.length + " correct.";
  one("#question").focus();
  one("#choices").replaceChildren();
  one("#answer").textContent = "";
  next.hidden = !!q;
  if (!q) {
    one("#answer").textContent = "Have a question for me? Send it my way by email.";
    next.textContent = "Play again";
    return;
  }
  next.textContent = step === questions.length - 1 ? "See my score" : "Next question";
  q.options.forEach((option, i) => {
    const choice = document.createElement("button");
    choice.textContent = option;
    choice.addEventListener("click", () => {
      const right = i === q.correct;
      if (right) score++;
      [...one("#choices").children].forEach((b, j) => {
        b.disabled = true;
        if (j === q.correct) b.className = "right";
        else if (i === j) b.className = "wrong";
      });
      one("#answer").textContent =
        (right ? "Correct! " : "The answer is " + q.options[q.correct] + ". ") + q.fact;
      next.hidden = false;
      next.focus({ preventScroll: true });
    });
    one("#choices").append(choice);
  });
}
function startQuiz() {
  step = score = 0;
  if (!quiz.open) quiz.showModal();
  showQuestion();
}
one(".quiz-button").addEventListener("click", startQuiz);
next.addEventListener("click", () => {
  if (step === questions.length) startQuiz();
  else {
    step++;
    showQuestion();
  }
});
