// App Logic - Web Trắc Nghiệm Lịch Sử 12 THPT Trần Phú

const STORAGE_KEY = "ls12_tranphu_hk1_v1";

// Khởi tạo danh sách câu hỏi thống nhất
const ALL_QUESTIONS = [
  ...PART1_QUESTIONS.map((q) => ({ ...q, part: "p1" })),
  ...PART2_QUESTIONS.map((q) => ({
    ...q,
    part: "p2",
    items: q.items || q.statements
  }))
];

let state = loadState();
let practiceList = [];
let practiceIndex = 0;

// Exam state
let examState = null;
let examTimerId = null;

function loadState() {
  const defaultState = {
    theme: "light",
    filter: "all",
    shuffled: false,
    autoNext: false,
    answers: {},      // id -> "A"|"B"|"C"|"D" (p1) or { a: true, b: false, ... } (p2)
    checkedP2: {},    // id -> true (đã bấm kiểm tra câu Đúng/Sai ở chế độ ôn tập)
    starred: {},      // id -> true
    customKeys: {},   // id -> "A"|"B"|"C"|"D" (nếu người dùng muốn đổi đáp án gốc)
    showLookupAns: true
  };
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    return { ...defaultState, ...JSON.parse(raw) };
  } catch {
    return defaultState;
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {}
}

function getEffectiveAnsP1(q) {
  return state.customKeys[q.id] || q.ans;
}

function isQuestionCompleted(q) {
  const userAns = state.answers[q.id];
  if (!userAns) return false;
  if (q.part === "p1") return true;
  return !!state.checkedP2[q.id];
}

function isQuestionCorrect(q) {
  if (!isQuestionCompleted(q)) return null;
  const userAns = state.answers[q.id];
  if (q.part === "p1") {
    return userAns === getEffectiveAnsP1(q);
  } else {
    return q.items.every((it) => userAns[it.key] === it.ans);
  }
}

function calcPart2Points(q, userAns) {
  if (!userAns) return { correctCount: 0, points: 0 };
  let correctCount = 0;
  q.items.forEach((it) => {
    if (userAns[it.key] === it.ans) correctCount++;
  });
  const map = { 0: 0, 1: 0.1, 2: 0.25, 3: 0.5, 4: 1.0 };
  return { correctCount, points: map[correctCount] };
}

// Theme
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
  const btn = document.getElementById("themeToggle");
  if (btn) btn.textContent = state.theme === "dark" ? "☀️" : "🌙";
}

// Shuffle helper
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Build filtered list for Practice
function rebuildPracticeList(preserveCurrentId = true) {
  const currentQ = practiceList[practiceIndex];
  const f = state.filter;

  let filtered = ALL_QUESTIONS.filter((q) => {
    if (f === "all") return true;
    if (f === "p1") return q.part === "p1";
    if (f === "p2") return q.part === "p2";
    if (f.startsWith("topic:")) {
      const t = f.slice(6);
      return q.topic === t;
    }
    if (f === "wrong") return isQuestionCorrect(q) === false;
    if (f === "starred") return !!state.starred[q.id];
    if (f === "unanswered") return !isQuestionCompleted(q);
    return true;
  });

  if (state.shuffled) {
    filtered = shuffleArray(filtered);
  }

  practiceList = filtered;

  if (preserveCurrentId && currentQ) {
    const idx = practiceList.findIndex((item) => item.id === currentQ.id);
    practiceIndex = idx >= 0 ? idx : 0;
  } else {
    practiceIndex = 0;
  }

  renderPractice();
}

function updateStatsStrip() {
  let done = 0;
  let correct = 0;
  let wrong = 0;
  let starred = 0;

  ALL_QUESTIONS.forEach((q) => {
    if (state.starred[q.id]) starred++;
    if (isQuestionCompleted(q)) {
      done++;
      if (isQuestionCorrect(q)) correct++;
      else wrong++;
    }
  });

  document.getElementById("statDone").textContent = `${done} / ${ALL_QUESTIONS.length}`;
  document.getElementById("statCorrect").textContent = correct;
  document.getElementById("statWrong").textContent = wrong;
  document.getElementById("statStarred").textContent = starred;
}

