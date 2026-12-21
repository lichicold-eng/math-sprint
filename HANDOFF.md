# 转交声明（Handoff to Codex）

日期：2026-12-21  
交接方：DeepSeek Harness Agent  
接手方：Codex  
项目：中国地质大学（北京）高等数学期末冲刺网页

## 1. 当前状态

- 仓库：<https://github.com/lichicold-eng/math-sprint>
- 分支：`main`
- 当前提交：`52ce4393e1f30a2dba37d4c3d798b3289403a0e2`（`Add dedicated tablet version with side-by-side scratch panel`）
- 上一个提交：`9086cd9`（初次上线）
- 线上标准版：<https://lichicold-eng.github.io/math-sprint/>
- 线上平板版：<https://lichicold-eng.github.io/math-sprint/tablet.html>
- 工作区状态：干净，已推送，GitHub Pages 已生效并验证可访问。
- 当前题库：**8 套试卷、161 道题**（选择 42、填空 40、计算 68、证明 11）。

接手后先阅读本文件、`README.md`，再运行下面的本地服务确认页面。

## 2. 用户需求与产品约束

1. 用户是中国地质大学（北京）学生，准备高等数学期末考；网页是期末冲刺用，不是正式考试系统。
2. 题库按四类组织：**选择题、填空题、计算题、证明题**；同时必须支持“整套卷子”的选择、顺序练习和整卷模考。
3. 每道题需要**答案、结论、步骤和讲解**；计算题/证明题支持先自己演算，再看解析并自评。
4. 用户主要在 **iPad + Apple Pencil** 上使用，要求每道题右侧能拉出草稿纸手写、笔迹保留、**按题目独立保存**。草稿纸不需要导出。
5. 明确要求**不要按分值/分数统计**；模考只统计作答情况、客观题对错和主观题自评。
6. 明确要求**两个版本**，不能只做一个响应式页面：
   - 标准版：电脑/手机通用。
   - 平板版：iPad 专用，题目与草稿纸固定左右分栏，触控和题面字号更大。
7. 用户后续可能继续发新的试卷文件，需要能持续追加题库。
8. 页面为纯静态站点，无后端、无登录、无构建步骤；学习进度和草稿只存在浏览器本地。

## 3. 本地环境与启动

本地工作目录：

`C:\Users\LZH\Documents\deepseek-harness\default-workspace\math-sprint`

启动方式（任选其一）：

```powershell
python -m http.server 8766 --bind 0.0.0.0
```

或双击 `start-server.cmd`。

本地地址：

- 标准版：`http://127.0.0.1:8766/index.html`
- 平板版：`http://127.0.0.1:8766/tablet.html`

仓库没有 `package.json`、没有 npm 依赖。公式渲染使用仓库内的 `vendor/katex/`，因此离线也能显示数学公式。

## 4. 目录与文件职责

```text
math-sprint/
├─ index.html             标准版入口
├─ tablet.html            平板版入口（iPad 专用）
├─ css/
│  ├─ style.css           两版共用的基础样式 + 标准版响应式
│  └─ tablet.css          平板版覆盖样式：700px 以上左右分栏、放大触控
├─ js/
│  ├─ app.js              全部页面逻辑、路由、状态、模考、草稿纸
│  ├─ bank.js             基础试卷（2016-2017 第一学期）及题库元信息
│  └─ papers/
│     ├─ 02.js … 08.js    后续 7 套试卷
├─ vendor/katex/          KaTeX 本地资源
├─ README.md              用户向说明
├─ HANDOFF.md             本转交声明
├─ source/                原始题库文件、转换中间产物（被 .gitignore 忽略）
├─ _pylibs/               PDF/Word 解析辅助库（被忽略）
├─ preview/               历史预览截图（被忽略）
├─ .gitignore
├─ .nojekyll              GitHub Pages 不做 Jekyll 处理
└─ start-server.cmd       本地启动脚本
```

`source/` 里有 8 套试卷原件、PDF/Word 转换结果和渲染页；它们没有推送到 GitHub。如果 Codex 需要重新核对题干，应让用户重新提供原件或确认本机文件仍在。

## 5. 题库数据模型

所有题库脚本加载后合并到全局 `window.QUESTION_BANK`：

```js
window.QUESTION_BANK = {
  meta: { school, subject, defaultExamDate },
  exams: [ { id, name, short, duration, desc, sections: [ { title, qids: [...] } ] } ],
  questions: { [qid]: question }
}
```

题目字段：

