/* 中国地质大学（北京）2020–2021 学年第一学期《高等数学 AⅠ》期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const q = {};

  q['2020-1-1'] = {
    id: '2020-1-1', examId: '2020-2021-1A1', no: 1, section: '一、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '等价无穷小求极限', difficulty: 1,
    stem: R`$\displaystyle\lim_{x\to0}\frac{e^{3x}-\cos2x}{\sin2x}=$ ____。`,
    blanks: [blank(R`\frac32`, R`3/2`, R`1.5`)],
    steps: [
      R`分子 $e^{3x}-\cos2x=(e^{3x}-1)+(1-\cos2x)\sim3x+2x^2\sim3x$。`,
      R`分母 $\sin2x\sim2x$，所以极限为 $\frac32$。`
    ],
    explanation: R`分别对 $e^{3x}-1$ 与 $1-\cos2x$ 使用等价无穷小，主项是 $3x$。`
  };

  q['2020-1-2'] = {
    id: '2020-1-2', examId: '2020-2021-1A1', no: 2, section: '一、填空题', type: 'blank',
    chapter: '中值定理与导数应用', knowledge: '拐点', difficulty: 2,
    stem: R`曲线 $y=xe^{-x}$ 的拐点是 ____。`,
    blanks: [blank(R`(2,2e^{-2})`, R`(2,2e^{-2})`, R`(2, 2/e^2)`, R`(2,2/e^2)`)],
    steps: [
      R`$y'=e^{-x}(1-x)$，$y''=e^{-x}(x-2)$。`,
      R`$y''=0$ 得 $x=2$，两侧变号；$y(2)=2e^{-2}$，拐点为 $(2,2e^{-2})$。`
    ],
    explanation: R`二阶导数为零且变号的点是拐点。`
  };

  q['2020-1-3'] = {
    id: '2020-1-3', examId: '2020-2021-1A1', no: 3, section: '一、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '导数定义', difficulty: 1,
    stem: R`设 $f(x)$ 在 $x=0$ 处可导且 $f(0)=0$，则 $\displaystyle\lim_{x\to0}\frac{f(x)}x=$ ____。`,
    blanks: [blank(R`f'(0)`, R`f'(0)`, R`f'(0)`)],
    steps: [R`由 $f(0)=0$，$\displaystyle\lim_{x\to0}\frac{f(x)-f(0)}{x-0}=f'(0)$。`],
    explanation: R`这是导数在 $x=0$ 处的定义式。`
  };

  q['2020-1-4'] = {
    id: '2020-1-4', examId: '2020-2021-1A1', no: 4, section: '一、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '切线方程', difficulty: 2,
    stem: R`曲线 $y=\dfrac{1-\cos2x}{2}+x$ 在 $\left(\dfrac\pi2,1+\dfrac\pi2\right)$ 处的切线方程为 ____。`,
    blanks: [blank(R`y=x+1`, R`y=x+1`, R`y = x + 1`)],
    steps: [
      R`$\frac{1-\cos2x}{2}=\sin^2x$，$y'=\sin2x+1$。`,
      R`在 $x=\frac\pi2$ 处 $y'=1$，切线：$y-(1+\frac\pi2)=1\cdot(x-\frac\pi2)$，即 $y=x+1$。`
    ],
    explanation: R`先化简函数，再求导得斜率，最后点斜式。`
  };

  q['2020-1-5'] = {
    id: '2020-1-5', examId: '2020-2021-1A1', no: 5, section: '一、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '渐近线', difficulty: 2,
    stem: R`曲线 $y=\dfrac{x^2}{x^2-1}$ 有垂直渐近线 ____ 和水平渐近线 ____。`,
    blanks: [blank(R`x=\pm1`, R`x=±1`, R`x=1,x=-1`, R`x=1和x=-1`), blank(R`y=1`, R`y=1`)],
    steps: [
      R`分母为零且分子不为零：$x=\pm1$，为垂直渐近线。`,
      R`$x\to\pm\infty$ 时 $y\to1$，水平渐近线为 $y=1$。`
    ],
    explanation: R`垂直渐近线找分母零点，水平渐近线看无穷远处极限。`
  };

  q['2020-1-6'] = {
    id: '2020-1-6', examId: '2020-2021-1A1', no: 6, section: '二、单项选择题', type: 'choice',
    chapter: '导数与微分', knowledge: '乘积求导法则', difficulty: 1,
    stem: R`设函数 $y=x\cos x$，则 $\dfrac{\mathrm dy}{\mathrm dx}=$（　　）.`,
    options: [R`$-\sin x$`, R`$\sin x$`, R`$\cos x+x\sin x$`, R`$\cos x-x\sin x$`],
    answer: 'D',
    steps: [R`$(x\cos x)'=1\cdot\cos x+x\cdot(-\sin x)=\cos x-x\sin x$。`],
    explanation: R`乘积求导：前导后不导加前不导后导。选 <strong>D</strong>。`
  };

  q['2020-1-7'] = {
    id: '2020-1-7', examId: '2020-2021-1A1', no: 7, section: '二、单项选择题', type: 'choice',
    chapter: '中值定理与导数应用', knowledge: '极值点的图形判断', difficulty: 1,
    stem: R`设曲线 $y=f(x)$ 如图所示，则函数 $y=f(x)$ 在区间 $(0,a)$ 内（　　）.`,
    options: [
      R`有一个极大值点和一个极小值点`,
      R`没有极大值点，也没有极小值点`,
      R`有两个极小值点`,
      R`有两个极大值点`
    ],
    answer: 'A',
    steps: [
      R`曲线在 $(0,a)$ 内先上升后下降形成峰（极大值点），再下降后上升形成谷（极小值点）。`
    ],
    explanation: R`由图判断增减性改变：先增后减为极大，先减后增为极小。选 <strong>A</strong>。`
  };

  q['2020-1-8'] = {
    id: '2020-1-8', examId: '2020-2021-1A1', no: 8, section: '二、单项选择题', type: 'choice',
    chapter: '函数与极限', knowledge: '等价无穷小', difficulty: 1,
    stem: R`极限 $\displaystyle\lim_{x\to0}\frac{x}{e^{-x}-1}=$（　　）.`,
    options: [R`$-1$`, R`$0$`, R`$1$`, R`$2$`],
    answer: 'A',
    steps: [R`$e^{-x}-1\sim -x$，所以 $\lim\frac{x}{-x}=-1$。`],
    explanation: R`$e^u-1\sim u$，这里 $u=-x$。选 <strong>A</strong>。`
  };

  q['2020-1-9'] = {
    id: '2020-1-9', examId: '2020-2021-1A1', no: 9, section: '二、单项选择题', type: 'choice',
    chapter: '中值定理与导数应用', knowledge: '极值与最值', difficulty: 2,
    stem: R`函数 $y=x^4+x^3$ 的图形如图所示，则 $x=-\dfrac34$（　　）.`,
    options: [
      R`是该函数的一个极小值点，且为最小值点`,
      R`是该函数的一个极小值点，但不是最小值点`,
      R`是该函数的一个极大值点`,
      R`不是该函数的一个极值点`
    ],
    answer: 'A',
    steps: [
      R`$y'=4x^3+3x^2=x^2(4x+3)$，驻点为 $x=0,-\frac34$。`,
      R`$y''=12x^2+6x$，$y''(-\frac34)=\frac94>0$，所以 $x=-\frac34$ 为极小值点。`,
      R`$x<-\frac34$ 时 $y'<0$，$x>-\frac34$ 时 $y'>0$（除 $x=0$ 外），且 $y\to+\infty$（$x\to\pm\infty$），故该极小值也是最小值。`
    ],
    explanation: R`先求导找驻点，再用二阶导数判别；结合两端函数趋于无穷判断最小值。选 <strong>A</strong>。`
  };

  q['2020-1-10'] = {
    id: '2020-1-10', examId: '2020-2021-1A1', no: 10, section: '二、单项选择题', type: 'choice',
    chapter: '定积分', knowledge: '定积分换元法', difficulty: 1,
    stem: R`若定积分 $\displaystyle\int_0^{\sqrt3}\frac{x}{x^2+1}\,\mathrm dx=$（　　）.`,
    options: [R`$\frac12\ln2$`, R`$\ln2$`, R`$\ln3$`, R`$2$`],
    answer: 'B',
    steps: [R`$\int_0^{\sqrt3}\frac{x}{x^2+1}\mathrm dx=\frac12\ln(x^2+1)\Big|_0^{\sqrt3}=\frac12\ln4=\ln2$。`],
    explanation: R`$x\,\mathrm dx=\frac12\mathrm d(x^2+1)$。选 <strong>B</strong>。`
  };

  q['2020-1-11'] = {
    id: '2020-1-11', examId: '2020-2021-1A1', no: 11, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '泰勒展开求极限', difficulty: 2,
    stem: R`求极限 $\displaystyle\lim_{x\to0}\frac{e^x-x-1}{x(e^x-1)}$。`,
    conclusion: R`$\frac12$。`,
    steps: [
      R`$e^x=1+x+\frac{x^2}{2}+o(x^2)$，所以 $e^x-x-1\sim\frac{x^2}{2}$。`,
      R`分母 $x(e^x-1)\sim x^2$。原极限 $=\frac12$。`
    ],
    explanation: R`分子用二阶泰勒/等价无穷小，分母用 $e^x-1\sim x$。`
  };

  q['2020-1-12'] = {
    id: '2020-1-12', examId: '2020-2021-1A1', no: 12, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '分段函数可导性', difficulty: 2,
    stem: R`设函数 $f(x)=\begin{cases}1+\sin2x,&x\le0,\\a+bx,&x>0\end{cases}$，在点 $x=0$ 处可导，求 $a,b$ 的值。`,
    conclusion: R`$a=1,\ b=2$。`,
    steps: [
      R`可导必连续：$f(0)=1$，右极限 $a$，故 $a=1$。`,
      R`左导数 $f'_-(0)=2\cos0=2$，右导数 $f'_+(0)=b$，故 $b=2$。`
    ],
    explanation: R`分段点可导需连续且左右导数相等。`
  };

  q['2020-1-13'] = {
    id: '2020-1-13', examId: '2020-2021-1A1', no: 13, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '参数方程求导', difficulty: 2,
    stem: R`设参数方程 $\begin{cases}x=t(1-\sin t),\\y=t\cos t\end{cases}$ 确定 $y$ 是 $x$ 的函数，求 $\dfrac{\mathrm dy}{\mathrm dx}$。`,
    conclusion: R`$\dfrac{\cos t-t\sin t}{1-\sin t-t\cos t}$。`,
    steps: [
      R`$x'_t=1-\sin t-t\cos t$，$y'_t=\cos t-t\sin t$。`,
      R`所以 $\frac{\mathrm dy}{\mathrm dx}=\frac{y'_t}{x'_t}=\frac{\cos t-t\sin t}{1-\sin t-t\cos t}$。`
    ],
    explanation: R`参数方程一阶导数是 $y'_t/x'_t$。`
  };

  q['2020-1-14'] = {
    id: '2020-1-14', examId: '2020-2021-1A1', no: 14, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '隐函数求导', difficulty: 2,
    stem: R`设方程 $y^2-2xy+9=0$ 确定隐函数 $y=y(x)$，求 $\dfrac{\mathrm dy}{\mathrm dx}$。`,
    conclusion: R`$\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{y}{y-x}$。`,
    steps: [
      R`两边对 $x$ 求导：$2yy'-2y-2xy'=0$。`,
      R`整理得 $(y-x)y'=y$，所以 $y'=\frac{y}{y-x}$。`
    ],
    explanation: R`把 $y$ 看作 $x$ 的函数，用乘积求导。`
  };

  q['2020-1-15'] = {
    id: '2020-1-15', examId: '2020-2021-1A1', no: 15, section: '三、计算题', type: 'calc',
    chapter: '中值定理与导数应用', knowledge: '单调区间、极值与拐点', difficulty: 3,
    stem: R`求函数 $y=\dfrac{x^3}{x^2-1}$ 的单调区间、极值和拐点。`,
    conclusion: R`增区间 $(-\infty,-\sqrt3)$、$(1,\sqrt3)$；减区间 $(-\sqrt3,-1)$、$(-1,1)$、$(\sqrt3,+\infty)$。极大值 $y(-\sqrt3)=-\frac{3\sqrt3}{2}$，极小值 $y(\sqrt3)=\frac{3\sqrt3}{2}$；拐点 $(0,0)$。`,
    steps: [
      R`定义域 $x\ne\pm1$。$y'=\frac{3x^2(x^2-1)-2x^4}{(x^2-1)^2}=\frac{x^2(x^2-3)}{(x^2-1)^2}$。`,
      R`驻点 $x=0,\pm\sqrt3$。$x=0$ 两侧 $y'$ 均为负，不是极值点；$x=-\sqrt3$ 为极大点，$x=\sqrt3$ 为极小点。`,
      R`$y''=\frac{2x(x^2+3)}{(x^2-1)^3}$，令 $y''=0$ 得 $x=0$，且两侧变号，拐点为 $(0,0)$。`,
      R`按 $y'$ 的符号分区间写出单调性。`
    ],
    explanation: R`列表或按区间判断 $y'$ 与 $y''$ 的符号；注意 $x=\pm1$ 不在定义域中，$x=0$ 不是极值点。`
  };

  q['2020-1-16'] = {
    id: '2020-1-16', examId: '2020-2021-1A1', no: 16, section: '三、计算题', type: 'calc',
    chapter: '定积分', knowledge: '分部积分法', difficulty: 2,
    stem: R`计算定积分 $\displaystyle\int_1^e x\ln x\,\mathrm dx$。`,
    conclusion: R`$\dfrac{e^2+1}{4}$。`,
    steps: [
      R`$\int x\ln x\,\mathrm dx=\frac{x^2}{2}\ln x-\int\frac{x}{2}\mathrm dx=\frac{x^2}{2}\ln x-\frac{x^2}{4}+C$。`,
      R`代入上下限：$\left(\frac{e^2}{2}-\frac{e^2}{4}\right)-\left(0-\frac14\right)=\frac{e^2+1}{4}$。`
    ],
    explanation: R`取 $u=\ln x$，$\mathrm dv=x\,\mathrm dx$ 分部积分。`
  };

  q['2020-1-17'] = {
    id: '2020-1-17', examId: '2020-2021-1A1', no: 17, section: '三、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '根式换元', difficulty: 2,
    stem: R`求不定积分 $\displaystyle\int\frac{x^3}{\sqrt{1-x^2}}\,\mathrm dx$。`,
    conclusion: R`$-\dfrac{x^2+2}{3}\sqrt{1-x^2}+C$。`,
    steps: [
      R`令 $u=1-x^2$，则 $x\,\mathrm dx=-\frac12\mathrm du$，$x^2=1-u$。`,
      R`原式 $=-\frac12\int\frac{1-u}{\sqrt u}\mathrm du=-\frac12\left(2\sqrt u-\frac23u^{3/2}\right)+C$。`,
      R`化简得 $-\frac{x^2+2}{3}\sqrt{1-x^2}+C$。`
    ],
    explanation: R`把 $x^3\mathrm dx$ 拆成 $x^2\cdot x\mathrm dx$，令 $u=1-x^2$。`
  };

  q['2020-1-18'] = {
    id: '2020-1-18', examId: '2020-2021-1A1', no: 18, section: '四、解答题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '利用导数证明不等式', difficulty: 2,
    stem: R`证明不等式：当 $x>0$ 时，$\sin x>x-\dfrac{x^3}{6}$。`,
    conclusion: R`令 $g(x)=\sin x-x+\frac{x^3}{6}$，证明 $g(x)>0$。`,
    steps: [
      R`令 $g(x)=\sin x-x+\frac{x^3}{6}$，则 $g(0)=0$，$g'(x)=\cos x-1+\frac{x^2}{2}$，$g'(0)=0$。`,
      R`$g''(x)=x-\sin x>0\ (x>0)$，所以 $g'(x)>0$，进而 $g(x)>0$。`
    ],
    explanation: R`连续求导两次，利用 $x>\sin x$ 判断符号。`
  };

  q['2020-1-19'] = {
    id: '2020-1-19', examId: '2020-2021-1A1', no: 19, section: '四、解答题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '罗尔定理与辅助函数', difficulty: 4,
    stem: R`设 $a>0$，$f(x)$ 在 $[a,b]$ 上连续，在 $(a,b)$ 内可导，又 $f(a)=0$，试证：存在 $\xi\in(a,b)$，使得 $f(\xi)=\dfrac{b-\xi}{a}f'(\xi)$。`,
    conclusion: R`对辅助函数 $F(x)=(b-x)^a f(x)$ 应用罗尔定理。`,
    steps: [
      R`令 $F(x)=(b-x)^a f(x)$，则 $F$ 在 $[a,b]$ 上连续、在 $(a,b)$ 内可导。`,
      R`$F(a)=0$（因 $f(a)=0$），$F(b)=0$（因 $(b-b)^a=0$），故由罗尔定理，存在 $\xi\in(a,b)$ 使 $F'(\xi)=0$。`,
      R`$F'(x)=-a(b-x)^{a-1}f(x)+(b-x)^af'(x)$。代入 $\xi$ 并除以 $(b-\xi)^{a-1}>0$，得 $-af(\xi)+(b-\xi)f'(\xi)=0$，即 $f(\xi)=\frac{b-\xi}{a}f'(\xi)$。`
    ],
    explanation: R`欲证 $a f(x)=(b-x)f'(x)$ 型等式，构造 $(b-x)^a f(x)$。`
  };

  q['2020-1-20'] = {
    id: '2020-1-20', examId: '2020-2021-1A1', no: 20, section: '四、解答题', type: 'calc',
    chapter: '中值定理与导数应用', knowledge: '最优化问题', difficulty: 3,
    stem: R`如图，在区间 $[0,1]$ 上给出函数 $y=x^2$。过点 $x=a\ (0<a<1)$ 作水平线 $y=a^2$ 与曲线交于 $(a,a^2)$，设 $A_1$ 为 $[0,a]$ 上曲线 $y=x^2$ 与直线 $y=a^2$ 之间的面积，$A_2$ 为 $[a,1]$ 上曲线 $y=x^2$ 与直线 $y=a^2$ 之间的面积。问 $a$ 为何值时，$A_1+A_2$ 最小？`,
    conclusion: R`$a=\dfrac12$。`,
    steps: [
      R`$A_1=\int_0^a(a^2-x^2)\mathrm dx=\frac23a^3$；$A_2=\int_a^1(x^2-a^2)\mathrm dx=\frac13-a^2+\frac23a^3$。`,
      R`令 $A(a)=A_1+A_2=\frac43a^3-a^2+\frac13$，则 $A'(a)=4a^2-2a=2a(2a-1)$。`,
      R`$0<a<1$ 内驻点 $a=\frac12$；$A''(\frac12)=2>0$，故 $a=\frac12$ 时 $A$ 最小。`
    ],
    explanation: R`分别写出两段阴影面积，求导找极小值点。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2020-2021-1A1',
    name: '2020–2021 学年第一学期《高等数学 AⅠ》期末试卷',
    short: '2020-2021 第一学期 A1',
    duration: 120,
    desc: '本试卷共 4 页，20 道题，考试时间 120 分钟。',
    sections: [
      { title: '一、填空题', qids: ['2020-1-1', '2020-1-2', '2020-1-3', '2020-1-4', '2020-1-5'] },
      { title: '二、单项选择题', qids: ['2020-1-6', '2020-1-7', '2020-1-8', '2020-1-9', '2020-1-10'] },
      { title: '三、计算题', qids: ['2020-1-11', '2020-1-12', '2020-1-13', '2020-1-14', '2020-1-15', '2020-1-16', '2020-1-17'] },
      { title: '四、解答题', qids: ['2020-1-18', '2020-1-19', '2020-1-20'] }
    ]
  });
})();