function renderPassageIfAny(q) {
  if (q.part === "p1" && q.passageId && PASSAGES[q.passageId]) {
    const p = PASSAGES[q.passageId];
    return `
      <div class="passage-box">
        <div class="passage-box-title">📜 ${p.title}</div>
        ${p.html}
      </div>
    `;
  }
  if (q.part === "p2") {
    return `
      <div class="passage-box">
        <div class="passage-box-title">📜 Đọc đoạn tư liệu sau và chọn Đúng hoặc Sai ở mỗi ý a, b, c, d</div>
        <p>${q.passage || q.q || ""}</p>
        ${q.source ? `<cite>${q.source}</cite>` : ""}
      </div>
    `;
  }
  return "";
}

function renderPractice() {
  updateStatsStrip();

  document.getElementById("partFilter").value = state.filter;
  document.getElementById("shuffleBtn").classList.toggle("active", state.shuffled);
  document.getElementById("autoNextBtn").classList.toggle("active", state.autoNext);

  const host = document.getElementById("practiceCardHost");
  const palette = document.getElementById("practicePalette");
  const paletteCounter = document.getElementById("paletteCounter");

  paletteCounter.textContent = `${practiceList.length} câu`;

  if (practiceList.length === 0) {
    host.innerHTML = `
      <div class="empty-state">
        <h3 style="margin-bottom:8px;color:var(--text)">Không có câu hỏi nào trong bộ lọc này</h3>
        <p>Hãy chọn bộ lọc khác trên thanh công cụ để tiếp tục ôn tập nhé!</p>
      </div>
    `;
    palette.innerHTML = "";
    return;
  }

  if (practiceIndex >= practiceList.length) practiceIndex = 0;
  const q = practiceList[practiceIndex];
  const isStar = !!state.starred[q.id];

  let bodyHtml = "";
  let feedbackHtml = "";

  if (q.part === "p1") {
    const userAns = state.answers[q.id];
    const rightAns = getEffectiveAnsP1(q);
    const answered = !!userAns;

    bodyHtml = `
      ${q.extraHtml || ""}
      <div class="options-list">
        ${["A", "B", "C", "D"].map((letter) => {
          let cls = "option-btn";
          if (answered) {
            if (letter === rightAns) cls += " correct";
            else if (letter === userAns && userAns !== rightAns) cls += " wrong";
          }
          return `
            <button class="${cls}" onclick="selectPracticeP1('${q.id}', '${letter}')">
              <span class="opt-letter">${letter}</span>
              <span>${q.options[letter]}</span>
            </button>
          `;
        }).join("")}
      </div>
    `;

    if (answered) {
      const ok = userAns === rightAns;
      feedbackHtml = `
        <div class="feedback-bar ${ok ? "success" : "error"}">
          <span>${ok ? "🎉 Chính xác! Đáp án đúng là " + rightAns : `💡 Chưa đúng! Bạn chọn ${userAns} — Đáp án đúng là ${rightAns}`}</span>
          <div style="display:flex;gap:12px;align-items:center">
            <button class="edit-key-btn" onclick="redoQuestion('${q.id}')">Làm lại câu này</button>
            <button class="edit-key-btn" onclick="changeCustomKey('${q.id}')">Đổi đáp án gốc</button>
          </div>
        </div>
      `;
    }
  } else {
    // Phần II Đúng - Sai
    const userObj = state.answers[q.id] || {};
    const checked = !!state.checkedP2[q.id];
    const allPicked = q.items.every((it) => userObj[it.key] === true || userObj[it.key] === false);

    bodyHtml = `
      ${q.extraHtml || ""}
      <div class="tf-list">
        ${q.items.map((it) => {
          const pickedVal = userObj[it.key];
          let rowCls = "tf-row";
          let tagHtml = "";
          if (checked) {
            const isOk = pickedVal === it.ans;
            rowCls += isOk ? " correct" : " wrong";
            tagHtml = `<span class="tf-ans-tag ${isOk ? "ok" : "bad"}">Đáp án: ${it.ans ? "Đúng" : "Sai"}</span>`;
          }
          return `
            <div class="${rowCls}">
              <div class="tf-statement"><strong>${it.key})</strong> ${it.text}</div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                <div class="tf-choices">
                  <button class="tf-btn ${pickedVal === true ? "active-true" : ""}" onclick="selectPracticeP2('${q.id}', '${it.key}', true)">Đúng</button>
                  <button class="tf-btn ${pickedVal === false ? "active-false" : ""}" onclick="selectPracticeP2('${q.id}', '${it.key}', false)">Sai</button>
                </div>
                ${tagHtml}
              </div>
            </div>
          `;
        }).join("")}
      </div>
      <div style="margin-top:14px;display:flex;gap:10px;align-items:center">
        ${!checked
          ? `<button class="btn btn-primary" onclick="checkPracticeP2('${q.id}')" ${!allPicked ? "disabled" : ""}>✔️ Kiểm tra đáp án (${Object.keys(userObj).length}/4 ý)</button>`
          : `<button class="btn btn-secondary" onclick="redoQuestion('${q.id}')">🔄 Làm lại câu này</button>`
        }
      </div>
    `;

    if (checked) {
      const { correctCount, points } = calcPart2Points(q, userObj);
      const perfect = correctCount === 4;
      feedbackHtml = `
        <div class="feedback-bar ${perfect ? "success" : "error"}">
          <span>${perfect ? "🎉 Xuất sắc! Bạn đúng cả 4/4 ý" : `📌 Bạn đúng ${correctCount}/4 ý`} — Điểm câu này: <strong>${points.toFixed(2).replace(".", ",")} / 1,0 điểm</strong></span>
        </div>
      `;
    }
  }

  const labelPart = q.part === "p1" ? `Phần I • Câu ${q.num}` : `Phần II (Đúng/Sai) • Câu ${q.num}`;

  host.innerHTML = `
    <div class="question-card">
      <div class="q-meta">
        <div class="q-badges">
          <span class="badge badge-primary">${labelPart}</span>
          <span class="badge badge-topic">${q.topic}</span>
          <span style="font-size:0.8rem;color:var(--text-muted)">(${practiceIndex + 1} / ${practiceList.length})</span>
        </div>
        <button class="bookmark-btn ${isStar ? "starred" : ""}" onclick="toggleStar('${q.id}')">
          ${isStar ? "★ Đã đánh dấu" : "☆ Đánh dấu"}
        </button>
      </div>

      ${renderPassageIfAny(q)}
      ${q.part === "p1" ? `<div class="q-title">Câu ${q.num}. ${q.q}</div>` : `<div class="q-title">Câu ${q.num} (Trắc nghiệm Đúng - Sai):</div>`}
      ${bodyHtml}
      ${feedbackHtml}

      <div class="card-footer">
        <button class="btn btn-secondary" onclick="movePractice(-1)" ${practiceIndex === 0 ? "disabled" : ""}>← Câu trước</button>
        <span class="kbd-hint">Phím tắt: A B C D hoặc 1 2 3 4 để chọn • ← → để chuyển câu</span>
        <button class="btn btn-primary" onclick="movePractice(1)" ${practiceIndex === practiceList.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
      </div>
    </div>
  `;

  // Render Palette
  palette.innerHTML = practiceList.map((item, idx) => {
    let cls = "p-cell";
    if (idx === practiceIndex) cls += " current";
    const status = isQuestionCorrect(item);
    if (status === true) cls += " done-ok";
    else if (status === false) cls += " done-bad";
    if (state.starred[item.id]) cls += " starred";
    const shortLabel = item.part === "p1" ? item.num : `ĐS${item.num}`;
    return `<button class="${cls}" onclick="jumpPractice(${idx})">${shortLabel}</button>`;
  }).join("");
}