- 通用：`id, examId, no, section, type, chapter, knowledge, difficulty`
- 内容：`stem, steps[], explanation, tip?`
- 选择题：`options[]`, `answer`（如 `'A'` / `'B'`）
- 填空题：`blanks[]`，每项 `{ label?, accepted[], display }`；`answer` 可为空
- 计算/证明题：`conclusion?`（可选）、`steps[]`、`explanation`
- `type` 取值：`choice | blank | calc | proof`

已有试卷与题号段：

| 试卷 id | 名称 | 题数 | 文件 | 题目 id 前缀 |
|---|---|---|---:|---|
| `2016-2017-1` | 2016–2017 第一学期 | 16 | `js/bank.js` | `2016-1-*` |
| `2016-2017-2` | 2016–2017 第二学期 | 17 | `js/papers/02.js` | `2016-2-*` |
| `2016-2017-2A` | 2016–2017 第二学期高等数学 A | 20 | `js/papers/03.js` | `2016A-2-*` |
| `2017-2018-1` | 2017–2018 第一学期 | 22 | `js/papers/04.js` | `2017-1-*` |
| `2017-2018-2B` | 2017–2018 第二学期 2B | 20 | `js/papers/05.js` | `2017-2B-*` |
| `2020-2021-1A1` | 2020–2021 第一学期 A1 | 20 | `js/papers/06.js` | `2020-1-*` |
| `2022-2023-1` | 2022–2023 第一学期 | 20 | `js/papers/07.js` | `2022-1-*` |
| `2023-2024-1` | 2023–2024 第一学期 | 26 | `js/papers/08.js` | `2023-1-*` |

**不要随意修改已有 `qid`**，学习进度、错题、草稿纸都以 `qid` 为键存在浏览器里，改 id 会导致用户已有数据失效。

题库元信息中默认考试日期是 `2027-01-12`。旧版默认日期 `2027-01-09` 会在 `app.js` 的状态迁移中自动更新；用户也可以在设置里改日期。

部分试卷原卷没有官方答案，解析是人工推导录入的；后续若发现错题/笔误，直接改对应题目字段即可。

## 6. 关键实现说明

### 6.1 两版本机制

- `tablet.html` 在加载脚本前执行 `window.MATH_SPRINT_TABLET = true`，并给 `<body>` 加 `tablet-version` 类。
- `css/tablet.css` 只在 `tablet.html` 引入。
- `app.js` 读取 `IS_TABLET`：
  - 做题页切换题目时，平板版自动调用 `openScratch()` 展开右侧草稿纸。
  - 顶栏版本切换按钮 `data-action="switch-version"` 使用 `location.href = ${IS_TABLET ? 'index.html' : 'tablet.html'}${location.hash || ''}`，会保留当前 hash 路由。
- 平板版在宽度 ≥700px 时：草稿纸固定右侧，宽度 `min(44vw, 480px)`；题目区通过 `body.scratch-open #app` 的 `margin-right` 让位。700px 以下退回底部抽屉。
- 两个入口都加载全部题库脚本。**新增试卷时 `index.html` 和 `tablet.html` 都要加 `<script>` 标签**，然后提升 `js/app.js` 的 `?v=` 缓存参数。

### 6.2 路由

页面使用 hash 路由（`app.js` 的 `parseRoute` / `render`）：

- `#/home`：冲刺台
- `#/papers`：整套试卷
- `#/cards`：公式翻卡
- `#/practice`：刷题；可带参数 `exam=...`、`ids=...`、`type=...`、`chapter=...`、`wrong=1`、`weak=1`、`all=1`
- `#/wrong`：错题本
- `#/exam/<examId>`：整卷模考

刷题/模考的运行态在 `runtime.session`，不在 localStorage；只持久化学习进度、错题、草稿和设置。

### 6.3 本地持久化

`localStorage` key：`cugb-math-sprint-v1`

状态结构大致：

```js
{
  progress: { [qid]: ... },   // 作答次数、会/不会等
  wrong: { [qid]: ... },      // 错题本
  scratch: { [qid]: strokes },// 每题独立的手写笔迹
  settings: { examDate, fingerWrite, strategy },
  daily: { date, count }      // 今日已刷
}
```

设置页有导出/导入 JSON 和重置数据；没有后端上传。

草稿纸实现要点：

- Canvas 使用 `pointerdown/move/up/cancel`，点坐标按画布宽高归一化为 `0..1`，所以窗口缩放后仍能重绘。
- 默认只接受 `pointerType === 'pen'`（Apple Pencil），忽略手指，避免手掌误触；设置里的“手指书写”打开后才接受手指。
- 支持笔、橡皮、撤销、清空；每条 stroke 带 `tool / color / size / points[{x,y,p}]`。
- 切换题目时 `syncScratch(qid)` 会把当前笔迹写入 `state.scratch[qid]` 再载入新题笔迹。

