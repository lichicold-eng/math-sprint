/* 中国地质大学（北京）2017–2018 学年第一学期《高等数学》期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const q = {};

  q['2017-1-1'] = {
    id: '2017-1-1', examId: '2017-2018-1', no: 1, section: '一、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '极限计算（重要极限与有界量）', difficulty: 1,
    stem: R`$\displaystyle\lim_{x\to0}\left(\frac{\sin2x}{x}-x\sin\frac2x\right)=$ ____。`,
    blanks: [blank(R`2`, R`2`)],
    steps: [
      R`$\lim_{x\to0}\frac{\sin2x}{x}=2$。`,
      R`$x\to0$ 时 $x$ 是无穷小，$\sin\frac2x$ 有界，故 $x\sin\frac2x\to0$。`,
      R`原极限 $=2-0=2$。`
    ],
    explanation: R`无穷小乘有界量仍为无穷小。`
  };

  q['2017-1-2'] = {
    id: '2017-1-2', examId: '2017-2018-1', no: 2, section: '一、填空题', type: 'blank',
    chapter: '中值定理与导数应用', knowledge: '罗尔定理', difficulty: 1,
    stem: R`设函数 $f(x)=x^2-1$，则 $f(x)$ 在区间 $[-1,1]$ 上满足罗尔定理的点 $\xi=$ ____。`,
    blanks: [blank(R`0`, R`0`)],
    steps: [R`$f(-1)=f(1)=0$，$f'(x)=2x$，令 $f'(\xi)=0$ 得 $\xi=0$。`],
    explanation: R`罗尔定理中 $\xi$ 是导数为零的内点。`
  };

  q['2017-1-3'] = {
    id: '2017-1-3', examId: '2017-2018-1', no: 3, section: '一、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '铅直渐近线', difficulty: 1,
    stem: R`曲线 $y=\dfrac{2x}{x-1}$，则该曲线的铅直渐近线为 ____。`,
    blanks: [blank(R`x=1`, R`x=1`, R`x = 1`)],
    steps: [R`$x\to1$ 时分母趋于 $0$、分子趋于 $2$，函数值趋于无穷，故铅直渐近线为 $x=1$。`],
    explanation: R`找使分母为零且分子不为零的点。`
  };

  q['2017-1-4'] = {
    id: '2017-1-4', examId: '2017-2018-1', no: 4, section: '一、填空题', type: 'blank',
    chapter: '定积分', knowledge: '变限积分求导', difficulty: 2,
    stem: R`设 $f(x)=\displaystyle\int_0^x\sin t^2\,\mathrm dt$，则 $f'(x^2)=$ ____。`,
    blanks: [blank(R`\sin(x^4)`, R`sin(x^4)`, R`sinx^4`, R`\sin x^4`)],
    steps: [
      R`由变上限积分求导，$f'(u)=\sin u^2$。`,
      R`把 $u=x^2$ 代入：$f'(x^2)=\sin(x^2)^2=\sin x^4$。`
    ],
    explanation: R`先求 $f'(u)$，再以 $x^2$ 替换变量；这里不是 $(f(x^2))'$。`
  };

  q['2017-1-5'] = {
    id: '2017-1-5', examId: '2017-2018-1', no: 5, section: '一、填空题', type: 'blank',
    chapter: '定积分', knowledge: '对称区间定积分与几何意义', difficulty: 2,
    stem: R`$\displaystyle\int_{-1}^1\left(\sqrt{1-x^2}+x\cos x\right)\mathrm dx=$ ____。`,
    blanks: [blank(R`\frac\pi2`, R`pi/2`, R`π/2`, R`\pi/2`)],
    steps: [
      R`$x\cos x$ 是奇函数，在 $[-1,1]$ 上积分为 $0$。`,
      R`$\int_{-1}^1\sqrt{1-x^2}\mathrm dx$ 是单位半圆面积，等于 $\frac\pi2$。`
    ],
    explanation: R`对称区间上奇函数积分为零；偶函数部分可用几何意义。`
  };

  q['2017-1-6'] = {
    id: '2017-1-6', examId: '2017-2018-1', no: 6, section: '二、选择题', type: 'choice',
    chapter: '定积分', knowledge: '反常积分收敛性', difficulty: 1,
    stem: R`反常积分 $\displaystyle\int_0^{+\infty}e^{-x}\,\mathrm dx=$（　　）.`,
    options: [R`$-1$`, R`$0$`, R`$1$`, R`$\infty$`],
    answer: 'C',
    steps: [R`$\int_0^{+\infty}e^{-x}\mathrm dx=[-e^{-x}]_0^{+\infty}=0-(-1)=1$。`],
    explanation: R`直接求原函数并代入上下限。选 <strong>C</strong>。`
  };

  q['2017-1-7'] = {
    id: '2017-1-7', examId: '2017-2018-1', no: 7, section: '二、选择题', type: 'choice',
    chapter: '函数与极限', knowledge: '收敛数列与子数列', difficulty: 1,
    stem: R`设数列 $\{x_n\}$ 收敛，则下列结论不正确的是（　　）.`,
    options: [R`$\{x_n\}$ 单调`, R`$\{x_n\}$ 有界`, R`$\{x_{2n}\}$ 收敛`, R`$\{-x_n\}$ 收敛`],
    answer: 'A',
    steps: [
      R`收敛数列必有界、任一子列收敛、数乘后仍收敛，所以 B、C、D 正确。`,
      R`收敛不一定单调，例如 $x_n=\frac{(-1)^n}{n}$。`
    ],
    explanation: R`收敛只保证有界和子列收敛，不保证单调。选 <strong>A</strong>。`
  };

  q['2017-1-8'] = {
    id: '2017-1-8', examId: '2017-2018-1', no: 8, section: '二、选择题', type: 'choice',
    chapter: '中值定理与导数应用', knowledge: '拐点个数', difficulty: 1,
    stem: R`曲线 $y=x^4-2x^2$ 的拐点的个数为（　　）.`,
    options: [R`$0$`, R`$1$`, R`$2$`, R`$3$`],
    answer: 'C',
    steps: [
      R`$y'=4x^3-4x$，$y''=12x^2-4$。`,
      R`$y''=0$ 得 $x=\pm\frac1{\sqrt3}$，两侧 $y''$ 变号，所以有 $2$ 个拐点。`
    ],
    explanation: R`拐点看二阶导数变号的点。选 <strong>C</strong>。`
  };

  q['2017-1-9'] = {
    id: '2017-1-9', examId: '2017-2018-1', no: 9, section: '二、选择题', type: 'choice',
    chapter: '不定积分', knowledge: '原函数概念', difficulty: 1,
    stem: R`函数 $y=\dfrac1{2x}\ (x>0)$ 的一个原函数为（　　）.`,
    options: [R`$\ln2x$`, R`$\ln(2+x)$`, R`$\ln x^2$`, R`$\ln\sqrt x$`],
    answer: 'D',
    steps: [
      R`$(\ln\sqrt x)'=(\frac12\ln x)'=\frac1{2x}$。`,
      R`其余选项求导分别为 $\frac1x$、$\frac1{2+x}$、$\frac2x$。`
    ],
    explanation: R`逐项求导检验。选 <strong>D</strong>。`
  };

  q['2017-1-10'] = {
    id: '2017-1-10', examId: '2017-2018-1', no: 10, section: '二、选择题', type: 'choice',
    chapter: '函数与极限', knowledge: '可去间断点', difficulty: 2,
    stem: R`设函数 $f(x)=\dfrac{\ln(1+x^2)}{x^4-x^2}$，则函数 $f(x)$ 的可去间断点为 $x=$（　　）.`,
    options: [R`$-1$`, R`$0$`, R`$1$`, R`$\pm1$`],
    answer: 'B',
    steps: [
      R`分母 $x^2(x^2-1)$ 的零点是 $x=0,\pm1$。`,
      R`$x\to0$ 时分子 $\ln(1+x^2)\sim x^2$，分母 $\sim -x^2$，极限为 $-1$，故 $x=0$ 是可去间断点。`,
      R`$x\to\pm1$ 时分子趋于 $\ln2\ne0$、分母趋于 $0$，为无穷间断点。`
    ],
    explanation: R`左右极限存在且相等（或可补充定义）的间断点是可去间断点。选 <strong>B</strong>。`
  };

  q['2017-1-11'] = {
    id: '2017-1-11', examId: '2017-2018-1', no: 11, section: '二、选择题', type: 'choice',
    chapter: '常微分方程', knowledge: '线性微分方程解的叠加', difficulty: 2,
    stem: R`设 $y_1$ 与 $y_2$ 是方程 $y'+2xy=x^2$ 的解，则以 $y_1+y_2$ 为解的方程是（　　）.`,
    options: [R`$y'+2xy=0$`, R`$y'-2xy=0$`, R`$y'-2xy=2x^2$`, R`$y'+2xy=2x^2$`],
    answer: 'D',
    steps: [
      R`$(y_1+y_2)'+2x(y_1+y_2)=(y_1'+2xy_1)+(y_2'+2xy_2)=x^2+x^2=2x^2$。`
    ],
    explanation: R`线性方程的解相加减，右端项也相加减。选 <strong>D</strong>。`
  };

  q['2017-1-12'] = {
    id: '2017-1-12', examId: '2017-2018-1', no: 12, section: '二、选择题', type: 'choice',
    chapter: '导数与微分', knowledge: '分段函数可导性', difficulty: 2,
    stem: R`已知 $f(x)=\begin{cases}x^2,&x\le0,\\ax+b,&x>0\end{cases}$ 在 $x=0$ 处可导，其中 $a,b$ 为常数，则（　　）.`,
    options: [R`$a=0,b=0$`, R`$a=0,b=1$`, R`$a=1,b=0$`, R`$a=1,b=1$`],
    answer: 'A',
    steps: [
      R`可导必连续：$f(0)=0$，右极限 $b$，所以 $b=0$。`,
      R`左导数 $f'_-(0)=2x|_{0}=0$，右导数 $f'_+(0)=a$，故 $a=0$。`
    ],
    explanation: R`分段点可导需同时满足连续与左右导数相等。选 <strong>A</strong>。`
  };

  q['2017-1-13'] = {
    id: '2017-1-13', examId: '2017-2018-1', no: 13, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '等价无穷小求极限', difficulty: 1,
    stem: R`求 $\displaystyle\lim_{x\to0}\frac{\sqrt{1+2x}-1}{\ln(1+x)}$。`,
    conclusion: R`$1$。`,
    steps: [
      R`$x\to0$ 时 $\sqrt{1+2x}-1\sim\frac12\cdot2x=x$，$\ln(1+x)\sim x$。`,
      R`原极限 $=\lim_{x\to0}\frac{x}{x}=1$。`
    ],
    explanation: R`根式与对数均使用一阶等价无穷小。`
  };

  q['2017-1-14'] = {
    id: '2017-1-14', examId: '2017-2018-1', no: 14, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '通分与泰勒展开', difficulty: 2,
    stem: R`求 $\displaystyle\lim_{x\to0}\left(\frac1{\sin^2x}-\frac1{x\sin x}\right)$。`,
    conclusion: R`$\frac16$。`,
    steps: [
      R`通分：$\frac{x-\sin x}{x\sin^2x}$。`,
      R`$x-\sin x\sim\frac{x^3}{6}$，$x\sin^2x\sim x^3$。`,
      R`所以极限为 $\frac16$。`
    ],
    explanation: R`$\infty-\infty$ 型先通分，再用三阶等价无穷小。`
  };

  q['2017-1-15'] = {
    id: '2017-1-15', examId: '2017-2018-1', no: 15, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '参数方程与隐函数求导', difficulty: 3,
    stem: R`函数 $y=f(x)$ 由方程 $\begin{cases}x=e^t+t,\\\ln(t^2+y^2)=2\arctan\dfrac yt\end{cases}$ 确定，求 $\dfrac{\mathrm dy}{\mathrm dx}$。`,
    conclusion: R`$\dfrac{\mathrm dy}{\mathrm dx}=\dfrac{t+y}{(t-y)(e^t+1)}$。`,
    steps: [
      R`第二式两边对 $t$ 求导：$\frac{2t+2yy'}{t^2+y^2}=2\cdot\frac{1}{1+(y/t)^2}\cdot\frac{y't-y}{t^2}$，化简得 $\frac{t+yy'}{t^2+y^2}=\frac{ty'-y}{t^2+y^2}$。`,
      R`于是 $t+yy'=ty'-y$，解得 $y'_t=\frac{t+y}{t-y}$。`,
      R`又 $x'_t=e^t+1$，所以 $\frac{\mathrm dy}{\mathrm dx}=\frac{y'_t}{x'_t}=\frac{t+y}{(t-y)(e^t+1)}$。`
    ],
    explanation: R`第二式是 $t,y$ 的关系，先求 $\frac{\mathrm dy}{\mathrm dt}$；再除以 $\frac{\mathrm dx}{\mathrm dt}$。`
  };

  q['2017-1-16'] = {
    id: '2017-1-16', examId: '2017-2018-1', no: 16, section: '四、解答题', type: 'calc',
    chapter: '不定积分', knowledge: '基本积分公式', difficulty: 1,
    stem: R`求不定积分 $\displaystyle\int\frac{x+1}{\sqrt{1-x^2}}\,\mathrm dx$。`,
    conclusion: R`$-\sqrt{1-x^2}+\arcsin x+C$。`,
    steps: [
      R`拆成 $\int\frac{x}{\sqrt{1-x^2}}\mathrm dx+\int\frac1{\sqrt{1-x^2}}\mathrm dx$。`,
      R`第一项令 $u=1-x^2$，得 $-\sqrt{1-x^2}$；第二项为 $\arcsin x$。`,
      R`合并得 $-\sqrt{1-x^2}+\arcsin x+C$。`
    ],
    explanation: R`分子两项分别对应反正弦与根式换元。`
  };

  q['2017-1-17'] = {
    id: '2017-1-17', examId: '2017-2018-1', no: 17, section: '四、解答题', type: 'calc',
    chapter: '定积分', knowledge: '分段函数的定积分', difficulty: 2,
    stem: R`设 $f(x)=\begin{cases}x,&x\ge1,\\x^2,&x<1,\end{cases}$ 求 $\displaystyle\int_1^3f(x-1)\,\mathrm dx$。`,
    conclusion: R`$\dfrac{11}{6}$。`,
    steps: [
      R`令 $u=x-1$，则积分化为 $\int_0^2f(u)\mathrm du$。`,
      R`$u\in[0,1)$ 时 $f(u)=u^2$；$u\in[1,2]$ 时 $f(u)=u$。`,
      R`积分 $=\int_0^1u^2\mathrm du+\int_1^2u\,\mathrm du=\frac13+\frac32=\frac{11}{6}$。`
    ],
    explanation: R`先换元把积分区间改成 $f$ 的分段点两侧，再分段积分。`
  };

  q['2017-1-18'] = {
    id: '2017-1-18', examId: '2017-2018-1', no: 18, section: '四、解答题', type: 'calc',
    chapter: '常微分方程', knowledge: '齐次方程', difficulty: 2,
    stem: R`解微分方程 $y'=\dfrac{x^2+y^2}{xy}$。`,
    conclusion: R`$y^2=x^2\left(2\ln|x|+C\right)$（或 $y^2=2x^2\ln|x|+Cx^2$）。`,
    steps: [
      R`令 $y=vx$，则 $y'=v+xv'$，方程化为 $v+xv'=\frac1v+v$。`,
      R`所以 $xv'=\frac1v$，分离变量 $v\,\mathrm dv=\frac{\mathrm dx}{x}$。`,
      R`积分得 $\frac{v^2}{2}=\ln|x|+C_1$，即 $y^2=x^2(2\ln|x|+C)$。`
    ],
    explanation: R`分子分母同除以 $x$ 可看出是 $y/x$ 的函数，用 $v=y/x$ 换元。`
  };

  q['2017-1-19'] = {
    id: '2017-1-19', examId: '2017-2018-1', no: 19, section: '四、解答题', type: 'calc',
    chapter: '常微分方程', knowledge: '二阶常系数非齐次线性方程', difficulty: 2,
    stem: R`解微分方程 $y''-2y'+y=e^x$。`,
    conclusion: R`$y=(C_1+C_2x)e^x+\dfrac12x^2e^x$。`,
    steps: [
      R`特征方程 $r^2-2r+1=(r-1)^2=0$，齐次通解 $(C_1+C_2x)e^x$。`,
      R`右端 $e^x$ 中 $\lambda=1$ 是二重特征根，设特解 $y^*=Ax^2e^x$。`,
      R`代入得 $2Ae^x=e^x$，$A=\frac12$，通解为 $(C_1+C_2x)e^x+\frac12x^2e^x$。`
    ],
    explanation: R`非齐次项为 $e^{\lambda x}$ 时，重根需乘 $x^2$。`
  };

  q['2017-1-20'] = {
    id: '2017-1-20', examId: '2017-2018-1', no: 20, section: '四、解答题', type: 'calc',
    chapter: '定积分', knowledge: '旋转体体积（柱壳法）', difficulty: 2,
    stem: R`设平面图形由 $y=e^x,\ x=1,\ x$ 轴与 $y$ 轴所围，求此平面图形绕 $y$ 轴旋转一周所得的旋转体的体积。`,
    conclusion: R`$2\pi$。`,
    steps: [
      R`取柱壳：$V=2\pi\int_0^1x\cdot e^x\,\mathrm dx$。`,
      R`$\int_0^1xe^x\mathrm dx=[(x-1)e^x]_0^1=0-(-1)=1$。`,
      R`所以 $V=2\pi$。`
    ],
    explanation: R`绕 $y$ 轴旋转、区域由 $y=f(x)$ 与 $x$ 轴围成时用柱壳法 $2\pi\int xf(x)\mathrm dx$。`
  };

  q['2017-1-21'] = {
    id: '2017-1-21', examId: '2017-2018-1', no: 21, section: '四、解答题', type: 'calc',
    chapter: '中值定理与导数应用', knowledge: '函数的最值', difficulty: 3,
    stem: R`设 $a>1$，$f(x)=e^x\ln a-ax$ 的驻点为 $x(a)$，当 $a$ 为何值时，驻点 $x(a)$ 最小？`,
    conclusion: R`当 $a=e$ 时，驻点 $x(a)$ 最小，最小值为 $1$。`,
    steps: [
      R`$f'(x)=e^x\ln a-a=0$，得 $e^x=\frac a{\ln a}$，故 $x(a)=\ln\frac a{\ln a}=\ln a-\ln\ln a$。`,
      R`$x'(a)=\frac1a-\frac1{a\ln a}=\frac{\ln a-1}{a\ln a}$，令 $x'(a)=0$ 得 $a=e$。`,
      R`当 $1<a<e$ 时 $x'(a)<0$，当 $a>e$ 时 $x'(a)>0$，所以 $a=e$ 时取最小值。`
    ],
    explanation: R`把驻点写成 $a$ 的函数，再对 $a$ 求导求极小值。`
  };

  q['2017-1-22'] = {
    id: '2017-1-22', examId: '2017-2018-1', no: 22, section: '五、证明题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '利用导数证明不等式', difficulty: 3,
    stem: R`设 $0<a<x$，证明 $\dfrac{\ln x-\ln a}{x-a}>\dfrac{2a}{x^2+a^2}$。`,
    conclusion: R`令 $t=\dfrac xa>1$，不等式等价于 $\ln t>\dfrac{2(t-1)}{t^2+1}$。`,
    steps: [
      R`设 $t=\frac xa>1$，原不等式等价于 $\ln t>\frac{2(t-1)}{t^2+1}$。`,
      R`令 $g(t)=\ln t-\frac{2(t-1)}{t^2+1}$，则 $g(1)=0$。`,
      R`$g'(t)=\frac1t-\frac{2(-t^2+2t+1)}{(t^2+1)^2}=\frac{t^4+2t^3-2t^2-2t+1}{t(t^2+1)^2}$。`,
      R`令 $P(t)=t^4+2t^3-2t^2-2t+1$，有 $P(1)=0$，且 $P'(t)=4t^3+6t^2-4t-2>0\ (t>1)$，故 $P(t)>0$，$g'(t)>0$。`,
      R`所以 $t>1$ 时 $g(t)>g(1)=0$，原不等式成立。`
    ],
    explanation: R`齐次化令 $t=x/a$ 后构造差函数，证明 $g(t)>0$。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2017-2018-1',
    name: '2017–2018 学年第一学期期末试卷',
    short: '2017-2018 第一学期',
    duration: 120,
    desc: '本试卷共 4 页，22 道题。',
    sections: [
      { title: '一、填空题', qids: ['2017-1-1', '2017-1-2', '2017-1-3', '2017-1-4', '2017-1-5'] },
      { title: '二、选择题', qids: ['2017-1-6', '2017-1-7', '2017-1-8', '2017-1-9', '2017-1-10', '2017-1-11', '2017-1-12'] },
      { title: '三、计算题', qids: ['2017-1-13', '2017-1-14', '2017-1-15'] },
      { title: '四、解答题', qids: ['2017-1-16', '2017-1-17', '2017-1-18', '2017-1-19', '2017-1-20', '2017-1-21'] },
      { title: '五、证明题', qids: ['2017-1-22'] }
    ]
  });
})();
