/* 中国地质大学（北京）2022–2023 学年第一学期《高等数学》期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const q = {};

  q['2022-1-1'] = {
    id: '2022-1-1', examId: '2022-2023-1', no: 1, section: '一、选择题', type: 'choice',
    chapter: '函数与极限', knowledge: '重要极限', difficulty: 1,
    stem: R`下列各式成立的是（　　）.`,
    options: [
      R`$\displaystyle\lim_{x\to\infty}\frac{\sin x}{x}=1$`,
      R`$\displaystyle\lim_{x\to\infty}x\sin\frac1x=0$`,
      R`$\displaystyle\lim_{x\to0}(1+x)^{\frac1x}=-e$`,
      R`$\displaystyle\lim_{x\to0}(1-x)^{\frac1x}=e^{-1}$`
    ],
    answer: 'D',
    steps: [
      R`A：$\frac{\sin x}{x}\to0$；B：$x\sin\frac1x\to1$；C：$(1+x)^{1/x}\to e$。`,
      R`D：$(1-x)^{1/x}=[(1-x)^{-1/x}]^{-1}\to e^{-1}$，正确。`
    ],
    explanation: R`重要极限 $\lim_{t\to0}(1+t)^{1/t}=e$ 的变形。选 <strong>D</strong>。`
  };

  q['2022-1-2'] = {
    id: '2022-1-2', examId: '2022-2023-1', no: 2, section: '一、选择题', type: 'choice',
    chapter: '导数与微分', knowledge: '导数的定义', difficulty: 1,
    stem: R`设函数 $f(x)$ 可导，则 $\displaystyle\lim_{h\to0}\frac{f(x+h)-f(x-h)}h=$（　　）.`,
    options: [R`$-f'(x)$`, R`$2f'(x)$`, R`$\frac12f'(x)$`, R`$3f'(x)$`],
    answer: 'B',
    steps: [
      R`$\frac{f(x+h)-f(x-h)}h=\frac{f(x+h)-f(x)}h+\frac{f(x)-f(x-h)}h\to f'(x)+f'(x)=2f'(x)$。`
    ],
    explanation: R`拆成两个导数定义式。选 <strong>B</strong>。`
  };

  q['2022-1-3'] = {
    id: '2022-1-3', examId: '2022-2023-1', no: 3, section: '一、选择题', type: 'choice',
    chapter: '中值定理与导数应用', knowledge: '驻点、极值点与可导性', difficulty: 2,
    stem: R`下列结论中正确的是（　　）.`,
    options: [
      R`驻点一定是极值点`,
      R`极值点一定是驻点`,
      R`若 $f''(x_0)>0$，则 $x=x_0$ 为极小值点`,
      R`若 $f(x)$ 在 $(a,b)$ 内可导，且 $f'(x)>0$，则 $f(x)$ 在 $(a,b)$ 内不取得极值`
    ],
    answer: 'D',
    steps: [
      R`A、B 错：极值点可能不可导，驻点也不一定是极值点（如 $y=x^3$ 在 $x=0$）。`,
      R`C 错：$f''(x_0)>0$ 只说明曲线在该点凹，必须先有 $f'(x_0)=0$ 才能判断极小。`,
      R`D 对：$f'(x)>0$ 说明函数严格递增，区间内部不会出现极值。`
    ],
    explanation: R`极值点要求导数变号，严格单调时没有极值。选 <strong>D</strong>。`
  };

  q['2022-1-4'] = {
    id: '2022-1-4', examId: '2022-2023-1', no: 4, section: '一、选择题', type: 'choice',
    chapter: '不定积分', knowledge: '第一换元积分法', difficulty: 1,
    stem: R`若 $\displaystyle\int f(x)\,\mathrm dx=F(x)+C$，则 $\displaystyle\int\sin x\,f(\cos x)\,\mathrm dx=$（　　）.`,
    options: [R`$F(\sin x)+C$`, R`$F(\cos x)+C$`, R`$-F(\cos x)+C$`, R`$-F(\sin x)+C$`],
    answer: 'C',
    steps: [
      R`令 $u=\cos x$，则 $\mathrm du=-\sin x\,\mathrm dx$。`,
      R`原式 $=-\int f(u)\,\mathrm du=-F(u)+C=-F(\cos x)+C$。`
    ],
    explanation: R`注意换元后出现的负号。选 <strong>C</strong>。`
  };

  q['2022-1-5'] = {
    id: '2022-1-5', examId: '2022-2023-1', no: 5, section: '一、选择题', type: 'choice',
    chapter: '定积分', knowledge: '函数关系与定积分换元', difficulty: 2,
    stem: R`设 $f\left(\dfrac1x\right)=\dfrac{x}{x+1}$，则 $\displaystyle\int_0^1f(x)\,\mathrm dx=$（　　）.`,
    options: [R`$\ln2$`, R`$1-\ln2$`, R`$1$`, R`$\frac12$`],
    answer: 'A',
    steps: [
      R`令 $t=\frac1x$，则 $x=\frac1t$，$f(t)=\frac{1/t}{1/t+1}=\frac1{1+t}$，所以 $f(x)=\frac1{1+x}$。`,
      R`$\int_0^1\frac{\mathrm dx}{1+x}=\ln2$。`
    ],
    explanation: R`先由 $f(1/x)$ 求 $f(x)$，再积分。选 <strong>A</strong>。`
  };

  q['2022-1-6'] = {
    id: '2022-1-6', examId: '2022-2023-1', no: 6, section: '二、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '初等函数的连续区间', difficulty: 1,
    stem: R`函数 $f(x)=\dfrac{\ln x}{\sqrt{2-x}}$ 的连续区间是 ____。`,
    blanks: [blank(R`(0,2)`, R`(0,2)`, R`0<x<2`)],
    steps: [R`定义域要求 $x>0$ 且 $2-x>0$，即 $0<x<2$；初等函数在定义区间内连续。`],
    explanation: R`连续区间就是定义域区间 $(0,2)$。`
  };

  q['2022-1-7'] = {
    id: '2022-1-7', examId: '2022-2023-1', no: 7, section: '二、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '复合函数微分', difficulty: 1,
    stem: R`设 $y=e^{\cos x}$，则 $\mathrm dy=$ ____。`,
    blanks: [blank(R`-e^{\cos x}\sin x\,\mathrm dx`, R`-e^{cosx}sinx dx`, R`-sinx e^{cosx} dx`)],
    steps: [R`$y'=e^{\cos x}(\cos x)'=-e^{\cos x}\sin x$，所以 $\mathrm dy=-e^{\cos x}\sin x\,\mathrm dx$。`],
    explanation: R`先复合求导，再写成微分形式。`
  };

  q['2022-1-8'] = {
    id: '2022-1-8', examId: '2022-2023-1', no: 8, section: '二、填空题', type: 'blank',
    chapter: '不定积分', knowledge: '分部积分法', difficulty: 1,
    stem: R`已知 $f(x)=e^{-x}$，则 $\displaystyle\int xf(x)\,\mathrm dx=$ ____。`,
    blanks: [blank(R`-(x+1)e^{-x}+C`, R`-(x+1)e^(-x)+C`, R`-(x+1)e^{-x}+C`)],
    steps: [
      R`$\int xe^{-x}\mathrm dx=-\int x\,\mathrm d(e^{-x})=-xe^{-x}+\int e^{-x}\mathrm dx$。`,
      R`$=-xe^{-x}-e^{-x}+C=-(x+1)e^{-x}+C$。`
    ],
    explanation: R`取 $u=x,\ \mathrm dv=e^{-x}\mathrm dx$ 分部积分。`
  };

  q['2022-1-9'] = {
    id: '2022-1-9', examId: '2022-2023-1', no: 9, section: '二、填空题', type: 'blank',
    chapter: '定积分', knowledge: '变上限积分求导', difficulty: 2,
    stem: R`若 $\displaystyle\int_0^{x^2}f(t)\,\mathrm dt=x^2(1+x)$，则 $f(3)=$ ____。`,
    blanks: [blank(R`1+\frac{3\sqrt3}{2}`, R`1+3sqrt3/2`, R`1+3√3/2`, R`1+(3/2)sqrt3`)],
    steps: [
      R`两边对 $x$ 求导（$x>0$）：$2xf(x^2)=2x+3x^2$，所以 $f(x^2)=1+\frac32x$。`,
      R`令 $x=\sqrt3$，得 $f(3)=1+\frac{3\sqrt3}{2}$。`
    ],
    explanation: R`先对变上限积分求导得到 $f(x^2)$，再取 $x=\sqrt3$。`
  };

  q['2022-1-10'] = {
    id: '2022-1-10', examId: '2022-2023-1', no: 10, section: '二、填空题', type: 'blank',
    chapter: '定积分', knowledge: '分部积分法', difficulty: 1,
    stem: R`计算 $\displaystyle\int_{\frac\pi2}^{\pi}x^3\cos x\,\mathrm dx=$ ____。`,
    blanks: [blank(R`6+3\pi-3\pi^2-\frac{\pi^3}{8}`, R`6+3pi-3pi^2-pi^3/8`, R`6+3π-3π²-π³/8`)],
    steps: [
      R`$\int x^3\cos x\,\mathrm dx=x^3\sin x+3x^2\cos x-6x\sin x-6\cos x+C$。`,
      R`在 $\pi$ 处值为 $-3\pi^2+6$；在 $\frac\pi2$ 处值为 $\frac{\pi^3}{8}-3\pi$。`,
      R`相减得 $6+3\pi-3\pi^2-\frac{\pi^3}{8}$。`
    ],
    explanation: R`连续分部积分三次；注意上下限的顺序与 $\cos x$ 的符号。`
  };

  q['2022-1-11'] = {
    id: '2022-1-11', examId: '2022-2023-1', no: 11, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '无穷小代换求极限', difficulty: 1,
    stem: R`求 $\displaystyle\lim_{x\to0^+}\left(\frac1x-\frac1{e^x-1}\right)$。`,
    conclusion: R`$\frac12$。`,
    steps: [
      R`通分：$\frac{e^x-1-x}{x(e^x-1)}$。`,
      R`$e^x-1-x\sim\frac{x^2}{2}$，$x(e^x-1)\sim x^2$。`,
      R`所以极限为 $\frac12$。`
    ],
    explanation: R`$\infty-\infty$ 型先通分，再用二阶等价无穷小。`
  };

  q['2022-1-12'] = {
    id: '2022-1-12', examId: '2022-2023-1', no: 12, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '函数方程与导数', difficulty: 2,
    stem: R`设 $x>0$ 时，可导函数 $f(x)$ 满足 $f(x)+2f\left(\dfrac1x\right)=\dfrac3x$。求 $f'(x)$ 及 $y''$（其中 $y=f(x)$）。`,
    conclusion: R`$f(x)=2x-\frac1x$，$f'(x)=2+\frac1{x^2}$，$y''=-\frac2{x^3}$。`,
    steps: [
      R`把 $x$ 换成 $\frac1x$：$f(\frac1x)+2f(x)=3x$。`,
      R`与原式联立，消去 $f(\frac1x)$，得 $3f(x)=6x-\frac3x$，即 $f(x)=2x-\frac1x$。`,
      R`于是 $f'(x)=2+\frac1{x^2}$，$f''(x)=-\frac2{x^3}$。`
    ],
    explanation: R`函数方程用 $x\to1/x$ 再写一式，联立解出 $f(x)$。`
  };

  q['2022-1-13'] = {
    id: '2022-1-13', examId: '2022-2023-1', no: 13, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '二阶导数', difficulty: 1,
    stem: R`设 $y=e^{\frac x2}\cos x$，求 $y''$。`,
    conclusion: R`$y''=-e^{\frac x2}\left(\sin x+\frac34\cos x\right)$。`,
    steps: [
      R`$y'=e^{\frac x2}(\frac12\cos x-\sin x)$。`,
      R`$y''=e^{\frac x2}\left[\frac12(\frac12\cos x-\sin x)-\frac12\sin x-\cos x\right]$。`,
      R`化简得 $-e^{\frac x2}(\sin x+\frac34\cos x)$。`
    ],
    explanation: R`乘积求导两次，注意 $e^{x/2}$ 的导数带因子 $\frac12$。`
  };

  q['2022-1-14'] = {
    id: '2022-1-14', examId: '2022-2023-1', no: 14, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '连续函数求极限', difficulty: 1,
    stem: R`求 $\displaystyle\lim_{x\to0}\frac{x+1}{(x^3-1)(2+\cos x)}$。`,
    conclusion: R`$-\frac13$。`,
    steps: [R`分子趋于 $1$，分母趋于 $(-1)(3)=-3$，函数在 $x=0$ 连续，故极限为 $-\frac13$。`],
    explanation: R`不是未定式，直接代入即可。`
  };

  q['2022-1-15'] = {
    id: '2022-1-15', examId: '2022-2023-1', no: 15, section: '四、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '拆项积分', difficulty: 1,
    stem: R`求 $\displaystyle\int\frac{x+\arctan x}{1+x^2}\,\mathrm dx$。`,
    conclusion: R`$\frac12\ln(1+x^2)+\frac12(\arctan x)^2+C$。`,
    steps: [
      R`拆成 $\int\frac{x}{1+x^2}\mathrm dx+\int\frac{\arctan x}{1+x^2}\mathrm dx$。`,
      R`第一项为 $\frac12\ln(1+x^2)$；第二项令 $u=\arctan x$，得 $\frac12(\arctan x)^2$。`
    ],
    explanation: R`两项分别凑微分。`
  };

  q['2022-1-16'] = {
    id: '2022-1-16', examId: '2022-2023-1', no: 16, section: '四、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '有理函数积分', difficulty: 1,
    stem: R`求 $\displaystyle\int\frac{\mathrm dx}{x^2-5x+6}$。`,
    conclusion: R`$\ln\left|\dfrac{x-3}{x-2}\right|+C$。`,
    steps: [
      R`$\frac1{x^2-5x+6}=\frac1{(x-2)(x-3)}=\frac1{x-3}-\frac1{x-2}$。`,
      R`积分得 $\ln|x-3|-\ln|x-2|+C=\ln\left|\frac{x-3}{x-2}\right|+C$。`
    ],
    explanation: R`分母因式分解后拆成部分分式。`
  };

  q['2022-1-17'] = {
    id: '2022-1-17', examId: '2022-2023-1', no: 17, section: '四、计算题', type: 'calc',
    chapter: '定积分', knowledge: '直接积分法', difficulty: 1,
    stem: R`求 $\displaystyle\int_{\frac\pi3}^{\pi}\cos\left(x+\frac\pi3\right)\mathrm dx$。`,
    conclusion: R`$-\sqrt3$。`,
    steps: [R`原式 $=\left[\sin\left(x+\frac\pi3\right)\right]_{\pi/3}^{\pi}=\sin\frac{4\pi}3-\sin\frac{2\pi}3=-\sqrt3$。`],
    explanation: R`直接求原函数代入；注意两个角的正弦都为负/正。`
  };

  q['2022-1-18'] = {
    id: '2022-1-18', examId: '2022-2023-1', no: 18, section: '四、计算题', type: 'calc',
    chapter: '定积分', knowledge: '分部积分法', difficulty: 2,
    stem: R`求 $\displaystyle\int_0^1\arcsin x\,\mathrm dx$。`,
    conclusion: R`$\frac\pi2-1$。`,
    steps: [
      R`$\int\arcsin x\,\mathrm dx=x\arcsin x-\int\frac{x}{\sqrt{1-x^2}}\mathrm dx=x\arcsin x+\sqrt{1-x^2}+C$。`,
      R`代入 $0$ 到 $1$：$\left(\frac\pi2+0\right)-(0+1)=\frac\pi2-1$。`
    ],
    explanation: R`取 $u=\arcsin x,\ \mathrm dv=\mathrm dx$ 分部积分。`
  };

  q['2022-1-19'] = {
    id: '2022-1-19', examId: '2022-2023-1', no: 19, section: '五、解答题', type: 'calc',
    chapter: '定积分', knowledge: '平面图形面积', difficulty: 1,
    stem: R`求由抛物线 $y=1+x^2$ 与直线 $y=1+x$ 所围成的面积。`,
    conclusion: R`$\frac16$。`,
    steps: [
      R`联立得 $1+x^2=1+x$，即 $x(x-1)=0$，交点为 $x=0,1$。`,
      R`$S=\int_0^1[(1+x)-(1+x^2)]\mathrm dx=\int_0^1(x-x^2)\mathrm dx=\frac12-\frac13=\frac16$。`
    ],
    explanation: R`先求交点定积分限，再“上减下”积分。`
  };

  q['2022-1-20'] = {
    id: '2022-1-20', examId: '2022-2023-1', no: 20, section: '六、解答题', type: 'calc',
    chapter: '中值定理与导数应用', knowledge: '经济应用题（最大利润）', difficulty: 2,
    stem: R`某服装有限公司确定，为卖出 $x$ 套服装，其单价为 $p=150-0.5x$。同时确定生产 $x$ 套服装的总成本为 $C(x)=4000+0.25x^2$。（1）写出边际成本 $C'(x)$ 的表达式；（2）求总利润 $L(x)$ 以及边际利润 $L'(x)$；（3）服装产量 $x$ 为多少时，利润达到最大化，并求出最大利润。`,
    conclusion: R`（1）$C'(x)=0.5x$；（2）$L(x)=-0.75x^2+150x-4000$，$L'(x)=-1.5x+150$；（3）$x=100$ 时利润最大，最大利润 $3500$。`,
    steps: [
      R`（1）$C'(x)=0.5x$。`,
      R`（2）收入 $R=xp=150x-0.5x^2$，所以 $L=R-C=-0.75x^2+150x-4000$，$L'=-1.5x+150$。`,
      R`（3）令 $L'=0$ 得 $x=100$；$L''=-1.5<0$，为最大值。$L(100)=3500$。`
    ],
    explanation: R`利润=收入-成本；收入=单价×销量。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2022-2023-1',
    name: '2022–2023 学年第一学期《高等数学》期末试卷',
    short: '2022-2023 第一学期',
    duration: 120,
    desc: '本试卷共 2 页（扫描件），20 道题。',
    sections: [
      { title: '一、选择题', qids: ['2022-1-1', '2022-1-2', '2022-1-3', '2022-1-4', '2022-1-5'] },
      { title: '二、填空题', qids: ['2022-1-6', '2022-1-7', '2022-1-8', '2022-1-9', '2022-1-10'] },
      { title: '三、计算题', qids: ['2022-1-11', '2022-1-12', '2022-1-13', '2022-1-14'] },
      { title: '四、计算题', qids: ['2022-1-15', '2022-1-16', '2022-1-17', '2022-1-18'] },
      { title: '五、解答题', qids: ['2022-1-19'] },
      { title: '六、解答题', qids: ['2022-1-20'] }
    ]
  });
})();