### 6.4 刷题、错题与模考

- 选择题点击选项立即判断；填空题提交后按 `normalizeAnswer` / `checkBlank` 比对多个可接受写法。
- 计算/证明题先看解析，再用“会了/有点卡/不会”自评；错题自动进错题本。
- 练习中做错的题会安排 3 题后回流（`scheduleReflow`）。
- 错题本可“只刷错题”；首页策略有均衡、只刷没标会、错题重做。
- 模考按原顺序计时，不按分值统计；交卷结果区分客观题作答/对错、主观题自评，结果页可展开每题解析。
- 用户手写草稿按题保存，切换/退出不会丢；离开进行中的刷题/模考时会弹确认。

## 7. 已完成验证

- 8 套试卷、161 题全部可加载；题目引用和题型统计通过 Node 校验。
- 浏览器实测 8 套试卷均可打开，KaTeX 渲染无 `.katex-error`。
- 标准版选择题/填空题交互验证通过。
- 平板版在 820×1180 竖屏、1180×820 横屏验证：
  - 竖屏右侧草稿纸宽约 361px，题目区约 459px；横屏草稿纸宽约 480px，题目区约 685px；
  - 无横向溢出；进入题目自动展开；收起后切下一题会重新展开；
  - 顶栏五个导航在竖屏下均可见；
  - 标准版顶部版本切换按钮跳转到平板版并保留 hash。
- GitHub Pages 线上 `tablet.html` 已验证返回 200，且 `js/app.js` 已包含 `MATH_SPRINT_TABLET` 逻辑。
- 当前工作区干净，HEAD 与 `origin/main` 一致。

## 8. 已知边界与注意事项

1. **草稿纸依赖浏览器本地存储**；清除站点数据或换设备会丢失。用户明确说不需要导出草稿，但设置里的全量 JSON 导出可作为兜底。
2. **IndexedDB / localStorage 容量**：大量手写笔迹可能触发存储上限；`saveState()` 已有 toast 提示，但未做压缩或分片。
3. 原始题库文件、解析脚本和截图在 `.gitignore` 的 `source/`、`_pylibs/`、`preview/` 中，不在 GitHub 仓库。
4. `source/` 里混有转换中间产物和辅助库；如新增题库，优先让用户提供原始 `.doc/.docx/.pdf`，按现有流程转成 `js/papers/NN.js`。
5. 题库解析内容已经人工核对/推导，但部分试卷无官方答案，后续可抽检；不要因为“看起来像标准答案”就直接覆盖已有解析，先核对原卷。
6. 修改 `app.js` / `style.css` / `tablet.css` 后，记得提升两个 HTML 中对应的 `?v=` 参数，避免 iPad Safari 继续用旧缓存。
7. 不要引入需要构建的工具链，除非用户明确要求；当前部署方式就是推送 `main` 由 GitHub Pages 自动发布。
8. 不要把“标准版”改回只有响应式抽屉；平板版的关键价值是左右分栏和自动展开草稿纸。

## 9. 建议的后续任务顺序

1. 先在本地打开 `index.html` 和 `tablet.html`，确认线上 HEAD 对应的行为一致。
2. 如用户继续发新试卷：按“原卷 -> 题库条目 -> `js/papers/NN.js` -> 两入口加 script -> 更新统计/README -> 提交推送”的流程追加。
3. 若继续优化 iPad 体验，优先检查：Apple Pencil 压感/防误触、横竖屏旋转后的草稿重绘、长题面下的滚动与草稿纸固定、草稿笔迹存储上限。
4. 改动后至少运行：
   - `node --check js/app.js` 和各题库脚本语法检查；
   - 本地静态服务 + 浏览器检查 8 套试卷可打开、无 KaTeX 错误；
   - 820×1180 与 1180×820 的平板版左右分栏和自动展开草稿检查；
   - 推送到 `main` 后确认 `https://lichicold-eng.github.io/math-sprint/tablet.html` 返回 200。

## 10. 交接确认

- 用户要求的 8 套题库已全部上线。
- 标准版与 iPad 平板版均已上线并验证。
- 当前没有未提交的代码改动；后续工作从 `52ce439` 继续即可。

如接手后需要我补充某道题的原始推导、题库文件或页面数据，请让用户提供对应试卷原件。
