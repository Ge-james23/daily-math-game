const STORAGE_KEY = "daily-math-thinking-v1";
const TWO_MINUTES = 120;

const SLOT_LABELS = {
  warmup: "第 1 题",
  main: "第 2 题",
  challenge: "第 3 题"
};

const QUESTIONS = [
  q(1, "warmup", "小明和小红一共有 124 张卡片，小红比小明多 18 张。小红有多少张？", "number", ["71"], "先用和差问题求较大的数。", "小红是较大的数，(124+18)÷2=71。", ["和差问题"], 2),
  q(1, "main", "一个数先加 36，再乘 2，结果是 146。这个数原来是多少？", "number", ["37"], "从结果倒着算，先除以 2，再减 36。", "146÷2=73，73-36=37。", ["还原问题"], 2),
  q(1, "challenge", "一串珠子按红、红、黄、蓝的顺序重复排列。第 38 颗是什么颜色？", "choice", ["A"], "每 4 颗一组，看 38 除以 4 的余数。", "38÷4=9 余 2，第 2 颗是红色。", ["周期问题"], 3, ["红色", "黄色", "蓝色", "无法确定"]),
  q(2, "warmup", "甲数是乙数的 3 倍，甲、乙两数相差 48。乙数是多少？", "number", ["24"], "甲比乙多 2 份。", "48÷(3-1)=24，乙数是 24。", ["差倍问题"], 2),
  q(2, "main", "从 1 楼走到 5 楼用了 72 秒，照这样从 1 楼走到 9 楼要多少秒？", "number", ["144"], "从 1 楼到 5 楼走了 4 层楼梯。", "每层 72÷4=18 秒，到 9 楼走 8 层，18×8=144 秒。", ["楼梯问题"], 3),
  q(2, "challenge", "□+△=31，□-△=7。□是多少？", "number", ["19"], "两个式子相加，可以得到 2 个 □。", "31+7=38，□=38÷2=19。", ["算式谜", "和差问题"], 3),
  q(3, "warmup", "果园里苹果树是梨树的 4 倍，苹果树和梨树一共有 175 棵。梨树有多少棵？", "number", ["35"], "把梨树看成 1 份，苹果树就是 4 份。", "一共 5 份，175÷5=35。", ["和倍问题"], 2),
  q(3, "main", "一条路长 96 米，两端都种树，每隔 8 米种一棵。一共要种多少棵树？", "number", ["13"], "先求有几个间隔。", "96÷8=12 个间隔，两端都种是 12+1=13 棵。", ["植树问题"], 3),
  q(3, "challenge", "用 0、2、5 三个数字可以组成多少个没有重复数字的三位数？", "number", ["4"], "百位不能是 0。", "百位可选 2 或 5。百位确定后，十位有 2 种，个位 1 种，共 2×2=4 个。", ["枚举", "数位问题"], 3),
  q(4, "warmup", "爸爸今年 38 岁，儿子今年 10 岁。几年后爸爸年龄是儿子的 3 倍？", "number", ["4"], "几年后两人的年龄都增加同样的数。", "4 年后爸爸 42 岁，儿子 14 岁，42 是 14 的 3 倍。", ["年龄问题"], 2),
  q(4, "main", "一个长方形周长是 78 厘米，长比宽多 9 厘米。长是多少厘米？", "number", ["24"], "长加宽等于周长的一半。", "长+宽=78÷2=39，长=(39+9)÷2=24。", ["图形周长", "和差问题"], 3),
  q(4, "challenge", "按规律填数：3，8，18，38，78，（ ）。", "number", ["158"], "每一项都是前一项乘 2 再加 2。", "78×2+2=158。", ["规律"], 3),
  q(5, "warmup", "小华有 76 元，小明有 20 元。两人每天都存 4 元，几天后小华的钱是小明的 3 倍？", "number", ["2"], "设几天后，再分别加上每天存的钱。", "2 天后小华 84 元，小明 28 元，84 是 28 的 3 倍。", ["倍数问题"], 3),
  q(5, "main", "一场电影 9:45 开始，播放 1 小时 35 分钟，中间没有休息。电影几点结束？", "text", ["11:20", "11点20分", "11时20分"], "先加 1 小时，再加 35 分钟。", "9:45 加 1 小时是 10:45，再加 35 分钟是 11:20。", ["经过时间"], 2),
  q(5, "challenge", "一根木料锯成 6 段，每锯一次用 4 分钟。全部锯完要多少分钟？", "number", ["20"], "锯成 6 段只需要锯 5 次。", "6 段需要 5 次，5×4=20 分钟。", ["间隔问题"], 3),
  q(6, "warmup", "一盒铅笔有 12 支，买 8 盒后拿出一些送人，剩下 59 支。送出了多少支？", "number", ["37"], "先求一共买了多少支。", "12×8=96，96-59=37。", ["还原问题", "乘法应用"], 2),
  q(6, "main", "甲、乙、丙三个数的和是 102，甲比乙多 10，丙比乙少 4。乙是多少？", "number", ["32"], "把乙看作中间量。", "甲=乙+10，丙=乙-4，三个数和是 3 个乙+6，所以乙=(102-6)÷3=32。", ["和差关系"], 3),
  q(6, "challenge", "小朋友排成方队，每行 6 人，每列 6 人。最外圈一共有多少人？", "number", ["20"], "先算四条边，再注意四个角不要重复。", "6×4-4=20 人。", ["方阵问题"], 3),
  q(7, "warmup", "有一根绳子，第一次剪去全长的一半，第二次剪去剩下的 18 米，最后还剩 12 米。这根绳子原来长多少米？", "number", ["60"], "从最后倒着算。", "第二次剪前有 18+12=30 米，这是原来的一半，所以原长 60 米。", ["还原问题", "一半问题"], 3),
  q(7, "main", "有 5 个连续奇数，它们的和是 145。最大的那个数是多少？", "number", ["33"], "连续 5 个数的平均数是中间数。", "145÷5=29，中间数是 29，最大数是 29+4=33。", ["数列", "平均数"], 3),
  q(7, "challenge", "一辆公交车上原有一些人，到站下去 17 人，又上来 24 人，现在有 46 人。车上原来有多少人？", "number", ["39"], "从现在倒着算。", "46-24+17=39。", ["还原问题"], 2),
  q(8, "warmup", "一本书，小林第一天看 12 页，以后每天比前一天多看 4 页。第 5 天看多少页？", "number", ["28"], "每天增加 4 页。", "第 5 天是 12+4×4=28 页。", ["等差规律"], 2),
  q(8, "main", "两个数的和是 108，较大的数是较小数的 2 倍多 3。较小的数是多少？", "number", ["35"], "把较小数看成 1 份。", "如果从总数中去掉多出的 3，就是 3 份，(108-3)÷3=35。", ["和倍问题"], 3),
  q(8, "challenge", "从 1 到 50 中，个位是 2 或 7 的数一共有多少个？", "number", ["10"], "可以按每 10 个数一组看。", "1-50 有 5 组十位，每组有个位 2 和 7 两个，共 5×2=10 个。", ["枚举", "数位问题"], 3),
  q(9, "warmup", "一个长方形长 16 厘米、宽 9 厘米。把两个这样的长方形拼成一个长 32 厘米、宽 9 厘米的大长方形，周长是多少厘米？", "number", ["82"], "只看拼成后大长方形的外边。", "(32+9)×2=82 厘米。", ["图形拼接", "周长"], 2),
  q(9, "main", "小明买 3 本练习本和 2 支笔共花 31 元。每本练习本 5 元，每支笔多少元？", "number", ["8"], "先算练习本花了多少钱。", "3×5=15，31-15=16，16÷2=8 元。", ["购物问题", "逆向思考"], 2),
  q(9, "challenge", "有红球和蓝球共 42 个，红球比蓝球的 2 倍少 3 个。蓝球有多少个？", "number", ["15"], "如果红球多 3 个，就正好是蓝球的 2 倍。", "42+3=45，相当于 3 份蓝球，45÷3=15。", ["和倍问题"], 3),
  q(10, "warmup", "学校组织植树，一边路长 72 米，只在一侧种树，两端都种，每隔 9 米种一棵。需要多少棵树？", "number", ["9"], "先求间隔数。", "72÷9=8 个间隔，两端都种是 8+1=9 棵。", ["植树问题"], 2),
  q(10, "main", "△×□=48，△÷□=3。△是多少？", "number", ["12"], "△ 是 □ 的 3 倍。", "□×3□=48，所以 □×□=16，□=4，△=12。", ["算式谜", "倍数关系"], 3),
  q(10, "challenge", "三人比赛跑步。小明不是第一，小刚不是第二，小亮不是第三；已知小刚比小明快。第一名是谁？", "choice", ["B"], "根据“小刚比小明快”，小明不可能在小刚前面。", "小明不是第一，小刚比小明快，所以小刚只能第一，小亮第二，小明第三。", ["逻辑推理"], 3, ["小明", "小刚", "小亮", "无法确定"]),
  q(11, "warmup", "一个数除以 6 后加 17，结果是 35。这个数是多少？", "number", ["108"], "从结果倒着算。", "35-17=18，18×6=108。", ["还原问题"], 2),
  q(11, "main", "甲、乙两袋糖共 88 颗，从甲袋拿 10 颗给乙袋后，两袋一样多。原来甲袋有多少颗？", "number", ["54"], "移动 10 颗后一样多，说明原来甲比乙多 20 颗。", "甲=(88+20)÷2=54。", ["移多补少", "和差问题"], 3),
  q(11, "challenge", "把 4 张数字卡片 1、3、5、7 排成两位数，数字不能重复，可以组成多少个大于 50 的两位数？", "number", ["6"], "大于 50，十位只能是 5 或 7。", "十位 2 种，个位剩 3 种，共 2×3=6 个。", ["枚举", "数位问题"], 3),
  q(12, "warmup", "一桶油连桶重 28 千克，用去一半油后连桶重 16 千克。桶重多少千克？", "number", ["4"], "用去的一半油重 12 千克。", "28-16=12 千克是一半油，油原来 24 千克，桶重 28-24=4 千克。", ["一半问题", "质量"], 3),
  q(12, "main", "有一列数：2，6，12，20，30，（ ）。括号里填多少？", "number", ["42"], "相邻两个数的差依次是 4、6、8、10。", "下一个差是 12，所以 30+12=42。", ["规律"], 2),
  q(12, "challenge", "一个正方形边长 12 厘米，在它一边剪去一个边长 4 厘米的小正方形缺口。新图形周长是多少厘米？", "number", ["56"], "剪去边上的缺口会多出两条 4 厘米的边。", "原周长 12×4=48，新周长 48+4×2=56。", ["图形周长", "缺口问题"], 3),
  q(13, "warmup", "甲比乙多 24，乙比丙多 12，甲、乙、丙三个数的和是 156。乙是多少？", "number", ["48"], "用乙表示甲和丙。", "甲=乙+24，丙=乙-12，所以 3 个乙+12=156，乙=(156-12)÷3=48。", ["和差关系"], 3),
  q(13, "main", "一只钟每小时快 2 分钟。早上 8:00 对准，到下午 1:00 时，这只钟显示几点几分？", "text", ["1:10", "13:10", "下午1点10分", "13点10分"], "从 8:00 到 13:00 经过 5 小时。", "每小时快 2 分钟，5 小时快 10 分钟，所以显示 1:10。", ["时间", "钟表问题"], 3),
  q(13, "challenge", "有 12 个小朋友排成一队，从左数小华第 4，从右数小明第 6。小华和小明之间有几个人？", "number", ["2"], "先求小明从左数第几。", "小明从左数是 12-6+1=7，小华第 4，中间有第 5、6 两个人。", ["排队问题"], 3),
  q(14, "warmup", "鸡和兔共有 14 只，共有 40 条腿。兔有多少只？", "number", ["6"], "假设全是鸡，再看多出来的腿。", "14 只鸡有 28 条腿，多出 12 条；每只兔比鸡多 2 条腿，12÷2=6 只兔。", ["鸡兔同笼"], 3),
  q(14, "main", "两个数的商是 4，差是 45。较大的数是多少？", "number", ["60"], "较大数是较小数的 4 倍。", "差 45 对应 3 份，较小数 45÷3=15，较大数 15×4=60。", ["差倍问题"], 3),
  q(14, "challenge", "有 8 个点排成一排，每相邻两个点之间画一条线段，一共能画几条线段？如果任意两个点都连线，一共能画几条？", "text", ["7,28", "7，28", "7和28", "7条和28条"], "相邻连线是间隔问题；任意两点连线要数配对。", "相邻连线有 8-1=7 条；任意两点连线有 8×7÷2=28 条。", ["间隔问题", "组合启蒙"], 3)
];
let state = loadState();
let view = "home";
let activeQuestionId = null;
let activeReviewId = null;
let selectedChoice = "";
let currentTool = "pen";
let drawing = false;
let activeStroke = null;
let timerId = 0;
let canvas = null;
let ctx = null;

