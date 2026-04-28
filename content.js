/*************************************************
 * JobKarov – content.js
 *************************************************/

let bannerClosed = false;

// מפת מספרים בעברית לסינון ניסיון
const HEBREW_NUMBERS_MAP = {
  אחד: 1,
  אחת: 1,
  שני: 2,
  שתיים: 2,
  שלוש: 3,
  שלושה: 3,
};

function ensureExtensionBanner() {
  if (
    !document.body ||
    bannerClosed ||
    document.querySelector(".my-extension-banner")
  )
    return;

  const messageDiv = document.createElement("div");
  messageDiv.className = "my-extension-banner";
  messageDiv.innerHTML = `
    <button class="my-extension-close">×</button>
    <div>
      <strong>🟢 סורק JobKarov פעיל</strong>
      <hr style="margin: 8px 0; border: 0.5px solid #333;">
      📍 מסנן משרות מעל 3 שנות ניסיון<br>
      📍 פותח אוטומטית פרטי משרה<br>
      📍 מסמן משרות שהוגשו
    </div>
  `;

  messageDiv.querySelector(".my-extension-close").onclick = () => {
    bannerClosed = true;
    messageDiv.remove();
  };

  document.body.appendChild(messageDiv);
}

function extractExperience(jobElement) {
  const text = jobElement.innerText;
  let maxYears = 0;

  // חיפוש ספרות (למשל: "ניסיון של 2 שנים")
  const digitMatch = text.match(/(\d+)\s*(?:שנות|שנים|שנה)/);
  if (digitMatch) maxYears = parseInt(digitMatch[1]);

  // חיפוש מילים (למשל: "שנתיים ניסיון")
  if (text.includes("שנתיים")) maxYears = Math.max(maxYears, 2);

  for (let [word, num] of Object.entries(HEBREW_NUMBERS_MAP)) {
    if (text.includes(word)) maxYears = Math.max(maxYears, num);
  }

  return maxYears;
}

function processJobs() {
  const jobs = document.querySelectorAll("li[data-id]"); // הסלקטור לפי ה-HTML שסיפקת
  const appliedIds = JSON.parse(
    localStorage.getItem("appliedJobKarov") || "[]",
  );

  jobs.forEach((job) => {
    const jobId = job.getAttribute("data-id");

    // 1. סינון לפי ניסיון (מסתיר אם נמצא מעל 3 שנים)
    const years = extractExperience(job);
    if (years > 3) {
      job.style.display = "none";
      return;
    }

    // 2. סימון משרות שהוגשו
    if (appliedIds.includes(jobId)) {
      job.classList.add("applied-job");
    }

    // 3. פתיחה אוטומטית של "הצג עוד" (אם המשרה סגורה)
    if (job.classList.contains("closed")) {
      const toggleBtn = job.querySelector(".openclose");
      if (toggleBtn) toggleBtn.click();
    }

    // 4. האזנה לכפתור הגשת מועמדות
    const applyBtn = job.querySelector(".send");
    if (applyBtn && !applyBtn.getAttribute("data-tracked")) {
      applyBtn.setAttribute("data-tracked", "true");
      applyBtn.addEventListener("click", () => {
        saveAppliedJob(jobId);
        job.classList.add("applied-job");
      });
    }
  });
}

function saveAppliedJob(id) {
  let appliedIds = JSON.parse(localStorage.getItem("appliedJobKarov") || "[]");
  if (!appliedIds.includes(id)) {
    appliedIds.push(id);
    localStorage.setItem("appliedJobKarov", JSON.stringify(appliedIds));
  }
}

// הרצה וצפייה בשינויים (MutationObserver)
function run() {
  ensureExtensionBanner();
  processJobs();
}

const observer = new MutationObserver(run);
observer.observe(document.body, { childList: true, subtree: true });

// הרצה ראשונית
run();