window.selectPracticeP1 = function(id, letter) {
  state.answers[id] = letter;
  saveState();
  const q = practiceList[practiceIndex];
  const isRight = letter === getEffectiveAnsP1(q);
  renderPractice();

  if (state.autoNext && isRight && practiceIndex < practiceList.length - 1) {
    setTimeout(() => {
      movePractice(1);
    }, 550);
  }
};

window.selectPracticeP2 = function(id, key, val) {
  if (state.checkedP2[id]) return; // Đã chốt kiểm tra thì bấm Làm lại để sửa
  if (!state.answers[id]) state.answers[id] = {};
  state.answers[id][key] = val;
  saveState();
  renderPractice();
};

window.checkPracticeP2 = function(id) {
  state.checkedP2[id] = true;
  saveState();
  renderPractice();
};

window.redoQuestion = function(id) {
  delete state.answers[id];
  delete state.checkedP2[id];
  saveState();
  renderPractice();
};

window.changeCustomKey = function(id) {
  const q = PART1_QUESTIONS.find((x) => x.id === id);
  if (!q) return;
  const cur = getEffectiveAnsP1(q);
  const input = prompt(`Nhập đáp án đúng mới cho Câu ${q.num} (A, B, C hoặc D).\nĐáp án hiện tại: ${cur} (Mặc định hệ thống: ${q.ans})\nĐể trống nếu muốn khôi phục mặc định:`, cur);
  if (input === null) return;
  const clean = input.trim().toUpperCase();
  if (clean === "") {
    delete state.customKeys[id];
  } else if (["A", "B", "C", "D"].includes(clean)) {
    state.customKeys[id] = clean;
  } else {
    alert("Vui lòng chỉ nhập A, B, C hoặc D!");
    return;
  }
  saveState();
  renderPractice();
  renderLookup();
};