function q(day, slot, prompt, answerType, answers, hint, explanation, tags, difficulty, choices = null) {
  return {
    id: `day${String(day).padStart(2, "0")}-${slot}`,
    day,
    slot,
    title: SLOT_LABELS[slot] || "",
    prompt,
    answerType,
    answers,
    hint,
    explanation,
    tags,
    difficulty,
    choices
  };
}

function loadState() {
  const today = dateKey(new Date());
  const fallback = {
    startDate: today,
    attempts: {},
    mistakes: {},
    hints: {},
    canvases: {}
  };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function addDays(key, days) {
  const date = new Date(`${key}T00:00:00`);
  date.setDate(date.getDate() + days);
  return dateKey(date);
}

function currentDay() {
  const start = new Date(`${state.startDate}T00:00:00`);
  const now = new Date(`${dateKey(new Date())}T00:00:00`);
  const diff = Math.floor((now - start) / 86400000) + 1;
  return Math.min(Math.max(diff, 1), 14);
}

function questionsForDay(day) {
  return QUESTIONS.filter(question => question.day === day);
}

function attemptKey(questionId) {
  return questionId;
}

function getAttempt(questionId) {
  return state.attempts[attemptKey(questionId)];
}

function getTodayQuestions() {
  return questionsForDay(currentDay());
}

function getNextQuestion() {
  return getTodayQuestions().find(question => !getAttempt(question.id));
}

function dayStatus(day) {
  const items = questionsForDay(day).map(question => getAttempt(question.id));
  if (items.some(item => !item)) return "empty";
  if (items.every(item => item.status === "correct" && !item.usedHint && !item.skipped)) return "good";
  return "warn";
}

function normalizeAnswer(value, type) {
  const text = String(value || "").trim().toLowerCase();
  if (type === "number") return text.replace(/[^\d.-]/g, "");
  return text.replace(/[\s，。,.；;:：=]/g, "");
}

function isCorrect(question, answer) {
  const normalized = normalizeAnswer(answer, question.answerType);
  return question.answers.some(item => normalizeAnswer(item, question.answerType) === normalized);
}

function markMistake(questionId, reason, status = "pending") {
  state.mistakes[questionId] = {
    questionId,
    status,
    reason,
    lastAttemptAt: new Date().toISOString()
  };
}

function render() {
  clearInterval(timerId);
  timerId = 0;
  const app = document.querySelector("#app");
  if (view === "practice") app.innerHTML = renderPractice();
  if (view === "home") app.innerHTML = renderHome();
  if (view === "mistakes") app.innerHTML = renderMistakes();
  if (view === "settings") app.innerHTML = renderSettings();
  bindEvents();
}

function renderHome() {
  const day = currentDay();
  const next = getNextQuestion();
  const completeCount = getTodayQuestions().filter(question => getAttempt(question.id)).length;
  return page(`
    <div class="topbar">
      <div class="brand">
        <h1>每日三题</h1>
        <p>第 ${day} 天 · 今日已完成 ${completeCount}/3</p>
      </div>
      <div class="nav">
        <button class="btn secondary" data-view="mistakes">错题簿</button>
        <button class="btn ghost" data-view="settings" title="设置">⚙</button>
      </div>
    </div>
    <div class="grid">
      <section class="panel">
        <h3>14 天打卡</h3>
        <div class="calendar">${renderCalendar()}</div>
      </section>
      <section class="panel">
        <h3>今日练习</h3>
        <div class="status-list">${getTodayQuestions().map(renderQuestionStatus).join("")}</div>
        <div class="actions" style="margin-top:18px">
          <button class="btn" data-start>${next ? "开始/继续今日练习" : "今日已完成"}</button>
        </div>
      </section>
    </div>
  `);
}

function renderCalendar() {
  return Array.from({ length: 14 }, (_, index) => {
    const day = index + 1;
    const status = dayStatus(day);
    const label = addDays(state.startDate, index).slice(5);
    const klass = status === "good" ? "done-good" : status === "warn" ? "done-warn" : "";
    const today = day === currentDay() ? "today" : "";
    const text = status === "good" ? "全对" : status === "warn" ? "完成" : "未完成";
    return `<div class="day ${klass} ${today}">
      <div class="day-number">${day}</div>
      <div class="day-label">${label}</div>
      <div class="day-label">${text}</div>
    </div>`;
  }).join("");
}

function renderQuestionStatus(question) {
  const attempt = getAttempt(question.id);
  let label = "未完成";
  let klass = "";
  if (attempt?.status === "correct" && !attempt.usedHint) {
    label = "正确";
    klass = "good";
  } else if (attempt) {
    label = attempt.skipped ? "跳过" : attempt.status === "correct" ? "完成" : "待复习";
    klass = attempt.status === "correct" ? "warn" : "bad";
  }
  return `<div class="status-row">
    <div>
      <strong>${question.title}</strong>
      <div class="subtle">${question.tags.join(" · ")}</div>
    </div>
    <span class="pill ${klass}">${label}</span>
  </div>`;
}

function renderPractice() {
  const question = getActiveQuestion();
  if (!question) {
    return page(`
      <div class="topbar">
        <div class="brand"><h2>今日已完成</h2><p>日历已经点亮，可以去错题簿看看。</p></div>
        <div class="nav"><button class="btn secondary" data-view="home">回首页</button></div>
      </div>
    `);
  }
  const attempt = getAttempt(question.id);
  const elapsed = getElapsedSeconds(question.id);
  const showHelp = elapsed >= TWO_MINUTES || attempt;
  const result = attempt ? renderResult(question, attempt) : "";
  return page(`
    <div class="topbar">
      <div class="brand">
        <h2>${question.title}</h2>
        <p>第 ${question.day} 天 · ${question.tags.join(" · ")}</p>
      </div>
      <div class="nav"><button class="btn secondary" data-view="home">回首页</button></div>
    </div>
    <div class="practice">
      <section class="panel question-card">
        <div class="tags">
          <span class="tag">难度 ${question.difficulty}</span>
          <span class="tag" data-timer>${formatTime(elapsed)}</span>
        </div>
        <p class="question-text">${question.prompt}</p>
        ${renderAnswerArea(question, attempt)}
        <div class="actions">
          <button class="btn" data-submit ${attempt ? "disabled" : ""}>提交批改</button>
          <button class="btn secondary" data-hint ${showHelp && !attempt ? "" : "hidden"}>提示</button>
          <button class="btn ghost" data-skip ${showHelp && !attempt ? "" : "hidden"}>跳过</button>
        </div>
        <div data-hint-box></div>
        ${result}
      </section>
      <section class="panel canvas-panel">
        <div class="canvas-toolbar">
          <button class="tool ${currentTool === "pen" ? "active" : ""}" data-tool="pen" title="黑笔">✎</button>
          <button class="tool ${currentTool === "eraser" ? "active" : ""}" data-tool="eraser" title="橡皮">⌫</button>
          <button class="tool" data-undo title="撤销">↶</button>
          <button class="tool" data-clear-board title="清空">×</button>
        </div>
        <div class="board-wrap"><canvas id="board"></canvas></div>
      </section>
    </div>
  `);
}

function renderAnswerArea(question, attempt) {
  if (question.answerType === "choice") {
    return `<div class="choices">${question.choices.map((choice, index) => {
      const value = String.fromCharCode(65 + index);
      const selected = (attempt?.answer || selectedChoice) === value ? "selected" : "";
      return `<button class="choice ${selected}" data-choice="${value}" ${attempt ? "disabled" : ""}>${value}. ${choice}</button>`;
    }).join("")}</div>`;
  }
  const type = question.answerType === "number" ? "number" : "text";
  return `<div class="answer-area">
    <input class="answer-input" data-answer type="${type}" inputmode="${type === "number" ? "numeric" : "text"}" value="${attempt?.answer || ""}" ${attempt ? "disabled" : ""} placeholder="在这里输入最终答案">
  </div>`;
}

function renderResult(question, attempt) {
  const good = attempt.status === "correct";
  const next = getNextQuestion();
  const nextButton = next
    ? `<button class="btn" data-start>下一题</button>`
    : `<button class="btn" data-view="home">完成，回首页</button>`;
  return `<div class="result ${good ? "good" : "bad"}">
    <strong>${good ? "答对了" : attempt.skipped ? "已跳过" : "再想想"}</strong>
    <p>${question.explanation}</p>
    <div class="actions">${nextButton}</div>
  </div>`;
}

function renderMistakes() {
  const mistakes = Object.values(state.mistakes);
  return page(`
    <div class="topbar">
      <div class="brand"><h2>错题簿</h2><p>做错、提示、跳过的题会留在这里。</p></div>
      <div class="nav"><button class="btn secondary" data-view="home">回首页</button></div>
    </div>
    <section class="panel">
      ${mistakes.length ? `<div class="mistake-list">${mistakes.map(renderMistake).join("")}</div>` : `<div class="empty">现在没有错题。</div>`}
    </section>
  `);
}

function renderMistake(item) {
  const question = QUESTIONS.find(qn => qn.id === item.questionId);
  if (!question) return "";
  const status = item.status === "mastered" ? "已掌握" : "待重做";
  const reason = { incorrect: "做错", hint: "使用提示", skipped: "跳过" }[item.reason] || "待复习";
  return `<div class="mistake">
    <div class="status-row">
      <div>
        <strong>第 ${question.day} 天 · ${question.title}</strong>
        <div class="subtle">${reason} · ${question.tags.join(" · ")}</div>
      </div>
      <span class="pill ${item.status === "mastered" ? "good" : "warn"}">${status}</span>
    </div>
    <div>${question.prompt}</div>
    <div class="mistake-actions">
      <button class="btn" data-review="${question.id}">重做</button>
      <button class="btn ghost" data-delete-mistake="${question.id}">删除</button>
    </div>
  </div>`;
}

function renderSettings() {
  return page(`
    <div class="topbar">
      <div class="brand"><h2>设置</h2><p>每日三题 · 14 天题库</p></div>
      <div class="nav"><button class="btn secondary" data-view="home">回首页</button></div>
    </div>
    <section class="panel">
      <h3>本地记录</h3>
      <p class="subtle">清空后会删除日历、答题记录、错题簿和画板草稿。</p>
      <button class="btn warn" data-reset>清空学习记录</button>
    </section>
  `);
}

function page(content) {
  return `<main class="shell">${content}</main>`;
}

function bindEvents() {
  document.querySelectorAll("[data-view]").forEach(button => {
    button.addEventListener("click", () => {
      view = button.dataset.view;
      activeQuestionId = null;
      activeReviewId = null;
      selectedChoice = "";
      render();
    });
  });
  document.querySelectorAll("[data-start]").forEach(button => {
    button.addEventListener("click", () => startPractice());
  });
  document.querySelectorAll("[data-choice]").forEach(button => {
    button.addEventListener("click", () => {
      selectedChoice = button.dataset.choice;
      document.querySelectorAll("[data-choice]").forEach(item => item.classList.remove("selected"));
      button.classList.add("selected");
    });
  });
  const submit = document.querySelector("[data-submit]");
  if (submit) submit.addEventListener("click", submitAnswer);
  const hint = document.querySelector("[data-hint]");
  if (hint) hint.addEventListener("click", showHint);
  const skip = document.querySelector("[data-skip]");
  if (skip) skip.addEventListener("click", skipQuestion);
  document.querySelectorAll("[data-review]").forEach(button => {
    button.addEventListener("click", () => startReview(button.dataset.review));
  });
  document.querySelectorAll("[data-delete-mistake]").forEach(button => {
    button.addEventListener("click", () => {
      delete state.mistakes[button.dataset.deleteMistake];
      saveState();
      render();
    });
  });
  const reset = document.querySelector("[data-reset]");
  if (reset) reset.addEventListener("click", resetData);
  bindCanvas();
  startTimer();
}

function startPractice() {
  const next = getNextQuestion();
  if (!next) {
    view = "home";
    render();
    return;
  }
  view = "practice";
  activeQuestionId = next.id;
  activeReviewId = null;
  selectedChoice = "";
  ensureStarted(activeQuestionId);
  saveState();
  render();
}

function startReview(questionId) {
  view = "practice";
  activeReviewId = questionId;
  activeQuestionId = questionId;
  selectedChoice = "";
  delete state.attempts[questionId];
  ensureStarted(questionId);
  saveState();
  render();
}

function getActiveQuestion() {
  if (activeReviewId) return QUESTIONS.find(question => question.id === activeReviewId);
  if (activeQuestionId) return QUESTIONS.find(question => question.id === activeQuestionId);
  const next = getNextQuestion();
  if (next) activeQuestionId = next.id;
  return next;
}

function ensureStarted(questionId) {
  if (!state.attempts[`${questionId}:timer`]) {
    state.attempts[`${questionId}:timer`] = { startedAt: Date.now() };
  }
}

function getElapsedSeconds(questionId) {
  ensureStarted(questionId);
  return Math.floor((Date.now() - state.attempts[`${questionId}:timer`].startedAt) / 1000);
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = String(seconds % 60).padStart(2, "0");
  return `${min}:${sec}`;
}

function startTimer() {
  if (view !== "practice") return;
  timerId = setInterval(() => {
    const question = getActiveQuestion();
    if (!question || getAttempt(question.id)) return;
    const elapsed = getElapsedSeconds(question.id);
    const label = document.querySelector("[data-timer]");
    if (label) label.textContent = formatTime(elapsed);
    if (elapsed >= TWO_MINUTES) {
      const hint = document.querySelector("[data-hint]");
      const skip = document.querySelector("[data-skip]");
      if (hint) hint.hidden = false;
      if (skip) skip.hidden = false;
    }
  }, 1000);
}

function submitAnswer() {
  const question = getActiveQuestion();
  if (!question) return;
  const answer = question.answerType === "choice"
    ? selectedChoice
    : document.querySelector("[data-answer]")?.value || "";
  if (!answer) {
    alert("先输入最终答案。");
    return;
  }
  const usedHint = Boolean(state.hints[question.id]);
  const correct = isCorrect(question, answer);
  state.attempts[question.id] = {
    status: correct ? "correct" : "incorrect",
    answer,
    usedHint,
    skipped: false,
    submittedAt: new Date().toISOString()
  };
  if (!correct) markMistake(question.id, "incorrect");
  if (usedHint) markMistake(question.id, "hint");
  if (activeReviewId && correct && state.mistakes[question.id]) {
    state.mistakes[question.id].status = "mastered";
    state.mistakes[question.id].lastAttemptAt = new Date().toISOString();
  }
  saveCanvas(question.id);
  saveState();
  render();
}

function showHint() {
  const question = getActiveQuestion();
  if (!question) return;
  state.hints[question.id] = true;
  markMistake(question.id, "hint");
  saveState();
  const box = document.querySelector("[data-hint-box]");
  if (box) box.innerHTML = `<div class="hint-box">${question.hint}</div>`;
}

function skipQuestion() {
  const question = getActiveQuestion();
  if (!question) return;
  state.attempts[question.id] = {
    status: "skipped",
    answer: "",
    usedHint: Boolean(state.hints[question.id]),
    skipped: true,
    submittedAt: new Date().toISOString()
  };
  markMistake(question.id, "skipped");
  saveCanvas(question.id);
  saveState();
  render();
}

function resetData() {
  if (!confirm("确定清空所有本地学习记录吗？")) return;
  state = {
    startDate: dateKey(new Date()),
    attempts: {},
    mistakes: {},
    hints: {},
    canvases: {}
  };
  saveState();
  view = "home";
  render();
}

function bindCanvas() {
  canvas = document.querySelector("#board");
  if (!canvas) return;
  ctx = canvas.getContext("2d");
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas, { once: true });
  document.querySelectorAll("[data-tool]").forEach(button => {
    button.addEventListener("click", () => {
      currentTool = button.dataset.tool;
      render();
    });
  });
  const undo = document.querySelector("[data-undo]");
  if (undo) undo.addEventListener("click", undoStroke);
  const clear = document.querySelector("[data-clear-board]");
  if (clear) clear.addEventListener("click", clearBoard);
  canvas.addEventListener("pointerdown", startStroke);
  canvas.addEventListener("pointermove", moveStroke);
  canvas.addEventListener("pointerup", endStroke);
  canvas.addEventListener("pointercancel", endStroke);
}

