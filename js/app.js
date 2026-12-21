/* 中国地质大学（北京）高等数学期末冲刺 · 交互逻辑
 * 纯静态前端：题库数据来自 js/bank.js，学习进度 / 错题本 / 草稿纸笔迹存 localStorage。
 */
(function () {
  'use strict';

  const R = String.raw;
  const BANK = window.QUESTION_BANK;
  const QUESTIONS = BANK.questions;
  const EXAMS = BANK.exams;
  const IS_TABLET = Boolean(window.MATH_SPRINT_TABLET);
  const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F'];
  const STORAGE_KEY = 'cugb-math-sprint-v1';
  const DAY_MS = 24 * 60 * 60 * 1000;

  const appEl = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastEl = document.getElementById('toast');
  const scratchPanel = document.getElementById('scratch-panel');
  const scratchCanvas = document.getElementById('scratch-canvas');
  const scratchWrap = document.getElementById('scratch-canvas-wrap');
  const scratchSub = document.getElementById('scratch-sub');
  const scratchStatus = document.getElementById('scratch-status');
  const scratchCtx = scratchCanvas ? scratchCanvas.getContext('2d') : null;

  let toastTimer = null;

  /* ============================================================
   * 基础工具
   * ============================================================ */
  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function todayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    }[ch]));
  }

  function escapeAttr(value) {
    return escapeHtml(value).replace(/\n/g, '&#10;');
  }

  function clamp(n, min, max) {
    return Math.min(max, Math.max(min, n));
  }

  function formatTime(totalSeconds) {
    const sec = Math.max(0, Math.floor(totalSeconds));
    return `${Math.floor(sec / 60)}:${pad2(sec % 60)}`;
  }

  function parseDateLocal(str) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(str || '')) return null;
    const parts = str.split('-').map(Number);
    return new Date(parts[0], parts[1] - 1, parts[2]);
  }

  function examCountdown(dateStr) {
    const target = parseDateLocal(dateStr);
    if (!target) return { days: null, label: '请设置期末考试日期' };
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const diff = Math.round((target.getTime() - today.getTime()) / DAY_MS);
    const md = `${target.getMonth() + 1}.${target.getDate()}`;
    let label;
    if (diff > 0) label = `距 ${md} 期末还有 ${diff} 天`;
    else if (diff === 0) label = `今天是 ${md} · 期末考试`;
    else label = `考试日期 ${md} 已过`;
    return { days: diff, label };
  }

  function toast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2300);
  }

  function typeset(root) {
    if (!window.renderMathInElement || !root) return;
    try {
      window.renderMathInElement(root, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        throwOnError: false,
        strict: 'ignore',
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'option']
      });
    } catch (err) {
      console.warn('公式渲染失败：', err);
    }
  }

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  /* ============================================================
   * 状态
   * ============================================================ */
  function freshDaily() {
    return { date: todayKey(), count: 0 };
  }

  function normalizeState(raw) {
    const base = {
      progress: {},
      wrong: {},
      scratch: {},
      settings: {
        examDate: BANK.meta.defaultExamDate,
        fingerWrite: false,
        strategy: 'balanced'
      },
      daily: freshDaily()
    };
    if (!raw || typeof raw !== 'object') return base;
    base.progress = raw.progress && typeof raw.progress === 'object' ? raw.progress : {};
    base.wrong = raw.wrong && typeof raw.wrong === 'object' ? raw.wrong : {};
    base.scratch = raw.scratch && typeof raw.scratch === 'object' ? raw.scratch : {};
    base.settings = Object.assign(base.settings, raw.settings && typeof raw.settings === 'object' ? raw.settings : {});
    if (!base.settings.examDate) base.settings.examDate = BANK.meta.defaultExamDate;
    // 旧版默认考试日期为 1 月 9 日，升级到新版默认日期（1 月 12 日）
    if (base.settings.examDate === '2027-01-09' && BANK.meta.defaultExamDate !== '2027-01-09') {
      base.settings.examDate = BANK.meta.defaultExamDate;
    }
    if (typeof base.settings.fingerWrite !== 'boolean') base.settings.fingerWrite = false;
    if (!['balanced', 'weak', 'wrong'].includes(base.settings.strategy)) base.settings.strategy = 'balanced';
    base.daily = raw.daily && raw.daily.date === todayKey()
      ? { date: raw.daily.date, count: Number(raw.daily.count) || 0 }
      : freshDaily();
    return base;
  }

  function loadState() {
    try {
      return normalizeState(JSON.parse(localStorage.getItem(STORAGE_KEY)));
    } catch (err) {
      return normalizeState(null);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (err) {
      toast('本地存储空间不足，部分数据未保存');
      return false;
    }
  }

  let state = loadState();

  const runtime = {
    session: null,
    strategy: state.settings.strategy,
    scratchOpen: false,
    scratchQid: null,
    scratchTool: 'pen',
    strokes: [],
    currentStroke: null,
    drawing: false,
    activePointerId: null,
    scratchView: { w: 0, h: 0 },
    scratchDpr: 1
  };

  /* ============================================================
   * 题库与学习记录
   * ============================================================ */
  function allQuestions() {
    return Object.values(QUESTIONS);
  }

  function getQuestion(qid) {
    return QUESTIONS[qid];
  }

  function typeLabel(type) {
    return { choice: '选择题', blank: '填空题', calc: '计算题', proof: '证明题' }[type] || '题目';
  }

  function typeGlyph(type) {
    return { choice: '选', blank: '填', calc: '算', proof: '证' }[type] || '题';
  }

  function typeDesc(type) {
    return {
      choice: '点击即判，做错自动收进错题本',
      blank: '输入答案，支持 ln2、1/(2e) 等写法',
      calc: '先自己算，再看结论与步骤',
      proof: '先写证明思路，再对照辅助函数'
    }[type] || '';
  }

  function questionsByType(type) {
    return allQuestions().filter((q) => q.type === type);
  }

  function getChapters() {
    return Array.from(new Set(allQuestions().map((q) => q.chapter)));
  }

  function wrongIds() {
    return Object.keys(state.wrong).filter((id) => QUESTIONS[id]);
  }

  function isMastered(qid) {
    const p = state.progress[qid];
    return !!(p && p.status === 'mastered');
  }

  function touchDaily() {
    const key = todayKey();
    if (!state.daily || state.daily.date !== key) state.daily = { date: key, count: 0 };
    state.daily.count += 1;
  }

  function addWrong(qid) {
    const item = state.wrong[qid] || { count: 0, at: 0 };
    item.count += 1;
    item.at = Date.now();
    state.wrong[qid] = item;
  }

  function ensureWrong(qid) {
    if (!state.wrong[qid]) state.wrong[qid] = { count: 1, at: Date.now() };
  }

  function recordAttempt(qid, outcome) {
    const p = state.progress[qid] || { attempts: 0, correct: 0, status: 'none', lastAt: 0 };
    p.attempts += 1;
    p.lastAt = Date.now();
    if (outcome === 'correct' || outcome === 'know') {
      p.correct += 1;
      p.status = 'mastered';
      delete state.wrong[qid];
    } else if (outcome === 'half') {
      p.status = 'half';
      ensureWrong(qid);
    } else if (outcome === 'unknown') {
      p.status = 'unknown';
      ensureWrong(qid);
    } else if (outcome === 'wrong') {
      p.status = 'unknown';
      addWrong(qid);
    } else {
      p.status = 'unknown';
    }
    state.progress[qid] = p;
    touchDaily();
    saveState();
  }

  function applyRate(qid, rate) {
    const p = state.progress[qid] || { attempts: 0, correct: 0, status: 'none', lastAt: 0 };
    p.status = rate === 'know' ? 'mastered' : rate;
    p.lastAt = Date.now();
    if (rate === 'know') delete state.wrong[qid];
    else ensureWrong(qid);
    state.progress[qid] = p;
    saveState();
  }

  function normalizeAnswer(value) {
    return String(value == null ? '' : value)
      .trim()
      .replace(/\s+/g, '')
      .replace(/[，,。；;]+$/g, '')
      .replace(/\\left|\\right|\\,|\\;|\\!/g, '')
      .replace(/\\dfrac|\\tfrac/g, '\\frac')
      .replace(/\\cdot|\\times/g, '*')
      .replace(/[（]/g, '(')
      .replace(/[）]/g, ')')
      .replace(/[−–—]/g, '-')
      .replace(/√/g, 'sqrt')
      .toLowerCase();
  }

  function checkBlank(accepted, value) {
    const input = normalizeAnswer(value);
    if (!input) return false;
    return (accepted || []).some((item) => normalizeAnswer(item) === input);
  }

  /* ============================================================
   * 公式翻卡
   * ============================================================ */
  const CARDS = [
    {
      title: '两个重要极限',
      body: R`$\displaystyle\lim_{x\to0}\frac{\sin x}{x}=1$<br>$\displaystyle\lim_{x\to0}(1+x)^{\frac1x}=e$<br>$\displaystyle\lim_{x\to\infty}\left(1+\frac1x\right)^x=e$`
    },
    {
      title: '等价无穷小（x→0）',
      body: R`$\sin x\sim x,\quad \tan x\sim x,\quad \arcsin x\sim x$<br>$\ln(1+x)\sim x,\quad e^x-1\sim x$<br>$1-\cos x\sim \dfrac12x^2,\quad (1+x)^a-1\sim ax$<br>$x-\sin x\sim\dfrac16x^3$`
    },
    {
      title: '变限积分求导',
      body: R`$\displaystyle\frac{\mathrm{d}}{\mathrm{d}x}\int_{\varphi(x)}^{\psi(x)}f(t)\,\mathrm{d}t=f(\psi(x))\psi'(x)-f(\varphi(x))\varphi'(x)$<br>被积函数含 $x$ 时要先提出或换元。`
    },
    {
      title: '分部积分',
      body: R`$\displaystyle\int u\,\mathrm{d}v=uv-\int v\,\mathrm{d}u$<br>常用顺序：反三角、对数、幂、三角、指数（谁容易积谁做 $v$）。`
    },
    {
      title: '对称区间上的奇偶积分',
      body: R`$\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x=0$ （$f$ 为奇函数）<br>$\displaystyle\int_{-a}^{a}f(x)\,\mathrm{d}x=2\int_0^{a}f(x)\,\mathrm{d}x$ （$f$ 为偶函数）`
    },
    {
      title: '旋转体体积（绕 x 轴）',
      body: R`$\displaystyle V_x=\pi\int_a^b[f(x)]^2\,\mathrm{d}x$<br>平面图形面积：$\displaystyle S=\int_a^b|f(x)-g(x)|\,\mathrm{d}x$。<br>曲线穿过 $x$ 轴时要分段加绝对值。`
    },
    {
      title: '参数方程求导',
      body: R`$\displaystyle\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{y'(t)}{x'(t)}$<br>$\displaystyle\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\mathrm{d}}{\mathrm{d}t}\left(\frac{y'(t)}{x'(t)}\right)\Big/\frac{\mathrm{d}x}{\mathrm{d}t}$<br>二阶导别忘再除以 $x'(t)$。`
    },
    {
      title: '隐函数求导',
      body: R`方程 $F(x,y)=0$ 两边对 $x$ 求导，把 $y$ 看作 $x$ 的函数，解出 $y'$。<br>求某点处的高阶导时，先代入该点数值再继续求导，计算量更小。`
    },
    {
      title: '泰勒展开（x→0）',
      body: R`$e^x=1+x+\dfrac{x^2}{2!}+\dfrac{x^3}{3!}+o(x^3)$<br>$\sin x=x-\dfrac{x^3}{3!}+o(x^3),\quad \cos x=1-\dfrac{x^2}{2!}+\dfrac{x^4}{4!}+o(x^4)$<br>$\ln(1+x)=x-\dfrac{x^2}{2}+\dfrac{x^3}{3}+o(x^3)$`
    },
    {
      title: '罗尔定理与拉格朗日中值定理',
      body: R`罗尔：$f$ 在 $[a,b]$ 连续、$(a,b)$ 可导、$f(a)=f(b)$，则存在 $\xi\in(a,b)$ 使 $f'(\xi)=0$。<br>拉格朗日：存在 $\xi\in(a,b)$ 使 $f(b)-f(a)=f'(\xi)(b-a)$。<br>看到 $f'(\xi)=\sin\xi\,f(\xi)$ 可构造 $g(x)=e^{\cos x}f(x)$。`
    },
    {
      title: '反常积分 p-判别',
      body: R`$\displaystyle\int_1^{+\infty}\frac{\mathrm{d}x}{x^p}$：$p>1$ 收敛，$p\le1$ 发散。<br>$\displaystyle\int_0^1\frac{\mathrm{d}x}{x^p}$：$p<1$ 收敛，$p\ge1$ 发散。<br>常用换元：$u=\ln x$，$\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$。`
    },
    {
      title: '常用不定积分',
      body: R`$\displaystyle\int\frac{\mathrm{d}x}{1+x^2}=\arctan x+C$<br>$\displaystyle\int\frac{\mathrm{d}x}{\sqrt{1-x^2}}=\arcsin x+C$<br>$\displaystyle\int\frac{\mathrm{d}x}{x}=\ln|x|+C,\quad \int e^x\,\mathrm{d}x=e^x+C$<br>$\displaystyle\int\tan x\,\mathrm{d}x=-\ln|\cos x|+C$`
    }
  ];

  /* ============================================================
   * 草稿纸（Canvas + Pointer Events）
   * ============================================================ */
  function scratchStatusText(text) {
    if (!scratchStatus) return;
    scratchStatus.textContent = text || (runtime.strokes.length ? `${runtime.strokes.length} 笔` : '');
  }

  function resizeScratchCanvas() {
    if (!scratchCanvas || !scratchCtx || !scratchWrap) return;
    const rect = scratchWrap.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 3);
    runtime.scratchView = { w: rect.width, h: rect.height };
    runtime.scratchDpr = dpr;
    scratchCanvas.width = Math.max(1, Math.round(rect.width * dpr));
    scratchCanvas.height = Math.max(1, Math.round(rect.height * dpr));
    scratchCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    redrawScratch();
  }

  function drawScratchDot(stroke, point) {
    const x = point.x * runtime.scratchView.w;
    const y = point.y * runtime.scratchView.h;
    const pressure = point.p == null ? 0.5 : point.p;
    const size = stroke.tool === 'eraser' ? 18 : (stroke.size || 3.2);
    const radius = Math.max(0.8, size * (0.55 + 0.9 * pressure) / 2);
    scratchCtx.save();
    scratchCtx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
    scratchCtx.fillStyle = stroke.tool === 'eraser' ? '#000' : (stroke.color || '#1c2b24');
    scratchCtx.beginPath();
    scratchCtx.arc(x, y, radius, 0, Math.PI * 2);
    scratchCtx.fill();
    scratchCtx.restore();
  }

  function drawScratchSegment(stroke, p0, p1) {
    const x0 = p0.x * runtime.scratchView.w;
    const y0 = p0.y * runtime.scratchView.h;
    const x1 = p1.x * runtime.scratchView.w;
    const y1 = p1.y * runtime.scratchView.h;
    const pressure = ((p0.p == null ? 0.5 : p0.p) + (p1.p == null ? 0.5 : p1.p)) / 2;
    const size = stroke.tool === 'eraser' ? 18 : (stroke.size || 3.2);
    scratchCtx.save();
    scratchCtx.globalCompositeOperation = stroke.tool === 'eraser' ? 'destination-out' : 'source-over';
    scratchCtx.strokeStyle = stroke.tool === 'eraser' ? '#000' : (stroke.color || '#1c2b24');
    scratchCtx.lineWidth = Math.max(0.8, size * (0.55 + 0.9 * pressure));
    scratchCtx.lineCap = 'round';
    scratchCtx.lineJoin = 'round';
    scratchCtx.beginPath();
    scratchCtx.moveTo(x0, y0);
    scratchCtx.lineTo(x1, y1);
    scratchCtx.stroke();
    scratchCtx.restore();
  }

  function drawScratchStroke(stroke) {
    if (!stroke || !Array.isArray(stroke.points) || !stroke.points.length) return;
    if (stroke.points.length === 1) {
      drawScratchDot(stroke, stroke.points[0]);
      return;
    }
    for (let i = 0; i < stroke.points.length - 1; i++) {
      drawScratchSegment(stroke, stroke.points[i], stroke.points[i + 1]);
    }
  }

  function redrawScratch() {
    if (!scratchCtx) return;
    scratchCtx.clearRect(0, 0, runtime.scratchView.w, runtime.scratchView.h);
    runtime.strokes.forEach(drawScratchStroke);
  }

  function scratchPoint(event) {
    const rect = scratchCanvas.getBoundingClientRect();
    const x = rect.width ? (event.clientX - rect.left) / rect.width : 0;
    const y = rect.height ? (event.clientY - rect.top) / rect.height : 0;
    const pressure = event.pressure && event.pressure > 0 ? event.pressure : 0.5;
    return { x: clamp(x, 0, 1), y: clamp(y, 0, 1), p: pressure };
  }

  function saveScratch() {
    if (!runtime.scratchQid) return;
    if (runtime.strokes.length) state.scratch[runtime.scratchQid] = runtime.strokes;
    else delete state.scratch[runtime.scratchQid];
    const ok = saveState();
    scratchStatusText(ok ? '已保存' : '');
  }

  function setScratchTool(tool) {
    runtime.scratchTool = tool === 'eraser' ? 'eraser' : 'pen';
    document.querySelectorAll('.scratch-tools [data-action="scratch-tool"]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tool === runtime.scratchTool);
    });
  }

  function syncScratchToggleButton() {
    document.querySelectorAll('.scratch-toggle').forEach((btn) => {
      btn.classList.toggle('open', runtime.scratchOpen);
    });
  }

  function openScratch() {
    if (!runtime.scratchQid) {
      toast('进入做题页后可以打开草稿纸');
      return;
    }
    runtime.scratchOpen = true;
    if (scratchPanel) {
      scratchPanel.classList.add('open');
      scratchPanel.setAttribute('aria-hidden', 'false');
    }
    document.body.classList.add('scratch-open');
    syncScratchToggleButton();
    resizeScratchCanvas();
    requestAnimationFrame(resizeScratchCanvas);
  }

  function closeScratch() {
    runtime.scratchOpen = false;
    if (scratchPanel) {
      scratchPanel.classList.remove('open');
      scratchPanel.setAttribute('aria-hidden', 'true');
    }
    document.body.classList.remove('scratch-open');
    syncScratchToggleButton();
  }

  function toggleScratch() {
    if (runtime.scratchOpen) closeScratch();
    else openScratch();
  }

  function undoScratch() {
    if (!runtime.strokes.length) return;
    runtime.strokes.pop();
    saveScratch();
    redrawScratch();
  }

  function clearScratch() {
    if (!runtime.strokes.length) return;
    if (!window.confirm('清空本题草稿？')) return;
    runtime.strokes = [];
    runtime.currentStroke = null;
    saveScratch();
    redrawScratch();
    toast('已清空本题草稿');
  }

  function syncScratch(qid) {
    if (!qid) {
      runtime.scratchQid = null;
      runtime.strokes = [];
      runtime.currentStroke = null;
      runtime.drawing = false;
      if (runtime.scratchOpen) closeScratch();
      return;
    }
    const changed = runtime.scratchQid !== qid;
    runtime.scratchQid = qid;
    const q = getQuestion(qid);
    if (scratchSub) scratchSub.textContent = q ? `第 ${q.no} 题 · ${typeLabel(q.type)}` : '当前题目';
    if (changed) {
      runtime.strokes = Array.isArray(state.scratch[qid]) ? state.scratch[qid] : [];
      runtime.currentStroke = null;
      runtime.drawing = false;
      runtime.activePointerId = null;
      scratchStatusText(runtime.strokes.length ? `${runtime.strokes.length} 笔` : '');
      if (runtime.scratchOpen) resizeScratchCanvas();
      if (IS_TABLET && !runtime.scratchOpen) openScratch();
    }
  }

  function bindScratchCanvas() {
    if (!scratchCanvas) return;

    scratchCanvas.addEventListener('pointerdown', (event) => {
      if (!runtime.scratchOpen || !runtime.scratchQid) return;
      if (event.pointerType === 'touch' && !state.settings.fingerWrite) return;
      if (event.pointerType === 'mouse' && event.button !== 0) return;
      if (runtime.drawing) return;
      event.preventDefault();
      try { scratchCanvas.setPointerCapture(event.pointerId); } catch (err) { /* ignore */ }
      runtime.activePointerId = event.pointerId;
      runtime.drawing = true;
      const point = scratchPoint(event);
      const stroke = runtime.scratchTool === 'eraser'
        ? { tool: 'eraser', size: 18, points: [point] }
        : { tool: 'pen', color: '#1c2b24', size: 3.2, points: [point] };
      runtime.strokes.push(stroke);
      runtime.currentStroke = stroke;
      drawScratchDot(stroke, point);
    });

    scratchCanvas.addEventListener('pointermove', (event) => {
      if (!runtime.drawing || event.pointerId !== runtime.activePointerId || !runtime.currentStroke) return;
      event.preventDefault();
      const events = typeof event.getCoalescedEvents === 'function' ? event.getCoalescedEvents() : [];
      const list = events.length ? events : [event];
      const stroke = runtime.currentStroke;
      list.forEach((ev) => {
        const point = scratchPoint(ev);
        const prev = stroke.points[stroke.points.length - 1];
        stroke.points.push(point);
        if (prev) drawScratchSegment(stroke, prev, point);
        else drawScratchDot(stroke, point);
      });
    });

    const finishStroke = (event) => {
      if (!runtime.drawing) return;
      if (event && event.pointerId !== undefined && event.pointerId !== runtime.activePointerId) return;
      if (event) event.preventDefault();
      runtime.drawing = false;
      runtime.activePointerId = null;
      runtime.currentStroke = null;
      try { scratchCanvas.releasePointerCapture(event.pointerId); } catch (err) { /* ignore */ }
      saveScratch();
    };
    scratchCanvas.addEventListener('pointerup', finishStroke);
    scratchCanvas.addEventListener('pointercancel', finishStroke);

    if (window.ResizeObserver && scratchWrap) {
      const observer = new ResizeObserver(() => {
        if (runtime.scratchOpen) resizeScratchCanvas();
      });
      observer.observe(scratchWrap);
    }
    window.addEventListener('resize', () => {
      if (runtime.scratchOpen) resizeScratchCanvas();
    });
  }

  /* ============================================================
   * 题目作答状态
   * ============================================================ */
  function ensureAnswer(session, idx) {
    let ans = session.answers[idx];
    if (!ans) {
      const q = getQuestion(session.qids[idx]);
      ans = {
        selected: null,
        blanks: q && q.type === 'blank' && Array.isArray(q.blanks) ? q.blanks.map(() => '') : [],
        submitted: false,
        correct: null,
        showSolution: false,
        rate: null,
        reflowScheduled: false,
        blankResults: null
      };
      session.answers[idx] = ans;
    }
    return ans;
  }

  function countSubmitted(session) {
    let count = 0;
    Object.keys(session.answers).forEach((key) => {
      const ans = session.answers[key];
      if (ans && ans.submitted) count += 1;
    });
    return count;
  }

  function countCorrect(session) {
    let count = 0;
    Object.keys(session.answers).forEach((key) => {
      const ans = session.answers[key];
      if (ans && ans.submitted && ans.correct) count += 1;
    });
    return count;
  }

  function objectiveAnswered(q, ans) {
    if (!q || !ans) return false;
    if (q.type === 'choice') return ans.selected != null;
    if (q.type === 'blank') {
      return Array.isArray(ans.blanks) && ans.blanks.some((v) => String(v).trim() !== '');
    }
    return false;
  }

  function isObjectiveCorrect(q, ans) {
    if (!q || !ans) return false;
    if (q.type === 'choice') {
      return ans.selected != null && LETTERS[ans.selected] === q.answer;
    }
    if (q.type === 'blank') {
      return (q.blanks || []).every((blank, i) => checkBlank(blank.accepted, (ans.blanks && ans.blanks[i]) || ''));
    }
    return false;
  }

  function countExamAnswered(session) {
    let count = 0;
    session.qids.forEach((qid, idx) => {
      const q = getQuestion(qid);
      const ans = session.answers[idx];
      if (objectiveAnswered(q, ans)) count += 1;
    });
    return count;
  }

  function scheduleReflow(session, idx, qid) {
    if (!session.reflow || session.mode !== 'practice') return;
    const ans = ensureAnswer(session, idx);
    if (ans.reflowScheduled) return;
    ans.reflowScheduled = true;
    const insertAt = Math.min(session.qids.length, idx + 4);
    const newAnswers = {};
    Object.keys(session.answers).forEach((key) => {
      const oldIdx = Number(key);
      const nextIdx = oldIdx >= insertAt ? oldIdx + 1 : oldIdx;
      newAnswers[nextIdx] = session.answers[key];
    });
    session.answers = newAnswers;
    session.qids.splice(insertAt, 0, qid);
  }

  /* ============================================================
   * 做题会话
   * ============================================================ */
  function makeSession(options) {
    return {
      key: options.key,
      title: options.title,
      sub: options.sub,
      qids: options.qids.slice(),
      originalQids: options.qids.slice(),
      idx: 0,
      answers: {},
      mode: options.mode || 'practice',
      reflow: !!options.reflow,
      examId: options.examId || null,
      durationSec: options.durationSec || 0,
      startedAt: Date.now(),
      finished: false,
      submitted: false,
      timerHandle: null
    };
  }

  function destroySession() {
    const s = runtime.session;
    if (s && s.timerHandle) {
      clearInterval(s.timerHandle);
      s.timerHandle = null;
    }
    runtime.session = null;
  }

  function buildPractice(params) {
    let qids = [];
    let title = '刷题';
    let reflow = true;

    const idsParam = params.get('ids');
    const wrong = params.has('wrong');
    const weak = params.has('weak');
    const type = params.get('type');
    const chapter = params.get('chapter');
    const examId = params.get('exam');
    const all = params.has('all');

    if (idsParam) {
      qids = idsParam.split(',').map((s) => s.trim()).filter((id) => QUESTIONS[id]);
      title = qids.length === 1 ? '单题回顾' : '专项回顾';
      reflow = false;
    } else if (wrong) {
      qids = wrongIds().sort((a, b) => ((state.wrong[b] && state.wrong[b].at) || 0) - ((state.wrong[a] && state.wrong[a].at) || 0));
      title = '错题重做';
    } else if (weak) {
      qids = allQuestions().filter((q) => !isMastered(q.id)).map((q) => q.id);
      title = '只刷没标会';
    } else if (type) {
      qids = questionsByType(type).map((q) => q.id);
      title = `${typeLabel(type)}专项`;
    } else if (chapter) {
      qids = allQuestions().filter((q) => q.chapter === chapter).map((q) => q.id);
      title = `${chapter}专项`;
    } else if (examId) {
      const exam = EXAMS.find((item) => item.id === examId);
      if (exam) {
        qids = exam.sections.flatMap((section) => section.qids).filter((id) => QUESTIONS[id]);
        title = `${exam.short || exam.name} · 顺序练习`;
      }
    } else if (all) {
      qids = allQuestions().map((q) => q.id);
      title = '全部题目';
      reflow = true;
    }

    return {
      qids,
      title,
      sub: `共 ${qids.length} 题`,
      reflow
    };
  }

  function practiceKey(params) {
    const keys = ['all', 'type', 'chapter', 'wrong', 'weak', 'exam', 'ids'];
    return 'p:' + keys.map((key) => `${key}=${params.get(key) || ''}`).join('&');
  }

  function makeExamSession(exam) {
    const qids = exam.sections.flatMap((section) => section.qids).filter((id) => QUESTIONS[id]);
    return makeSession({
      key: `e:${exam.id}`,
      title: exam.name,
      sub: `模考 · ${exam.duration} 分钟 · ${qids.length} 题`,
      qids,
      mode: 'exam',
      reflow: false,
      examId: exam.id,
      durationSec: exam.duration * 60
    });
  }

  function currentQid() {
    const s = runtime.session;
    return s && !s.finished ? s.qids[s.idx] : null;
  }

  function remainingSeconds(session) {
    return Math.max(0, Math.floor(session.durationSec - (Date.now() - session.startedAt) / 1000));
  }

  function startSessionTimer() {
    const s = runtime.session;
    if (!s || s.mode !== 'exam' || s.finished) return;
    if (s.timerHandle) {
      clearInterval(s.timerHandle);
      s.timerHandle = null;
    }
    s.timerHandle = setInterval(() => {
      const left = remainingSeconds(s);
      const el = document.getElementById('session-timer');
      if (el) {
        el.textContent = `⏱ ${formatTime(left)}`;
        el.classList.toggle('urgent', left <= 300);
      }
      if (left <= 0) {
        if (s.timerHandle) {
          clearInterval(s.timerHandle);
          s.timerHandle = null;
        }
        finishExam(true);
      }
    }, 250);
  }

  /* ============================================================
   * 通用页面片段
   * ============================================================ */
  function pageTopHTML(title, sub, target, label) {
    return `<div class="session-top">
      <button type="button" class="icon-btn" data-action="leave-session" data-target="${target}" aria-label="${escapeAttr(label)}">←</button>
      <div class="session-heading">
        <h1 class="session-title">${escapeHtml(title)}</h1>
        <div class="session-sub">${escapeHtml(sub)}</div>
      </div>
    </div>`;
  }

  function headerHTML(active) {
    const info = examCountdown(state.settings.examDate);
    const navs = [
      ['home', '冲刺台', '🏠'],
      ['papers', '试卷', '📄'],
      ['cards', '翻卡', '🃏'],
      ['practice', '刷题', '✏️'],
      ['wrong', '错题', '📕']
    ];
    const navHTML = navs.map(([key, label, icon]) => `<button type="button" class="nav-item ${active === key ? 'active' : ''}" data-nav="${key}" ${active === key ? 'aria-current="page"' : ''}><span class="nav-ico">${icon}</span>${label}</button>`).join('');
    return `<header class="topbar">
      <div class="topbar-row">
        <div class="brand-logo" aria-hidden="true">数</div>
        <div class="brand-text">
          <div class="brand-title">高等数学期末冲刺<small>${escapeHtml(BANK.meta.school)}${IS_TABLET ? ' · 平板版' : ''}</small></div>
          <div class="brand-sub">${escapeHtml(info.label)}</div>
        </div>
        <button type="button" class="icon-btn version-btn" data-action="switch-version" aria-label="${IS_TABLET ? '切换到标准版' : '切换到平板版'}" title="${IS_TABLET ? '切换到标准版' : '切换到平板版'}">${IS_TABLET ? '🖥️' : '📱'}</button>
        <button type="button" class="icon-btn" data-action="open-help" aria-label="使用说明" title="使用说明">❓</button>
        <button type="button" class="icon-btn" data-action="open-settings" aria-label="设置" title="设置">⚙️</button>
      </div>
      <nav class="nav" aria-label="主导航">${navHTML}</nav>
    </header>`;
  }

  function paperCardHTML(exam) {
    const qids = exam.sections.flatMap((section) => section.qids).filter((id) => QUESTIONS[id]);
    return `<div class="paper-card">
      <h3 class="paper-name">${escapeHtml(exam.name)}</h3>
      <p class="paper-desc">${escapeHtml(exam.desc || '')}</p>
      <div class="paper-meta">
        <span class="pill">${qids.length} 题</span>
        <span class="pill gold">${exam.duration} 分钟</span>
        ${exam.sections.map((section) => `<span class="pill gray">${escapeHtml(section.title)}</span>`).join('')}
      </div>
      <div class="paper-actions">
        <button type="button" class="btn btn-primary" data-action="start-exam" data-exam-id="${escapeAttr(exam.id)}">开始模考</button>
        <button type="button" class="btn btn-ghost" data-action="practice-exam" data-exam-id="${escapeAttr(exam.id)}">顺序练习</button>
      </div>
    </div>`;
  }

  function typeCardHTML(type) {
    const qs = questionsByType(type);
    const mastered = qs.filter((q) => isMastered(q.id)).length;
    const pct = qs.length ? Math.round((mastered / qs.length) * 100) : 0;
    return `<button type="button" class="type-card" data-action="start-type" data-type="${type}">
      <span class="type-glyph t-${type}">${typeGlyph(type)}</span>
      <span class="type-main">
        <span class="type-top">
          <span class="type-name">${typeLabel(type)}</span>
          <span class="type-count">${qs.length} 题</span>
        </span>
        <span class="type-desc">${typeDesc(type)}</span>
        <span class="type-bar"><span style="width:${pct}%"></span></span>
        <span class="type-meta"><span>已标会 ${mastered}/${qs.length} 题 (${pct}%)</span><span>点击专项突破 →</span></span>
      </span>
    </button>`;
  }

  function chapterChipsHTML() {
    return `<div class="chapter-grid">${getChapters().map((chapter) => {
      const count = allQuestions().filter((q) => q.chapter === chapter).length;
      return `<button type="button" class="chapter-chip" data-action="start-chapter" data-chapter="${escapeAttr(chapter)}">${escapeHtml(chapter)} <em>${count}</em></button>`;
    }).join('')}</div>`;
  }

  function questionMetaHTML(q) {
    return `<div class="q-meta">
      <span class="q-no">第 ${q.no} 题</span>
      <span class="q-badge ${q.type}">${typeLabel(q.type)}</span>
      <span class="q-badge chapter">${escapeHtml(q.chapter)}</span>
      ${q.knowledge ? `<span class="q-badge diff">${escapeHtml(q.knowledge)}</span>` : ''}
    </div>`;
  }

  function solutionHTML(q) {
    let conclusion = '';
    if (q.type === 'choice') {
      const idx = LETTERS.indexOf(q.answer);
      conclusion = `正确答案：<strong>${escapeHtml(q.answer)}</strong>${idx >= 0 && q.options[idx] ? ` · ${q.options[idx]}` : ''}`;
    } else if (q.type === 'blank') {
      conclusion = '答案：' + (q.blanks || []).map((blank) => `${escapeHtml(blank.label || '')} $${blank.display}$`).join('；');
    } else {
      conclusion = q.conclusion || '';
    }
    const steps = Array.isArray(q.steps) && q.steps.length
      ? `<ol class="steps">${q.steps.map((step) => `<li>${step}</li>`).join('')}</ol>`
      : '';
    return `<div class="solution">
      <div class="solution-title">📖 解析</div>
      ${conclusion ? `<div class="conclusion-box">${conclusion}</div>` : ''}
      ${steps}
      ${q.explanation ? `<div class="explanation-box">${q.explanation}</div>` : ''}
      ${q.tip ? `<div class="tip-box">💡 ${q.tip}</div>` : ''}
    </div>`;
  }

  function selfRateHTML(ans) {
    return `<div class="self-rate">
      <div class="self-rate-label">这道题你掌握得怎么样？</div>
      <div class="rate-btns">
        <button type="button" class="rate-btn ${ans.rate === 'know' ? 'selected' : ''}" data-action="self-rate" data-rate="know">✅ 会了</button>
        <button type="button" class="rate-btn ${ans.rate === 'half' ? 'selected' : ''}" data-action="self-rate" data-rate="half">🤔 半会</button>
        <button type="button" class="rate-btn ${ans.rate === 'unknown' ? 'selected' : ''}" data-action="self-rate" data-rate="unknown">❌ 不会</button>
      </div>
    </div>`;
  }

  function answerBannerHTML(q, ans) {
    if (q.type === 'choice') {
      const ok = !!ans.correct;
      return `<div class="answer-banner ${ok ? 'ok' : 'bad'}">
        <span>${ok ? '✅' : '❌'}</span>
        <span class="b-main">${ok ? '回答正确！' : '回答错误。'}正确答案：<strong>${escapeHtml(q.answer)}</strong></span>
      </div>`;
    }
    if (q.type === 'blank') {
      const ok = !!ans.correct;
      const got = (ans.blankResults || []).filter(Boolean).length;
      return `<div class="answer-banner ${ok ? 'ok' : 'bad'}">
        <span>${ok ? '✅' : '❌'}</span>
        <span class="b-main">${ok ? '回答正确！' : `答对 ${got} / ${(q.blanks || []).length} 空，再检查一下。`}正确答案见解析。</span>
      </div>`;
    }
    return '';
  }

  /* ============================================================
   * 首页 / 刷题 / 试卷 / 翻卡 / 错题
   * ============================================================ */
  function renderHome() {
    const total = allQuestions().length;
    const mastered = allQuestions().filter((q) => isMastered(q.id)).length;
    const wrong = wrongIds().length;
    const pct = total ? Math.round((mastered / total) * 100) : 0;
    const strategy = state.settings.strategy || 'balanced';
    const today = state.daily ? state.daily.count : 0;

    const strategyButton = (key, icon, name, desc) => `<button type="button" class="strategy-btn ${strategy === key ? 'active' : ''}" data-action="select-strategy" data-strategy="${key}">
      <span class="s-ico">${icon}</span>
      <span class="s-text"><span class="s-name">${name}</span><span class="s-desc">${desc}</span></span>
      <span class="s-check">✓</span>
    </button>`;

    return `<section class="hero-card">
      <div class="hero-inner">
        <p class="hero-kicker">${escapeHtml(BANK.meta.school)} · ${escapeHtml(BANK.meta.subject)}期末冲刺</p>
        <div class="hero-main">
          <span class="hero-figure">${mastered} <small>/ ${total} 题</small></span>
          <span class="hero-label">已标会题目</span>
        </div>
        <div class="hero-chips">
          <span class="chip">今日已刷 ${today}</span>
          <span class="chip">错题本 ${wrong}</span>
        </div>
        <div class="hero-progress"><span style="width:${pct}%"></span></div>
        <div class="hero-foot">
          <span class="hero-foot-text">共 ${EXAMS.length} 套真题 · 错题间隔 3 题回流</span>
          <button type="button" class="hero-link" data-action="start-wrong-practice">只刷错题 →</button>
        </div>
      </div>
    </section>

    <div class="card smart-card">
      <div class="smart-top">
        <div class="smart-copy">
          <h2 class="smart-title">智能开刷策略</h2>
          <p class="smart-desc">按本部全卷结构均衡抽题，错题答错后间隔 3 题自动回流。</p>
        </div>
        <button type="button" class="btn btn-primary" data-action="smart-start">▶ 智能开刷</button>
      </div>
      <div class="strategy-list">
        ${strategyButton('balanced', '⚖️', '均衡冲刺', '选择题 / 填空题 / 计算题 / 证明题全类型')}
        ${strategyButton('weak', '⚡', '只刷没标会', '跳过已经标为“会了”的题目')}
        ${strategyButton('wrong', '📕', '错题重做', wrong ? `当前错题本有 ${wrong} 题` : '错题本暂时是空的')}
      </div>
    </div>

    <div class="section-head">
      <h2 class="section-title">按题型专项突破</h2>
      <span class="section-sub">点击任意题型直接开刷</span>
    </div>
    <div class="type-list">
      ${['choice', 'blank', 'calc', 'proof'].map(typeCardHTML).join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">按章节刷题</h2>
      <span class="section-sub">定位薄弱章节</span>
    </div>
    ${chapterChipsHTML()}

    <div class="section-head">
      <h2 class="section-title">整套试卷</h2>
      <button type="button" class="btn btn-ghost btn-sm" data-nav="papers">全部试卷 →</button>
    </div>
    ${EXAMS.slice(0, 2).map(paperCardHTML).join('') || '<div class="empty"><div class="empty-ico">📄</div><p>题库还没有试卷，请先把题目数据加入 js/bank.js。</p></div>'}
  `;
  }

  function renderPracticeHome() {
    const total = allQuestions().length;
    const mastered = allQuestions().filter((q) => isMastered(q.id)).length;
    const wrong = wrongIds().length;
    return `<div class="section-head">
      <h2 class="section-title">刷题</h2>
      <span class="section-sub">按题型、章节或掌握情况开刷</span>
    </div>

    <div class="paper-card">
      <h3 class="paper-name">全部题目</h3>
      <p class="paper-desc">选择任意题型专项突破，或者从全部题目开始，错题会在 3 题后自动回流。</p>
      <div class="paper-meta">
        <span class="pill">${total} 题</span>
        <span class="pill gold">已标会 ${mastered}</span>
        <span class="pill gray">错题 ${wrong}</span>
      </div>
      <div class="paper-actions">
        <button type="button" class="btn btn-primary" data-action="start-all">从全部题目开始</button>
        <button type="button" class="btn btn-ghost" data-action="start-weak">只刷没标会</button>
      </div>
    </div>

    <div class="section-head">
      <h2 class="section-title">按题型专项</h2>
      <span class="section-sub">点击任意题型直接开刷</span>
    </div>
    <div class="type-list">
      ${['choice', 'blank', 'calc', 'proof'].map(typeCardHTML).join('')}
    </div>

    <div class="section-head">
      <h2 class="section-title">按章节刷题</h2>
      <span class="section-sub">定位薄弱章节</span>
    </div>
    ${chapterChipsHTML()}
  `;
  }

  function renderPapers() {
    return `<div class="section-head">
      <h2 class="section-title">整套试卷</h2>
      <span class="section-sub">按原卷顺序模考，或顺序练习</span>
    </div>
    ${EXAMS.map(paperCardHTML).join('')}
    <div class="card">
      <p class="paper-desc">模考按原卷顺序计时，交卷后逐题查看答案与解析；不按分值计分，主观题对照解析自评。错题会自动收进错题本。</p>
    </div>`;
  }

  function renderCards() {
    return `<div class="section-head">
      <h2 class="section-title">公式翻卡</h2>
      <span class="section-sub">点击卡片翻面，随时默写一遍</span>
    </div>
    <div class="card-grid">
      ${CARDS.map((card, i) => `<div class="flip-card" data-action="flip-card" role="button" tabindex="0" aria-label="翻转公式卡：${escapeAttr(card.title)}">
        <div class="flip-inner">
          <div class="flip-face flip-front">
            <span class="f-kicker">公式 ${i + 1}</span>
            <div class="f-title">${card.title}</div>
            <span class="f-hint">点击卡片查看公式</span>
          </div>
          <div class="flip-face flip-back">
            <div class="b-title">公式 ${i + 1} · 点击翻回</div>
            <div class="b-body">${card.body}</div>
            <div class="b-foot">先默写，再翻面对照</div>
          </div>
        </div>
      </div>`).join('')}
    </div>`;
  }

  function renderWrong() {
    const ids = wrongIds().sort((a, b) => ((state.wrong[b] && state.wrong[b].at) || 0) - ((state.wrong[a] && state.wrong[a].at) || 0));
    if (!ids.length) {
      return `<div class="section-head">
        <h2 class="section-title">错题本</h2>
        <span class="section-sub">做错的题会自动收进来</span>
      </div>
      <div class="empty">
        <div class="empty-ico">📕</div>
        <p><strong>错题本还是空的</strong></p>
        <p>去做题吧，答错或标为“半会 / 不会”的题会收在这里。</p>
      </div>`;
    }
    return `<div class="section-head">
      <h2 class="section-title">错题本</h2>
      <button type="button" class="btn btn-primary btn-sm" data-action="start-wrong-practice">只刷错题 →</button>
    </div>
    <p class="paper-desc">共 ${ids.length} 题 · 点击题目重做；标为“会了”后自动移出错题本。</p>
    <div class="wrong-list">
      ${ids.map((id) => {
        const q = getQuestion(id);
        const item = state.wrong[id] || { count: 1 };
        return `<div class="wrong-item" data-action="wrong-review" data-qid="${escapeAttr(id)}" role="button" tabindex="0" aria-label="重做第 ${q.no} 题">
          <div class="wrong-no">${q.no}</div>
          <div class="wrong-main">
            <p class="wrong-stem">${q.stem}</p>
            <div class="wrong-meta">
              <span class="q-badge ${q.type}">${typeLabel(q.type)}</span>
              <span class="q-badge chapter">${escapeHtml(q.chapter)}</span>
              <span class="q-badge diff">错 ${item.count || 1} 次</span>
            </div>
          </div>
          <button type="button" class="wrong-remove" data-action="wrong-remove" data-qid="${escapeAttr(id)}">移除</button>
        </div>`;
      }).join('')}
    </div>`;
  }

  function renderEmpty(title, desc, nav, label) {
    return `<div class="empty">
      <div class="empty-ico">📭</div>
      <p><strong>${escapeHtml(title)}</strong></p>
      <p>${escapeHtml(desc)}</p>
      <p><button type="button" class="btn btn-ghost btn-sm" data-nav="${escapeAttr(nav)}">${escapeHtml(label)}</button></p>
    </div>`;
  }

  /* ============================================================
   * 做题页
   * ============================================================ */
  function sessionTopHTML(s) {
    const isExam = s.mode === 'exam';
    const left = isExam ? remainingSeconds(s) : 0;
    const timer = isExam
      ? `<span class="timer ${left <= 300 ? 'urgent' : ''}" id="session-timer">⏱ ${formatTime(left)}</span>`
      : '';
    const target = isExam ? 'papers' : 'home';
    const label = isExam ? '返回试卷' : '返回冲刺台';
    return `<div class="session-top">
      <button type="button" class="icon-btn" data-action="leave-session" data-target="${target}" aria-label="${label}">←</button>
      <div class="session-heading">
        <h1 class="session-title">${escapeHtml(s.title)}</h1>
        <div class="session-sub">${escapeHtml(s.sub)}</div>
      </div>
      <div class="session-top-right">
        ${timer}
        <button type="button" class="scratch-toggle ${runtime.scratchOpen ? 'open' : ''}" data-action="toggle-scratch">✏️ 草稿纸</button>
      </div>
    </div>`;
  }

  function optionsHTML(q, ans, isExam) {
    const correctIdx = LETTERS.indexOf(q.answer);
    return `<div class="options">${q.options.map((opt, i) => {
      const letter = LETTERS[i] || String(i + 1);
      let cls = '';
      let disabled = false;
      if (isExam) {
        if (ans.selected === i) cls = 'selected';
      } else if (ans.submitted) {
        disabled = true;
        if (i === correctIdx) cls = 'correct';
        else if (ans.selected === i) cls = 'wrong';
        else cls = 'dim';
      } else if (ans.selected === i) {
        cls = 'selected';
      }
      return `<button type="button" class="opt ${cls}" data-action="choose-option" data-index="${i}" ${disabled ? 'disabled' : ''}>
        <span class="opt-letter">${letter}</span>
        <span class="opt-text">${opt}</span>
      </button>`;
    }).join('')}</div>`;
  }

  function blanksHTML(q, ans, isExam) {
    const submitted = !isExam && ans.submitted;
    const values = Array.isArray(ans.blanks) ? ans.blanks : [];
    const rows = (q.blanks || []).map((blank, i) => {
      const value = values[i] == null ? '' : values[i];
      let inputCls = '';
      let mark = '';
      if (submitted) {
        const ok = !!(ans.blankResults && ans.blankResults[i]);
        inputCls = ok ? 'ok' : 'bad';
        mark = `<span class="blank-mark ${ok ? 'ok' : 'bad'}">${ok ? '✓' : '✗'}</span>`;
      }
      return `<div class="blank-row">
        <label class="blank-label" for="blank-input-${i}">${escapeHtml(blank.label || `第 ${i + 1} 空`)}</label>
        <input id="blank-input-${i}" class="blank-input ${inputCls}" data-blank-index="${i}" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="输入答案" value="${escapeAttr(value)}" ${submitted ? 'disabled' : ''}>
        ${blank.unit ? `<span class="blank-unit">${escapeHtml(blank.unit)}</span>` : ''}
        ${mark}
      </div>`;
    }).join('');
    const action = isExam
      ? '<div class="submit-row"><span class="blank-help">考试中先填写，交卷后统一核对</span></div>'
      : `<div class="submit-row">
          ${submitted ? '' : '<button type="button" class="btn btn-primary btn-sm" data-action="submit-blanks">提交答案</button>'}
          <span class="blank-help">可输入 ln2、1/(2e)、(8√2-2)/5 等常见写法</span>
        </div>`;
    return `<div class="blank-form"><div class="blank-rows">${rows}</div>${action}</div>`;
  }

  function calcHintHTML(q, isExam) {
    if (isExam) {
      return `<div class="calc-hint"><span class="h-ico">📝</span><span>本题为主观题，请在右侧草稿纸上作答，交卷后对照解析自评。</span></div>`;
    }
    return `<div class="calc-hint"><span class="h-ico">📝</span><span>先在草稿纸上自己写，再点“查看解析”对照结论与步骤。</span></div>`;
  }

  function renderQuestionBody(q, ans, isExam) {
    if (q.type === 'choice') {
      let html = optionsHTML(q, ans, isExam);
      if (!isExam && ans.submitted) {
        html += answerBannerHTML(q, ans);
        html += solutionHTML(q);
        html += selfRateHTML(ans);
      }
      return html;
    }
    if (q.type === 'blank') {
      let html = blanksHTML(q, ans, isExam);
      if (!isExam && ans.submitted) {
        html += answerBannerHTML(q, ans);
        html += solutionHTML(q);
        html += selfRateHTML(ans);
      }
      return html;
    }
    // 计算题 / 证明题
    let html = '';
    if (isExam) {
      html += calcHintHTML(q, isExam);
    } else if (!ans.showSolution) {
      html += calcHintHTML(q, isExam);
      html += `<div class="submit-row"><button type="button" class="btn btn-primary btn-sm" data-action="show-solution">查看解析</button><span class="blank-help">建议先在右侧草稿纸完整写一遍</span></div>`;
    } else {
      html += solutionHTML(q);
      html += selfRateHTML(ans);
    }
    return html;
  }

  function renderSession() {
    const s = runtime.session;
    if (!s) return renderEmpty('没有进行中的练习', '回到首页重新开始刷题。', 'home', '返回冲刺台');
    if (s.finished) {
      return s.mode === 'exam' ? renderExamResult() : renderSummary();
    }

    const isExam = s.mode === 'exam';
    const total = s.qids.length;
    const qid = s.qids[s.idx];
    const q = getQuestion(qid);
    if (!q) return renderEmpty('题目数据缺失', '请检查 js/bank.js 中的题目编号。', 'home', '返回冲刺台');
    const ans = ensureAnswer(s, s.idx);
    const answered = isExam ? countExamAnswered(s) : countSubmitted(s);
    const pct = total ? Math.round((answered / total) * 100) : 0;

    const palette = s.qids.map((id, i) => {
      const a = s.answers[i];
      let cls = '';
      if (a) {
        if (isExam) {
          if (objectiveAnswered(getQuestion(id), a)) cls = 'done';
        } else if (a.submitted) {
          cls = a.correct ? 'right' : 'wrong';
        }
      }
      if (i === s.idx) cls += ' current';
      return `<button type="button" class="palette-dot ${cls}" data-action="palette-jump" data-idx="${i}" title="第 ${i + 1} 题" aria-label="跳到第 ${i + 1} 题">${i + 1}</button>`;
    }).join('');

    const isLast = s.idx >= total - 1;
    let rightButton;
    if (isExam) {
      rightButton = isLast
        ? '<button type="button" class="btn btn-primary" data-action="exam-submit">交卷</button>'
        : '<button type="button" class="btn btn-primary" data-action="next-question">下一题 →</button>';
    } else {
      rightButton = isLast
        ? '<button type="button" class="btn btn-primary" data-action="finish-session">完成练习</button>'
        : '<button type="button" class="btn btn-primary" data-action="next-question">下一题 →</button>';
    }

    return `<div class="session-page">
      ${sessionTopHTML(s)}
      <div class="session-bar">
        <span>已答</span>
        <span class="bar-track"><span class="bar-fill" style="width:${pct}%"></span></span>
        <span class="bar-count">${answered} / ${total}</span>
      </div>
      <div class="palette" aria-label="题号导航">${palette}</div>
      <div class="q-card">
        ${questionMetaHTML(q)}
        <div class="stem">${q.stem}</div>
        ${renderQuestionBody(q, ans, isExam)}
      </div>
      <div class="session-nav">
        <button type="button" class="btn btn-ghost" data-action="prev-question" ${s.idx === 0 ? 'disabled' : ''}>← 上一题</button>
        <div class="nav-mid">
          ${isExam ? '<button type="button" class="btn btn-soft btn-sm" data-action="exam-submit">交卷</button>' : ''}
        </div>
        ${rightButton}
      </div>
    </div>`;
  }

  function renderSummary() {
    const s = runtime.session;
    const total = s.qids.length;
    const answered = countSubmitted(s);
    const correct = countCorrect(s);
    const wrong = Math.max(0, answered - correct);
    return `<div class="session-page">
      ${pageTopHTML(s.title, `练习完成 · 共 ${total} 题`, 'home', '返回冲刺台')}
      <div class="card summary-card">
        <div class="summary-icon">🎉</div>
        <h2>本组练习完成</h2>
        <p>${escapeHtml(s.title)} · 已作答 ${answered} / ${total} 题</p>
        <div class="summary-stats">
          <div class="stat"><div class="stat-num">${answered}</div><div class="stat-label">已作答</div></div>
          <div class="stat"><div class="stat-num">${correct}</div><div class="stat-label">答对 / 会了</div></div>
          <div class="stat"><div class="stat-num">${wrong}</div><div class="stat-label">待巩固</div></div>
        </div>
        <div class="summary-actions">
          <button type="button" class="btn btn-primary" data-action="restart-session">再刷一次</button>
          <button type="button" class="btn btn-ghost" data-nav="wrong">去错题本</button>
          <button type="button" class="btn btn-ghost" data-nav="home">返回冲刺台</button>
        </div>
      </div>
    </div>`;
  }

  function userAnswerHTML(q, ans) {
    if (!ans) return '';
    if (q.type === 'choice') {
      if (ans.selected == null) {
        return '<div class="user-answer"><strong>你的答案：</strong>未作答</div>';
      }
      return `<div class="user-answer"><strong>你的答案：</strong>${LETTERS[ans.selected] || ''}．${q.options[ans.selected] || ''}</div>`;
    }
    if (q.type === 'blank') {
      const values = Array.isArray(ans.blanks) ? ans.blanks : [];
      const any = values.some((v) => String(v).trim() !== '');
      if (!any) return '<div class="user-answer"><strong>你的答案：</strong>未作答</div>';
      const parts = (q.blanks || []).map((blank, i) => {
        const value = values[i] == null ? '' : values[i];
        return `${escapeHtml(blank.label || `第 ${i + 1} 空`)} ${String(value).trim() ? escapeHtml(value) : '（空）'}`;
      });
      return `<div class="user-answer"><strong>你的答案：</strong>${parts.join('；')}</div>`;
    }
    return '<div class="user-answer"><strong>作答提示：</strong>本题为主观题，以草稿纸书写为准，下面给出结论与完整解析。</div>';
  }

  function renderExamResult() {
    const s = runtime.session;
    const exam = EXAMS.find((item) => item.id === s.examId);
    let objectiveTotal = 0;
    let objectiveCorrect = 0;
    let objectiveWrong = 0;
    let subjective = 0;

    const rows = s.qids.map((qid, idx) => {
      const q = getQuestion(qid);
      const a = s.answers[idx] || ensureAnswer(s, idx);
      let tag = '';
      let cls = 'gray';
      if (q.type === 'calc' || q.type === 'proof') {
        subjective += 1;
        tag = '待自评';
        cls = 'pending';
      } else {
        objectiveTotal += 1;
        if (!objectiveAnswered(q, a)) {
          tag = '未作答';
          cls = 'gray';
        } else if (isObjectiveCorrect(q, a)) {
          objectiveCorrect += 1;
          tag = '正确';
          cls = 'ok';
        } else {
          objectiveWrong += 1;
          tag = '错误';
          cls = 'bad';
        }
      }
      return `<details class="result-details">
        <summary class="result-row">
          <span class="r-no">${q.no}</span>
          <span class="r-main">
            <span class="r-title">第 ${q.no} 题 · ${typeLabel(q.type)}</span>
            <span class="r-sub">${escapeHtml(q.knowledge || q.chapter)}</span>
          </span>
          <span class="tag ${cls}">${tag}</span>
          <span class="r-toggle">解析 ▾</span>
        </summary>
        <div class="result-detail-body">
          <div class="stem">${q.stem}</div>
          ${userAnswerHTML(q, a)}
          ${solutionHTML(q)}
        </div>
      </details>`;
    }).join('');

    const answered = countExamAnswered(s);
    return `<div class="session-page">
      ${pageTopHTML(exam ? exam.name : s.title, '模考结果', 'papers', '返回试卷')}
      <div class="card result-card">
        <div class="result-head">
          <div>
            <h2>模考完成</h2>
            <p>${escapeHtml(s.title)}</p>
          </div>
          <span class="pill gold">不按分值统计</span>
        </div>
        <div class="result-grid">
          <div class="result-tile"><div class="rt-num">${answered}<small> / ${s.qids.length}</small></div><div class="rt-label">客观题已作答</div></div>
          <div class="result-tile"><div class="rt-num">${objectiveCorrect}<small> / ${objectiveTotal}</small></div><div class="rt-label">客观题答对</div></div>
          <div class="result-tile"><div class="rt-num">${objectiveWrong}</div><div class="rt-label">客观题答错（已入错题本）</div></div>
          <div class="result-tile"><div class="rt-num">${subjective}</div><div class="rt-label">主观题（对照解析自评）</div></div>
        </div>
        <p class="result-note">按原卷顺序计时 ${exam ? exam.duration : 0} 分钟；不按分值计分。点击每题可展开题目、你的作答与解析。</p>
        <div class="result-qlist">${rows}</div>
        <div class="summary-actions">
          <button type="button" class="btn btn-primary" data-action="retry-exam" data-exam-id="${escapeAttr(s.examId || '')}">重新做这套卷</button>
          <button type="button" class="btn btn-ghost" data-nav="wrong">去错题本</button>
          <button type="button" class="btn btn-ghost" data-nav="papers">返回试卷</button>
        </div>
      </div>
    </div>`;
  }

  /* ============================================================
   * 答题交互
   * ============================================================ */
  function handleChoose(index) {
    const s = runtime.session;
    if (!s || s.finished) return;
    const q = getQuestion(s.qids[s.idx]);
    if (!q || q.type !== 'choice') return;
    const ans = ensureAnswer(s, s.idx);
    if (s.mode === 'exam') {
      ans.selected = index;
      ans.correct = null;
      render();
      return;
    }
    if (ans.submitted) return;
    ans.selected = index;
    ans.submitted = true;
    ans.correct = LETTERS[index] === q.answer;
    ans.showSolution = true;
    ans.rate = ans.correct ? 'know' : 'unknown';
    recordAttempt(q.id, ans.correct ? 'correct' : 'wrong');
    if (!ans.correct) scheduleReflow(s, s.idx, q.id);
    render();
  }

  function handleSubmitBlanks() {
    const s = runtime.session;
    if (!s || s.finished || s.mode === 'exam') return;
    const q = getQuestion(s.qids[s.idx]);
    if (!q || q.type !== 'blank') return;
    const ans = ensureAnswer(s, s.idx);
    if (ans.submitted) return;
    const inputs = Array.from(document.querySelectorAll('.blank-input'));
    ans.blanks = inputs.map((input) => input.value);
    ans.blankResults = (q.blanks || []).map((blank, i) => checkBlank(blank.accepted, ans.blanks[i] || ''));
    ans.correct = ans.blankResults.every(Boolean);
    ans.submitted = true;
    ans.showSolution = true;
    ans.rate = ans.correct ? 'know' : 'unknown';
    recordAttempt(q.id, ans.correct ? 'correct' : 'wrong');
    if (!ans.correct) scheduleReflow(s, s.idx, q.id);
    render();
  }

  function handleShowSolution() {
    const s = runtime.session;
    if (!s || s.finished || s.mode === 'exam') return;
    const q = getQuestion(s.qids[s.idx]);
    if (!q || q.type === 'choice' || q.type === 'blank') return;
    const ans = ensureAnswer(s, s.idx);
    ans.showSolution = true;
    render();
  }

  function handleSelfRate(rate) {
    const s = runtime.session;
    if (!s || s.finished) return;
    const qid = s.qids[s.idx];
    const q = getQuestion(qid);
    const ans = ensureAnswer(s, s.idx);
    ans.rate = rate;
    if (q.type === 'calc' || q.type === 'proof') {
      ans.correct = rate === 'know';
      if (!ans.submitted) {
        ans.submitted = true;
        recordAttempt(qid, rate);
      } else {
        applyRate(qid, rate);
      }
      if (rate !== 'know') scheduleReflow(s, s.idx, qid);
    } else {
      applyRate(qid, rate);
    }
    render();
  }

  function nextQuestion() {
    const s = runtime.session;
    if (!s || s.finished) return;
    if (s.idx < s.qids.length - 1) {
      s.idx += 1;
      render();
      return;
    }
    if (s.mode === 'exam') requestExamSubmit();
    else finishPractice();
  }

  function prevQuestion() {
    const s = runtime.session;
    if (!s || s.finished || s.idx <= 0) return;
    s.idx -= 1;
    render();
  }

  function jumpTo(index) {
    const s = runtime.session;
    if (!s || s.finished) return;
    if (!Number.isFinite(index) || index < 0 || index >= s.qids.length) return;
    s.idx = index;
    render();
  }

  function finishPractice() {
    const s = runtime.session;
    if (!s || s.finished || s.mode === 'exam') return;
    const unanswered = s.qids.length - countSubmitted(s);
    if (unanswered > 0 && !window.confirm(`还有 ${unanswered} 题未作答，确定结束本次练习吗？`)) return;
    s.finished = true;
    if (s.timerHandle) {
      clearInterval(s.timerHandle);
      s.timerHandle = null;
    }
    render();
  }

  function requestExamSubmit() {
    const s = runtime.session;
    if (!s || s.finished || s.mode !== 'exam' || s.submitted) return;
    const objectiveUnanswered = s.qids.filter((qid) => {
      const q = getQuestion(qid);
      return q && (q.type === 'choice' || q.type === 'blank');
    }).length - countExamAnswered(s);
    const tip = objectiveUnanswered > 0 ? `还有 ${objectiveUnanswered} 道客观题未作答。` : '';
    if (!window.confirm(`确定交卷吗？${tip}`)) return;
    finishExam(false);
  }

  function finishExam(auto) {
    const s = runtime.session;
    if (!s || s.finished || s.mode !== 'exam' || s.submitted) return;
    s.submitted = true;
    s.finished = true;
    if (s.timerHandle) {
      clearInterval(s.timerHandle);
      s.timerHandle = null;
    }
    s.qids.forEach((qid, idx) => {
      const q = getQuestion(qid);
      if (!q || (q.type !== 'choice' && q.type !== 'blank')) return;
      const a = s.answers[idx];
      if (a && objectiveAnswered(q, a) && !isObjectiveCorrect(q, a)) addWrong(qid);
    });
    saveState();
    render();
    toast(auto ? '时间到，已自动交卷' : '已交卷，错题已收进错题本');
  }

  function restartPractice() {
    const s = runtime.session;
    if (!s || s.mode !== 'practice') return;
    s.qids = (s.originalQids || s.qids).slice();
    s.answers = {};
    s.idx = 0;
    s.finished = false;
    s.submitted = false;
    s.startedAt = Date.now();
    render();
    toast('已重新开始本组练习');
  }

  /* ============================================================
   * 弹窗与数据管理
   * ============================================================ */
  function openModal(html) {
    if (!modalRoot) return;
    modalRoot.innerHTML = html;
    document.body.style.overflow = 'hidden';
  }

  function closeModal() {
    if (!modalRoot) return;
    modalRoot.innerHTML = '';
    document.body.style.overflow = '';
  }

  function openSettings() {
    openModal(`<div class="modal-backdrop" data-action="close-modal-backdrop">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="设置">
        <div class="modal-head">
          <h3>设置</h3>
          <button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">✕</button>
        </div>
        <div class="field">
          <label class="field-label" for="setting-exam-date">期末考试日期</label>
          <input type="date" id="setting-exam-date" value="${escapeAttr(state.settings.examDate)}">
        </div>
        <div class="switch-row">
          <div class="sw-text">允许手指书写<small>关闭时只接受 Apple Pencil 与鼠标，避免手掌误触</small></div>
          <input type="checkbox" id="setting-finger" ${state.settings.fingerWrite ? 'checked' : ''}>
        </div>
        <div class="modal-label">学习数据</div>
        <div class="modal-actions">
          <button type="button" class="btn btn-ghost" data-action="export-data">导出学习数据</button>
          <button type="button" class="btn btn-ghost" data-action="import-data">导入学习数据</button>
          <input type="file" id="import-file" accept=".json,application/json" hidden>
          <button type="button" class="btn btn-danger" data-action="reset-data">重置进度与错题</button>
        </div>
        <p class="fineprint">所有进度、错题本和草稿纸笔迹都保存在本机浏览器中，不会上传。更换设备前可用“导出学习数据”备份。</p>
      </div>
    </div>`);
  }

  function openHelp() {
    openModal(`<div class="modal-backdrop" data-action="close-modal-backdrop">
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="使用说明">
        <div class="modal-head">
          <h3>使用说明</h3>
          <button type="button" class="modal-close" data-action="close-modal" aria-label="关闭">✕</button>
        </div>
        <ul class="help-list">
          <li><strong>刷题：</strong>选择题点击即判；填空题提交后统一核对；计算题 / 证明题先点“查看解析”，再自评“会了 / 半会 / 不会”。</li>
          <li><strong>草稿纸：</strong>做题页右上角点“草稿纸”，iPad 横屏会固定在右侧；默认只接受 Apple Pencil 和鼠标，手掌触碰不会误写。</li>
          <li><strong>独立保存：</strong>每道题的草稿纸笔迹独立保存，切换题目后自动换页，不会互相覆盖。</li>
          <li><strong>错题本：</strong>答错或标为“半会 / 不会”的题自动收入错题本；标为“会了”后自动移出。</li>
          <li><strong>模考：</strong>在“试卷”里选整套卷，按原卷顺序计时；不按分值计分，交卷后可逐题展开解析。</li>
        </ul>
        <button type="button" class="btn btn-primary" data-action="close-modal">知道了</button>
      </div>
    </div>`);
  }

  function exportData() {
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `math-sprint-backup-${todayKey()}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    toast('已导出备份文件');
  }

  function importFile(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || ''));
        if (!data || typeof data !== 'object') throw new Error('bad data');
        state = normalizeState(data);
        runtime.strategy = state.settings.strategy;
        saveState();
        closeModal();
        render();
        toast('已导入学习数据');
      } catch (err) {
        toast('导入失败：请选择本页面导出的 JSON 备份');
      }
    };
    reader.onerror = () => toast('读取文件失败');
    reader.readAsText(file, 'utf-8');
  }

  function resetData() {
    if (!window.confirm('重置所有答题进度、错题本和今日统计？草稿纸笔迹会保留。')) return;
    state.progress = {};
    state.wrong = {};
    state.daily = freshDaily();
    saveState();
    closeModal();
    render();
    toast('已重置进度与错题');
  }

  /* ============================================================
   * 路由与导航
   * ============================================================ */
  function parseRoute() {
    let raw = location.hash || '#/home';
    if (raw === '#' || raw === '#/') raw = '#/home';
    const withoutHash = raw.replace(/^#\/?/, '');
    const [pathPart, queryPart = ''] = withoutHash.split('?');
    return {
      parts: pathPart.split('/').filter(Boolean),
      params: new URLSearchParams(queryPart)
    };
  }

  function navigate(hash) {
    if (location.hash === hash) render();
    else location.hash = hash;
  }

  function startPracticeRoute(params) {
    destroySession();
    const qs = new URLSearchParams();
    Object.keys(params).forEach((key) => {
      if (params[key] !== undefined && params[key] !== null) qs.set(key, params[key]);
    });
    navigate('#/practice' + (qs.toString() ? `?${qs.toString()}` : ''));
  }

  function startExam(examId) {
    destroySession();
    navigate(`#/exam/${encodeURIComponent(examId)}`);
  }

  function startWrongPractice() {
    if (!wrongIds().length) {
      toast('错题本还是空的，先去做题吧');
      return;
    }
    startPracticeRoute({ wrong: '1' });
  }

  function startWeak() {
    if (!allQuestions().some((q) => !isMastered(q.id))) {
      toast('所有题目都已标为“会了”，试试均衡或错题吧');
      return;
    }
    startPracticeRoute({ weak: '1' });
  }

  function smartStart() {
    const strategy = state.settings.strategy || 'balanced';
    if (strategy === 'wrong') startWrongPractice();
    else if (strategy === 'weak') startWeak();
    else startPracticeRoute({ all: '1' });
  }

  function shouldConfirmLeave() {
    const s = runtime.session;
    if (!s || s.finished) return false;
    if (s.mode === 'exam') return true;
    return countSubmitted(s) > 0;
  }

  function goNav(nav) {
    if (shouldConfirmLeave() && !window.confirm('退出当前做题？本次已作答内容不会保留。')) return;
    destroySession();
    navigate(`#/${nav}`);
  }

  function leaveSession(target) {
    if (shouldConfirmLeave() && !window.confirm('退出将丢失本次做题进度，确定吗？')) return;
    destroySession();
    navigate(`#/${target || 'home'}`);
  }

  function render() {
    closeModal();
    const route = parseRoute();
    const top = route.parts[0] || 'home';
    let result = null;

    if (top === 'home') {
      destroySession();
      result = { html: renderHome(), active: 'home', kind: 'page', qid: null };
    } else if (top === 'papers') {
      destroySession();
      result = { html: renderPapers(), active: 'papers', kind: 'page', qid: null };
    } else if (top === 'cards') {
      destroySession();
      result = { html: renderCards(), active: 'cards', kind: 'page', qid: null };
    } else if (top === 'wrong') {
      destroySession();
      result = { html: renderWrong(), active: 'wrong', kind: 'page', qid: null };
    } else if (top === 'practice') {
      const params = route.params;
      const keys = ['all', 'type', 'chapter', 'wrong', 'weak', 'exam', 'ids'];
      const hasParams = keys.some((key) => params.has(key));
      if (!hasParams) {
        destroySession();
        result = { html: renderPracticeHome(), active: 'practice', kind: 'page', qid: null };
      } else {
        const key = practiceKey(params);
        if (!runtime.session || runtime.session.key !== key) {
          destroySession();
          const built = buildPractice(params);
          if (!built.qids.length) {
            result = { html: renderEmpty('没有可刷的题目', '换一个题型或章节试试。', 'practice', '返回刷题'), active: 'practice', kind: 'page', qid: null };
          } else {
            runtime.session = makeSession({
              key,
              title: built.title,
              sub: built.sub,
              qids: built.qids,
              mode: 'practice',
              reflow: built.reflow
            });
            result = { html: renderSession(), active: 'practice', kind: 'session', qid: currentQid() };
          }
        } else {
          result = { html: renderSession(), active: 'practice', kind: 'session', qid: currentQid() };
        }
      }
    } else if (top === 'exam') {
      const examId = decodeURIComponent(route.parts[1] || '');
      const exam = EXAMS.find((item) => item.id === examId);
      if (!exam) {
        destroySession();
        result = { html: renderEmpty('没有找到这套试卷', '返回试卷列表看看。', 'papers', '返回试卷'), active: 'papers', kind: 'page', qid: null };
      } else {
        const key = `e:${examId}`;
        if (!runtime.session || runtime.session.key !== key) {
          destroySession();
          runtime.session = makeExamSession(exam);
        }
        result = runtime.session.finished
          ? { html: renderExamResult(), active: 'papers', kind: 'session', qid: null }
          : { html: renderSession(), active: 'papers', kind: 'session', qid: currentQid() };
      }
    } else {
      history.replaceState(null, '', '#/home');
      destroySession();
      result = { html: renderHome(), active: 'home', kind: 'page', qid: null };
    }

    appEl.innerHTML = headerHTML(result.active) + `<main class="page">${result.html}</main>`;
    typeset(appEl);

    if (runtime.session && runtime.session.mode === 'exam' && !runtime.session.finished) startSessionTimer();
    else if (runtime.session && runtime.session.timerHandle) {
      clearInterval(runtime.session.timerHandle);
      runtime.session.timerHandle = null;
    }

    syncScratch(result.qid);
  }

  /* ============================================================
   * 事件委托
   * ============================================================ */
  document.addEventListener('click', (event) => {
    const navEl = event.target.closest('[data-nav]');
    if (navEl) {
      event.preventDefault();
      goNav(navEl.dataset.nav);
      return;
    }
    const el = event.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;

    switch (action) {
      case 'open-settings': openSettings(); break;
      case 'open-help': openHelp(); break;
      case 'switch-version': location.href = `${IS_TABLET ? 'index.html' : 'tablet.html'}${location.hash || ''}`; break;
      case 'close-modal': closeModal(); break;
      case 'close-modal-backdrop':
        if (event.target.classList.contains('modal-backdrop')) closeModal();
        break;
      case 'export-data': exportData(); break;
      case 'import-data': {
        const fileInput = document.getElementById('import-file');
        if (fileInput) fileInput.click();
        break;
      }
      case 'reset-data': resetData(); break;
      case 'select-strategy':
        state.settings.strategy = el.dataset.strategy;
        runtime.strategy = state.settings.strategy;
        saveState();
        render();
        break;
      case 'smart-start': smartStart(); break;
      case 'start-type': startPracticeRoute({ type: el.dataset.type }); break;
      case 'start-chapter': startPracticeRoute({ chapter: el.dataset.chapter }); break;
      case 'start-all': startPracticeRoute({ all: '1' }); break;
      case 'start-weak': startWeak(); break;
      case 'start-wrong-practice': startWrongPractice(); break;
      case 'practice-exam': startPracticeRoute({ exam: el.dataset.examId }); break;
      case 'start-exam': startExam(el.dataset.examId); break;
      case 'wrong-review': startPracticeRoute({ ids: el.dataset.qid }); break;
      case 'wrong-remove':
        delete state.wrong[el.dataset.qid];
        saveState();
        render();
        toast('已移出错题本');
        break;
      case 'flip-card': el.classList.toggle('flipped'); break;
      case 'toggle-scratch': toggleScratch(); break;
      case 'scratch-close': closeScratch(); break;
      case 'scratch-tool': setScratchTool(el.dataset.tool); break;
      case 'scratch-undo': undoScratch(); break;
      case 'scratch-clear': clearScratch(); break;
      case 'choose-option': handleChoose(Number(el.dataset.index)); break;
      case 'submit-blanks': handleSubmitBlanks(); break;
      case 'show-solution': handleShowSolution(); break;
      case 'self-rate': handleSelfRate(el.dataset.rate); break;
      case 'next-question': nextQuestion(); break;
      case 'prev-question': prevQuestion(); break;
      case 'palette-jump': jumpTo(Number(el.dataset.idx)); break;
      case 'finish-session': finishPractice(); break;
      case 'exam-submit': requestExamSubmit(); break;
      case 'restart-session': restartPractice(); break;
      case 'retry-exam': startExam(el.dataset.examId); break;
      case 'leave-session': leaveSession(el.dataset.target || 'home'); break;
      default: break;
    }
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (target.id === 'setting-exam-date') {
      if (!target.value) return;
      state.settings.examDate = target.value;
      saveState();
      closeModal();
      render();
      toast('考试日期已更新');
    } else if (target.id === 'setting-finger') {
      state.settings.fingerWrite = target.checked;
      saveState();
      toast(target.checked ? '已允许手指书写' : '已关闭手指书写，仅接受 Apple Pencil / 鼠标');
    } else if (target.id === 'import-file' && target.files && target.files[0]) {
      importFile(target.files[0]);
      target.value = '';
    }
  });

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (!target.classList || !target.classList.contains('blank-input')) return;
    const s = runtime.session;
    if (!s || s.finished) return;
    const q = getQuestion(s.qids[s.idx]);
    if (!q || q.type !== 'blank') return;
    const ans = ensureAnswer(s, s.idx);
    const index = Number(target.dataset.blankIndex);
    if (!Number.isFinite(index) || index < 0) return;
    ans.blanks[index] = target.value;
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      if (modalRoot && modalRoot.innerHTML.trim()) closeModal();
      return;
    }
    if (event.key !== 'Enter' && event.key !== ' ') return;
    if (event.target.closest && event.target.closest('button')) return;
    const card = event.target.closest && event.target.closest('.flip-card, .wrong-item');
    if (!card) return;
    event.preventDefault();
    card.click();
  });

  /* ============================================================
   * 启动
   * ============================================================ */
  function init() {
    bindScratchCanvas();
    if (!location.hash || location.hash === '#' || location.hash === '#/') {
      history.replaceState(null, '', '#/home');
    }
    window.addEventListener('hashchange', render);
    render();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