window.toggleStar = function(id) {
  if (state.starred[id]) delete state.starred[id];
  else state.starred[id] = true;
  saveState();
  renderPractice();
};

window.movePractice = function(delta) {
  const next = practiceIndex + delta;
  if (next >= 0 && next < practiceList.length) {
    practiceIndex = next;
    renderPractice();
  }
};

window.jumpPractice = function(idx) {
  practiceIndex = idx;
  renderPractice();
};

// ======================== EXAM MODE ========================
window.startExam = function(mode) {
  if (examTimerId) clearInterval(examTimerId);

  let questions = [];
  let durationSec = 45 * 60;
  let title = "";

  if (mode === "standard") {
    const p1Sample = shuffleArray(PART1_QUESTIONS).slice(0, 24).map((q) => ({ ...q, part: "p1" }));
    const p2Sample = shuffleArray(PART2_QUESTIONS).slice(0, 4).map((q) => ({ ...q, part: "p2" }));
    questions = [...p1Sample, ...p2Sample];
    durationSec = 45 * 60;
    title = "Đề thi thử chuẩn (24 câu Phần I + 4 câu Đúng/Sai)";
  } else {
    const p1All = shuffleArray(PART1_QUESTIONS).map((q) => ({ ...q, part: "p1" }));
    const p2All = shuffleArray(PART2_QUESTIONS).map((q) => ({ ...q, part: "p2" }));
    questions = [...p1All, ...p2All];
    durationSec = 90 * 60;
    title = "Tổng duyệt toàn bộ đề cương (106 câu)";
  }

  examState = {
    mode,
    title,
    questions,
    index: 0,
    answers: {},
    remainingSec: durationSec,
    submitted: false
  };

  document.getElementById("examSetupView").style.display = "none";
  document.getElementById("examActiveView").style.display = "block";
  document.getElementById("examResultBanner").style.display = "none";
  document.getElementById("submitExamBtn").style.display = "inline-flex";
  document.getElementById("examTitleLabel").textContent = title;

  updateExamTimerUI();
  examTimerId = setInterval(() => {
    if (!examState || examState.submitted) return;
    examState.remainingSec--;
    updateExamTimerUI();
    if (examState.remainingSec <= 0) {
      clearInterval(examTimerId);
      finishExam(true);
    }
  }, 1000);

  renderExam();
};