function resizeCanvas() {
  if (!canvas) return;
  const question = getActiveQuestion();
  const wrap = canvas.parentElement;
  const rect = wrap.getBoundingClientRect();
  canvas.width = Math.max(1, Math.floor(rect.width * devicePixelRatio));
  canvas.height = Math.max(1, Math.floor(rect.height * devicePixelRatio));
  ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
  drawStrokes(question?.id);
}

function getStrokes(questionId) {
  if (!questionId) return [];
  if (!state.canvases[questionId]) state.canvases[questionId] = [];
  return state.canvases[questionId];
}

function startStroke(event) {
  const point = canvasPoint(event);
  drawing = true;
  activeStroke = {
    tool: currentTool,
    points: [point]
  };
  canvas.setPointerCapture(event.pointerId);
}

function moveStroke(event) {
  if (!drawing || !activeStroke) return;
  activeStroke.points.push(canvasPoint(event));
  drawStrokes(getActiveQuestion()?.id, activeStroke);
}

function endStroke() {
  if (!drawing || !activeStroke) return;
  const question = getActiveQuestion();
  getStrokes(question.id).push(activeStroke);
  activeStroke = null;
  drawing = false;
  saveCanvas(question.id);
  saveState();
}

function canvasPoint(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: event.clientX - rect.left,
    y: event.clientY - rect.top
  };
}

function drawStrokes(questionId, preview = null) {
  if (!ctx || !canvas) return;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  [...getStrokes(questionId), preview].filter(Boolean).forEach(stroke => {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = stroke.tool === "eraser" ? 22 : 4;
    ctx.strokeStyle = stroke.tool === "eraser" ? "#fffdf8" : "#1f252b";
    ctx.beginPath();
    stroke.points.forEach((point, index) => {
      if (index === 0) ctx.moveTo(point.x, point.y);
      else ctx.lineTo(point.x, point.y);
    });
    ctx.stroke();
    ctx.restore();
  });
}

function saveCanvas(questionId) {
  if (!questionId) return;
  state.canvases[questionId] = getStrokes(questionId);
}

function undoStroke() {
  const question = getActiveQuestion();
  if (!question) return;
  getStrokes(question.id).pop();
  saveCanvas(question.id);
  saveState();
  drawStrokes(question.id);
}

function clearBoard() {
  const question = getActiveQuestion();
  if (!question || !confirm("确定清空这道题的画板吗？")) return;
  state.canvases[question.id] = [];
  saveState();
  drawStrokes(question.id);
}

render();