function updateExamTimerUI() {
  if (!examState) return;
  const m = Math.floor(Math.max(0, examState.remainingSec) / 60);
  const s = Math.max(0, examState.remainingSec) % 60;
  document.getElementById("examTimer").textContent = `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function isExamQuestionAnswered(q) {
  const a = examState.answers[q.id];
  if (!a) return false;
  if (q.part === "p1") return true;
  return q.items.every((it) => a[it.key] === true || a[it.key] === false);
}

function renderExam() {
  if (!examState) return;
  const { questions, index, submitted } = examState;
  const q = questions[index];

  const answeredCount = questions.filter((item) => isExamQuestionAnswered(item)).length;
  document.getElementById("examProgressLabel").textContent = `Đã hoàn thành ${answeredCount} / ${questions.length} câu`;

  let bodyHtml = "";
  const userAns = examState.answers[q.id];

  if (q.part === "p1") {
    const rightAns = getEffectiveAnsP1(q);
    bodyHtml = `
      ${q.extraHtml || ""}
      <div class="options-list">
        ${["A", "B", "C", "D"].map((letter) => {
          let cls = "option-btn";
          if (!submitted) {
            if (userAns === letter) cls += " selected";
          } else {
            if (letter === rightAns) cls += " correct";
            else if (letter === userAns && userAns !== rightAns) cls += " wrong";
          }
          return `
            <button class="${cls}" ${submitted ? "disabled" : ""} onclick="selectExamP1('${q.id}', '${letter}')">
              <span class="opt-letter">${letter}</span>
              <span>${q.options[letter]}</span>
            </button>
          `;
        }).join("")}
      </div>
      ${submitted ? `
        <div class="feedback-bar ${userAns === rightAns ? "success" : "error"}">
          <span>${userAns === rightAns ? "✅ Chính xác!" : `❌ Bạn chọn: ${userAns || "Chưa chọn"} — Đáp án đúng: ${rightAns}`}</span>
        </div>
      ` : ""}
    `;
  } else {
    const uObj = userAns || {};
    bodyHtml = `
      ${q.extraHtml || ""}
      <div class="tf-list">
        ${q.items.map((it) => {
          const picked = uObj[it.key];
          let rowCls = "tf-row";
          let tagHtml = "";
          if (submitted) {
            const ok = picked === it.ans;
            rowCls += ok ? " correct" : " wrong";
            tagHtml = `<span class="tf-ans-tag ${ok ? "ok" : "bad"}">Đáp án: ${it.ans ? "Đúng" : "Sai"}</span>`;
          }
          return `
            <div class="${rowCls}">
              <div class="tf-statement"><strong>${it.key})</strong> ${it.text}</div>
              <div style="display:flex;align-items:center;gap:8px">
                <div class="tf-choices">
                  <button class="tf-btn ${picked === true ? "active-true" : ""}" ${submitted ? "disabled" : ""} onclick="selectExamP2('${q.id}', '${it.key}', true)">Đúng</button>
                  <button class="tf-btn ${picked === false ? "active-false" : ""}" ${submitted ? "disabled" : ""} onclick="selectExamP2('${q.id}', '${it.key}', false)">Sai</button>
                </div>
                ${tagHtml}
              </div>
            </div>
          `;
        }).join("")}
      </div>
      ${submitted ? (() => {
        const { correctCount, points } = calcPart2Points(q, uObj);
        return `<div class="feedback-bar ${correctCount === 4 ? "success" : "error"}">
          <span>Đúng ${correctCount}/4 ý — Điểm đạt được: <strong>${points.toFixed(2).replace(".", ",")} / 1,0đ</strong></span>
        </div>`;
      })() : ""}
    `;
  }

  document.getElementById("examCardHost").innerHTML = `
    <div class="question-card">
      <div class="q-meta">
        <div class="q-badges">
          <span class="badge badge-primary">Câu ${index + 1} / ${questions.length}</span>
          <span class="badge badge-topic">${q.part === "p1" ? `Đề cương: Phần I - Câu ${q.num}` : `Đề cương: Phần II - Câu ${q.num}`}</span>
        </div>
      </div>
      ${renderPassageIfAny(q)}
      ${q.part === "p1" ? `<div class="q-title">Câu ${index + 1}. ${q.q}</div>` : `<div class="q-title">Câu ${index + 1} (Đúng - Sai):</div>`}
      ${bodyHtml}
      <div class="card-footer">
        <button class="btn btn-secondary" onclick="moveExam(-1)" ${index === 0 ? "disabled" : ""}>← Câu trước</button>
        <button class="btn btn-primary" onclick="moveExam(1)" ${index === questions.length - 1 ? "disabled" : ""}>Câu tiếp →</button>
      </div>
    </div>
  `;

  document.getElementById("examPalette").innerHTML = questions.map((item, idx) => {
    let cls = "p-cell";
    if (idx === index) cls += " current";
    if (!submitted) {
      if (isExamQuestionAnswered(item)) cls += " answered-exam";
    } else {
      const a = examState.answers[item.id];
      const ok = item.part === "p1"
        ? a === getEffectiveAnsP1(item)
        : !!(a && item.items.every((it) => a[it.key] === it.ans));
      cls += ok ? " done-ok" : " done-bad";
    }
    return `<button class="${cls}" onclick="jumpExam(${idx})">${idx + 1}</button>`;
  }).join("");
}

window.selectExamP1 = function(id, letter) {
  if (!examState || examState.submitted) return;
  examState.answers[id] = letter;
  renderExam();
};

window.selectExamP2 = function(id, key, val) {
  if (!examState || examState.submitted) return;
  if (!examState.answers[id]) examState.answers[id] = {};
  examState.answers[id][key] = val;
  renderExam();
};

window.moveExam = function(delta) {
  if (!examState) return;
  const n = examState.index + delta;
  if (n >= 0 && n < examState.questions.length) {
    examState.index = n;
    renderExam();
  }
};

window.jumpExam = function(idx) {
  if (!examState) return;
  examState.index = idx;
  renderExam();
};

function finishExam(autoByTimeout = false) {
  if (!examState || examState.submitted) return;
  if (!autoByTimeout) {
    const unanswered = examState.questions.filter((q) => !isExamQuestionAnswered(q)).length;
    const msg = unanswered > 0
      ? `Bạn còn ${unanswered} câu chưa hoàn thành. Bạn có chắc chắn muốn nộp bài không?`
      : "Xác nhận nộp bài và chấm điểm?";
    if (!confirm(msg)) return;
  }

  clearInterval(examTimerId);
  examState.submitted = true;
  document.getElementById("submitExamBtn").style.display = "none";

  let p1Right = 0;
  let p1Total = 0;
  let p2Points = 0;
  let p2Max = 0;
  let wrongIds = [];

  examState.questions.forEach((q) => {
    const uAns = examState.answers[q.id];
    if (q.part === "p1") {
      p1Total++;
      if (uAns === getEffectiveAnsP1(q)) {
        p1Right++;
      } else {
        wrongIds.push(q);
      }
    } else {
      p2Max += 1.0;
      const { correctCount, points } = calcPart2Points(q, uAns);
      p2Points += points;
      if (correctCount < 4) wrongIds.push(q);
    }
  });

  // Lưu các câu sai vào bộ nhớ Ôn tập để học sinh dễ ôn lại
  wrongIds.forEach((q) => {
    if (q.part === "p1") {
      state.answers[q.id] = examState.answers[q.id] || "none";
    } else {
      state.answers[q.id] = examState.answers[q.id] || {};
      state.checkedP2[q.id] = true;
    }
  });
  saveState();
  updateStatsStrip();

  let scoreDisplay = "";
  if (examState.mode === "standard") {
    const total10 = p1Right * 0.25 + p2Points;
    scoreDisplay = `${total10.toFixed(2).replace(".", ",")} / 10 điểm`;
  } else {
    const rawPts = p1Right * 0.25 + p2Points;
    const maxPts = p1Total * 0.25 + p2Max;
    const scaled10 = (rawPts / maxPts) * 10;
    scoreDisplay = `${scaled10.toFixed(2).replace(".", ",")} / 10 điểm`;
  }

  const banner = document.getElementById("examResultBanner");
  banner.style.display = "block";
  banner.innerHTML = `
    <div class="result-banner">
      <div style="font-size:0.9rem;font-weight:700;color:var(--text-muted)">${autoByTimeout ? "⏰ Hết giờ! Hệ thống đã tự động thu bài" : "🎉 Kết quả bài thi của bạn"}</div>
      <div class="score-big">${scoreDisplay}</div>
      <p style="color:var(--text-muted);margin-bottom:14px">
        Phần I (Nhiều lựa chọn): Đúng <strong>${p1Right}/${p1Total}</strong> câu •
        Phần II (Đúng/Sai): Đạt <strong>${p2Points.toFixed(2).replace(".", ",")}/${p2Max.toFixed(0)}</strong> điểm
      </p>
      <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
        <button class="btn btn-primary" onclick="startExam('${examState.mode}')">🔁 Thi đề mới</button>
        ${wrongIds.length > 0 ? `<button class="btn btn-secondary" onclick="reviewExamMistakes()">📕 Ôn lại ${wrongIds.length} câu làm sai</button>` : ""}
      </div>
    </div>
  `;

  examState.index = 0;
  renderExam();
}

window.reviewExamMistakes = function() {
  switchTab("practice");
  state.filter = "wrong";
  saveState();
  rebuildPracticeList(false);
};

// ======================== LOOKUP MODE ========================
function renderLookup() {
  const keyword = (document.getElementById("lookupSearch").value || "").trim().toLowerCase();
  const partF = document.getElementById("lookupPartFilter").value;
  const showAns = state.showLookupAns;

  document.getElementById("toggleShowAnsBtn").classList.toggle("active", showAns);
  document.getElementById("toggleShowAnsBtn").textContent = showAns ? "👁️ Đang hiện đáp án" : "🙈 Đang ẩn đáp án";

  const items = ALL_QUESTIONS.filter((q) => {
    if (partF !== "all" && q.part !== partF) return false;
    if (!keyword) return true;
    const numStr = `câu ${q.num}`;
    if (numStr.includes(keyword)) return true;
    if (q.part === "p1") {
      const hay = `${q.q} ${q.options.A} ${q.options.B} ${q.options.C} ${q.options.D}`.toLowerCase();
      return hay.includes(keyword);
    } else {
      const hay = `${q.passage} ${q.items.map((i) => i.text).join(" ")}`.toLowerCase();
      return hay.includes(keyword);
    }
  });

  const listEl = document.getElementById("lookupList");
  if (items.length === 0) {
    listEl.innerHTML = `<div class="empty-state">Không tìm thấy câu hỏi nào khớp với từ khóa "${keyword}".</div>`;
    return;
  }

  listEl.innerHTML = items.map((q) => {
    if (q.part === "p1") {
      const ans = getEffectiveAnsP1(q);
      return `
        <div class="review-item">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;gap:8px;flex-wrap:wrap">
            <span class="badge badge-primary">Phần I • Câu ${q.num}</span>
            <span class="badge badge-topic">${q.topic}</span>
          </div>
          ${renderPassageIfAny(q)}
          <div style="font-weight:700;margin-bottom:8px">Câu ${q.num}. ${q.q}</div>
          ${q.extraHtml || ""}
          <div>
            ${["A", "B", "C", "D"].map((l) => `
              <div class="review-opt ${showAns && l === ans ? "is-ans" : ""}">
                <strong>${l}.</strong> ${q.options[l]} ${showAns && l === ans ? " ✓" : ""}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    } else {
      return `
        <div class="review-item">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
            <span class="badge badge-primary">Phần II (Đúng - Sai) • Câu ${q.num}</span>
          </div>
          ${renderPassageIfAny(q)}
          ${q.extraHtml || ""}
          <div>
            ${q.items.map((it) => `
              <div class="review-opt ${showAns ? "is-ans" : ""}" style="${showAns && !it.ans ? "background:var(--danger-soft);border-color:var(--danger-border);color:var(--danger)" : ""}">
                <strong>${it.key})</strong> ${it.text}
                ${showAns ? `<strong style="float:right;margin-left:10px">[${it.ans ? "ĐÚNG" : "SAI"}]</strong>` : ""}
              </div>
            `).join("")}
          </div>
        </div>
      `;
    }
  }).join("");
}

// ======================== TABS & EVENTS ========================
function switchTab(tabId) {
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === tabId);
  });
  document.querySelectorAll(".view-panel").forEach((p) => {
    p.classList.toggle("active", p.id === `view-${tabId}`);
  });
  if (tabId === "practice") renderPractice();
  if (tabId === "lookup") renderLookup();
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  rebuildPracticeList(false);

  // Nav tabs
  document.querySelectorAll(".nav-tab").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  // Theme toggle
  document.getElementById("themeToggle").addEventListener("click", () => {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  });

  // Practice controls
  document.getElementById("partFilter").addEventListener("change", (e) => {
    state.filter = e.target.value;
    saveState();
    rebuildPracticeList(false);
  });

  document.getElementById("shuffleBtn").addEventListener("click", () => {
    state.shuffled = !state.shuffled;
    saveState();
    rebuildPracticeList(false);
  });

  document.getElementById("autoNextBtn").addEventListener("click", () => {
    state.autoNext = !state.autoNext;
    saveState();
    renderPractice();
  });

  document.getElementById("resetCurrentBtn").addEventListener("click", () => {
    if (!confirm("Xóa toàn bộ lịch sử trả lời để ôn tập lại từ đầu? (Các câu đã đánh dấu ⭐ vẫn được giữ lại)")) return;
    state.answers = {};
    state.checkedP2 = {};
    saveState();
    rebuildPracticeList(false);
  });

  // Exam buttons
  document.getElementById("submitExamBtn").addEventListener("click", () => finishExam(false));
  document.getElementById("exitExamBtn").addEventListener("click", () => {
    if (examState && !examState.submitted) {
      if (!confirm("Bạn đang làm bài thi, thoát ra sẽ hủy bài thi hiện tại. Tiếp tục thoát?")) return;
    }
    clearInterval(examTimerId);
    examState = null;
    document.getElementById("examActiveView").style.display = "none";
    document.getElementById("examSetupView").style.display = "block";
  });

  // Lookup controls
  document.getElementById("lookupSearch").addEventListener("input", renderLookup);
  document.getElementById("lookupPartFilter").addEventListener("change", renderLookup);
  document.getElementById("toggleShowAnsBtn").addEventListener("click", () => {
    state.showLookupAns = !state.showLookupAns;
    saveState();
    renderLookup();
  });

  // Keyboard shortcuts
  document.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

    const practiceActive = document.getElementById("view-practice").classList.contains("active");
    const examActive = document.getElementById("view-exam").classList.contains("active") && examState;

    if (practiceActive && practiceList.length > 0) {
      const q = practiceList[practiceIndex];
      if (e.key === "ArrowRight") movePractice(1);
      else if (e.key === "ArrowLeft") movePractice(-1);
      else if (q.part === "p1") {
        const keyMap = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
        const letter = keyMap[e.key.toLowerCase()];
        if (letter) selectPracticeP1(q.id, letter);
      }
    } else if (examActive) {
      const q = examState.questions[examState.index];
      if (e.key === "ArrowRight") moveExam(1);
      else if (e.key === "ArrowLeft") moveExam(-1);
      else if (!examState.submitted && q.part === "p1") {
        const keyMap = { a: "A", b: "B", c: "C", d: "D", "1": "A", "2": "B", "3": "C", "4": "D" };
        const letter = keyMap[e.key.toLowerCase()];
        if (letter) selectExamP1(q.id, letter);
      }
    }
  });
});
