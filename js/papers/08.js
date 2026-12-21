/* 中国地质大学（北京）2023–2024 学年第一学期《高等数学》期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const judge = (answer, ...rest) => answer;
  const q = {};

  q['2023-1-1'] = {
    id: '2023-1-1', examId: '2023-2024-1', no: 1, section: '一、是非题', type: 'choice',
    chapter: '函数与极限', knowledge: '绝对值极限与原极限', difficulty: 2,
    stem: R`若 $\displaystyle\lim_{\substack{x\to x_0\\ (x\to\infty)}}|f(x)|$ 存在，则 $\displaystyle\lim_{\substack{x\to x_0\\ (x\to\infty)}}f(x)$ 也存在。`,
    options: [R`正确`, R`错误`],
    answer: 'B',
    steps: [
      R`错误。例如 $f(x)=\frac{x}{|x|}\ (x\ne0)$，在 $x_0=0$ 处 $|f(x)|\equiv1$，极限存在，但 $f(x)$ 的左极限为 $-1$、右极限为 $1$，原极限不存在。`
    ],
    explanation: R`绝对值极限存在不能控制符号的振荡，不能推出原极限存在。`
  };

  q['2023-1-2'] = {
    id: '2023-1-2', examId: '2023-2024-1', no: 2, section: '一、是非题', type: 'choice',
    chapter: '函数与极限', knowledge: '分段函数的连续性', difficulty: 2,
    stem: R`$f(x)=\begin{cases}\dfrac{x^2-1}{x^3-1},&x\ne1,\\[2mm]\dfrac23,&x=1,\end{cases}$ 因为 $\dfrac{x^2-1}{x^3-1}$ 在 $x=1$ 处无定义，所以 $f(x)$ 在 $x=1$ 处不连续。`,
    options: [R`正确`, R`错误`],
    answer: 'B',
    steps: [
      R`$x\to1$ 时 $\frac{x^2-1}{x^3-1}=\frac{x+1}{x^2+x+1}\to\frac{2}{3}$。`,
      R`该极限等于 $f(1)=\frac23$，所以 $f(x)$ 在 $x=1$ 处连续。`
    ],
    explanation: R`分段点是否连续看极限是否等于函数值，而不是看未变形分式本身是否有定义。`
  };

  q['2023-1-3'] = {
    id: '2023-1-3', examId: '2023-2024-1', no: 3, section: '一、是非题', type: 'choice',
    chapter: '导数与微分', knowledge: '微分的几何意义', difficulty: 1,
    stem: R`当 $\Delta y$ 为曲线 $y=f(x)$（可微）上点的纵坐标增量时，$\mathrm dy$ 就是曲线在该点切线上点（有相同的 $\Delta x$）的纵坐标增量。`,
    options: [R`正确`, R`错误`],
    answer: 'A',
    steps: [R`微分 $\mathrm dy=f'(x)\Delta x$ 正是切线在 $x$ 变化 $\Delta x$ 时的纵坐标变化量。`],
    explanation: R`这是微分的几何意义：$\mathrm dy$ 是切线增量，$\Delta y$ 是曲线增量。`
  };

  q['2023-1-4'] = {
    id: '2023-1-4', examId: '2023-2024-1', no: 4, section: '一、是非题', type: 'choice',
    chapter: '不定积分', knowledge: '基本积分公式', difficulty: 1,
    stem: R`$\displaystyle\int\sin^2x\,\mathrm dx=\frac13\sin^3x+C$。`,
    options: [R`正确`, R`错误`],
    answer: 'B',
    steps: [
      R`$\frac13\sin^3x$ 的导数是 $\sin^2x\cos x$，不是 $\sin^2x$。`,
      R`$\int\sin^2x\,\mathrm dx=\int\frac{1-\cos2x}{2}\mathrm dx=\frac x2-\frac{\sin2x}{4}+C$。`
    ],
    explanation: R`注意被积函数是否含 $\cos x$；$\frac13\sin^3x$ 对应的是 $\int\sin^2x\cos x\,\mathrm dx$。`
  };

  q['2023-1-5'] = {
    id: '2023-1-5', examId: '2023-2024-1', no: 5, section: '一、是非题', type: 'choice',
    chapter: '导数与微分', knowledge: '复合函数可导性', difficulty: 2,
    stem: R`设 $g(x)$ 在点 $x_0$ 处不可导，$u_0=g(x_0)$，而 $f(u)$ 在 $u_0$ 处可导，那么 $f[g(x)]$ 在点 $x_0$ 处一定不可导。`,
    options: [R`正确`, R`错误`],
    answer: 'B',
    steps: [
      R`错误。取 $g(x)=|x|$ 在 $x_0=0$ 不可导，$f(u)=u^2$ 处处可导，则 $f(g(x))=x^2$ 在 $x=0$ 可导。`
    ],
    explanation: R`外层函数可导可以“平滑”内层的不可导。`
  };

  q['2023-1-6'] = {
    id: '2023-1-6', examId: '2023-2024-1', no: 6, section: '二、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '等价无穷小', difficulty: 1,
    stem: R`设 $\alpha(x),\beta(x)$ 都是在给定趋向下的无穷小，$\alpha(x)\sim\beta(x)$，则在给定趋向下 $\displaystyle\lim\frac{\alpha(x)-\beta(x)}{\alpha(x)}=$ ____。`,
    blanks: [blank(R`0`, R`0`)],
    steps: [R`$\frac{\alpha-\beta}{\alpha}=1-\frac{\beta}{\alpha}\to1-1=0$。`],
    explanation: R`等价无穷小之比趋于 $1$。`
  };

  q['2023-1-7'] = {
    id: '2023-1-7', examId: '2023-2024-1', no: 7, section: '二、填空题', type: 'blank',
    chapter: '中值定理与导数应用', knowledge: '拐点条件', difficulty: 2,
    stem: R`$a=$ ____，$b=$ ____ 时，点 $(1,3)$ 为曲线 $y=ax^3+bx^2$ 的拐点。`,
    blanks: [blank(R`-\frac32`, R`-3/2`, R`-1.5`), blank(R`\frac92`, R`9/2`, R`4.5`)],
    steps: [
      R`$y''=6ax+2b$，$y''(1)=0\Rightarrow 6a+2b=0\Rightarrow b=-3a$。`,
      R`点 $(1,3)$ 在曲线上：$a+b=3$，联立得 $a=-\frac32,\ b=\frac92$。`
    ],
    explanation: R`拐点既要满足二阶导数为零，又要在曲线上。`
  };

  q['2023-1-8'] = {
    id: '2023-1-8', examId: '2023-2024-1', no: 8, section: '二、填空题', type: 'blank',
    chapter: '中值定理与导数应用', knowledge: '极值点条件', difficulty: 2,
    stem: R`已知函数 $f(x)=e^{-x}\ln ax$ 在 $x=\dfrac12$ 处有极值，则 $a=$ ____。`,
    blanks: [blank(R`2e^2`, R`2e^2`, R`2e²`, R`2 e^2`)],
    steps: [
      R`$f'(x)=-e^{-x}\ln(ax)+e^{-x}\cdot\frac1x=e^{-x}\left(\frac1x-\ln ax\right)$。`,
      R`$f'(\frac12)=0\Rightarrow2-\ln\frac a2=0\Rightarrow\frac a2=e^2\Rightarrow a=2e^2$。`
    ],
    explanation: R`极值点处导数为零；同时注意 $\ln(ax)$ 要求 $a>0$。`
  };

  q['2023-1-9'] = {
    id: '2023-1-9', examId: '2023-2024-1', no: 9, section: '二、填空题', type: 'blank',
    chapter: '不定积分', knowledge: '基本积分公式', difficulty: 1,
    stem: R`$\displaystyle\int\tan^2x\,\mathrm dx=$ ____。`,
    blanks: [blank(R`\tan x-x+C`, R`tanx-x+C`, R`tan x - x + C`)],
    steps: [R`$\tan^2x=\sec^2x-1$，积分得 $\tan x-x+C$。`],
    explanation: R`利用 $\tan^2x=\sec^2x-1$。`
  };

  q['2023-1-10'] = {
    id: '2023-1-10', examId: '2023-2024-1', no: 10, section: '二、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '高阶导数', difficulty: 2,
    stem: R`已知 $y=a^{bx}$，则 $y^{(n)}=$ ____。`,
    blanks: [blank(R`a^{bx}(b\ln a)^n`, R`a^(bx)*(b lna)^n`, R`a^{bx}(b ln a)^n`, R`a^(bx)(blna)^n`)],
    steps: [R`$y'=a^{bx}b\ln a$，每求导一次乘一个 $b\ln a$，故 $y^{(n)}=a^{bx}(b\ln a)^n$。`],
    explanation: R`指数函数的高阶导数每次产生相同因子。`
  };

  q['2023-1-11'] = {
    id: '2023-1-11', examId: '2023-2024-1', no: 11, section: '三、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '凑微分法', difficulty: 1,
    stem: R`计算 $\displaystyle\int\frac{\sin x}{(1+\cos x)^4}\,\mathrm dx$。`,
    conclusion: R`$\dfrac{1}{3(1+\cos x)^3}+C$。`,
    steps: [
      R`令 $u=1+\cos x$，$\mathrm du=-\sin x\,\mathrm dx$。`,
      R`原式 $=-\int u^{-4}\mathrm du=\frac13u^{-3}+C=\frac{1}{3(1+\cos x)^3}+C$。`
    ],
    explanation: R`$\sin x\,\mathrm dx=-\mathrm d(1+\cos x)$。`
  };

  q['2023-1-12'] = {
    id: '2023-1-12', examId: '2023-2024-1', no: 12, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '复合函数的定义域', difficulty: 2,
    stem: R`设 $f(x)=\dfrac1{x-1}$，求 $f[f(x)]$ 的定义域。`,
    conclusion: R`$\{x\mid x\ne1,\ x\ne2\}$。`,
    steps: [
      R`$f[f(x)]=\dfrac{1}{\frac1{x-1}-1}=\dfrac{x-1}{2-x}$。`,
      R`需要 $x\ne1$（内层有定义）且 $\frac1{x-1}\ne1$（外层有定义），即 $x\ne2$。`,
      R`所以定义域为 $x\ne1$ 且 $x\ne2$。`
    ],
    explanation: R`复合函数定义域要同时保证内层函数值和作为外层自变量时都有意义。`
  };

  q['2023-1-13'] = {
    id: '2023-1-13', examId: '2023-2024-1', no: 13, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '等价无穷小求极限', difficulty: 1,
    stem: R`求 $\displaystyle\lim_{x\to0}\frac{1-\cos2x}{x\sin2x}$。`,
    conclusion: R`$1$。`,
    steps: [
      R`$1-\cos2x=2\sin^2x\sim2x^2$。`,
      R`$x\sin2x\sim2x^2$。所以极限为 $1$。`
    ],
    explanation: R`分子分母都是二阶无穷小。`
  };

  q['2023-1-14'] = {
    id: '2023-1-14', examId: '2023-2024-1', no: 14, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '连续函数求极限', difficulty: 1,
    stem: R`求 $\displaystyle\lim_{x\to0}\left(\sqrt{1+x^2}-x\right)$。`,
    conclusion: R`$1$。`,
    steps: [R`$x\to0$ 时 $\sqrt{1+x^2}\to1$，故极限 $=1-0=1$。`],
    explanation: R`根号内趋于 $1$，不是未定式。`
  };

  q['2023-1-15'] = {
    id: '2023-1-15', examId: '2023-2024-1', no: 15, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '数列极限与子列', difficulty: 3,
    stem: R`设 $\displaystyle x_n=\begin{cases}\dfrac{n}{\sqrt{1+n^2}},&n=3k-2,\\[2mm]\dfrac{n+(-1)^n}{n},&n=3k-1,\\[2mm]\sqrt[3]{2},&n=3k,\end{cases}$ 求 $\displaystyle\lim_{n\to\infty}x_n$。`,
    conclusion: R`极限不存在。`,
    steps: [
      R`子列 $n=3k-2$：$\frac{n}{\sqrt{1+n^2}}\to1$。`,
      R`子列 $n=3k-1$：$1+\frac{(-1)^n}{n}\to1$。`,
      R`子列 $n=3k$：$x_n=\sqrt[3]2\to\sqrt[3]2$。`,
      R`两个子列极限不同（$1\ne\sqrt[3]2$），所以原数列极限不存在。`
    ],
    explanation: R`分段数列要分别看各子列的极限；子列极限不一致则原极限不存在。`
  };

  q['2023-1-16'] = {
    id: '2023-1-16', examId: '2023-2024-1', no: 16, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '左右导数', difficulty: 2,
    stem: R`设 $f(x)=\sqrt{\sin x^2}$，求 $f(x)$ 在 $x=0$ 处的左右导数。`,
    conclusion: R`左导数 $=-1$，右导数 $=1$。`,
    steps: [
      R`$f(0)=0$。当 $x\to0$ 时 $\sin x^2\sim x^2$，所以 $f(x)\sim|x|$。`,
      R`右导数：$\lim_{x\to0^+}\frac{\sqrt{\sin x^2}}{x}=\lim_{x\to0^+}\frac{x}{x}=1$。`,
      R`左导数：$\lim_{x\to0^-}\frac{\sqrt{\sin x^2}}{x}=\lim_{x\to0^-}\frac{-x}{x}=-1$。`
    ],
    explanation: R`$\sqrt{x^2}=|x|$ 在 $0$ 点左右符号不同，所以左右导数分别为 $\pm1$。`
  };

  q['2023-1-17'] = {
    id: '2023-1-17', examId: '2023-2024-1', no: 17, section: '三、计算题', type: 'calc',
    chapter: '函数与极限', knowledge: '$1^\infty$ 型极限', difficulty: 2,
    stem: R`求 $\displaystyle\lim_{x\to\frac\pi4}\left(1+\ln\tan x\right)^{\frac1{1-\tan x}}$。`,
    conclusion: R`$e^{-1}$。`,
    steps: [
      R`令 $u=\tan x-1\to0$，则 $\tan x=1+u$，$\ln\tan x=\ln(1+u)\sim u$，$\ln(1+\ln\tan x)\sim u$。`,
      R`指数 $\frac1{1-\tan x}=-\frac1u$，故原式 $=\exp\left(\lim_{u\to0}\frac{u}{-u}\right)=e^{-1}$。`
    ],
    explanation: R`$1^\infty$ 型取对数：$\ln L=\lim\frac{\ln(1+\ln\tan x)}{1-\tan x}$。`
  };

  q['2023-1-18'] = {
    id: '2023-1-18', examId: '2023-2024-1', no: 18, section: '三、计算题', type: 'calc',
    chapter: '导数与微分', knowledge: '麦克劳林展开式', difficulty: 2,
    stem: R`求 $f(x)=x\ln(1-x)$ 的 $n$ 阶麦克劳林展开式。`,
    conclusion: R`$x\ln(1-x)=-\displaystyle\sum_{n=2}^\infty\frac{x^n}{n-1},\quad |x|<1$。`,
    steps: [
      R`$\ln(1-x)=-\sum_{k=1}^\infty\frac{x^k}{k}\ (|x|<1)$。`,
      R`两边乘 $x$ 得 $x\ln(1-x)=-\sum_{k=1}^\infty\frac{x^{k+1}}{k}$。`,
      R`令 $n=k+1$，即 $-\sum_{n=2}^\infty\frac{x^n}{n-1}$；也可写成 $-x^2-\frac{x^3}{2}-\frac{x^4}{3}-\cdots$。`
    ],
    explanation: R`由 $\ln(1-x)$ 的已知展开式乘以 $x$ 即可。`
  };

  q['2023-1-19'] = {
    id: '2023-1-19', examId: '2023-2024-1', no: 19, section: '三、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '因式分解与基本积分', difficulty: 1,
    stem: R`计算 $\displaystyle\int\frac{e^{3x}+1}{e^x+1}\,\mathrm dx$。`,
    conclusion: R`$\frac12e^{2x}-e^x+x+C$。`,
    steps: [
      R`$e^{3x}+1=(e^x+1)(e^{2x}-e^x+1)$。`,
      R`被积函数化为 $e^{2x}-e^x+1$，积分得 $\frac12e^{2x}-e^x+x+C$。`
    ],
    explanation: R`立方和公式 $a^3+1=(a+1)(a^2-a+1)$。`
  };

  q['2023-1-20'] = {
    id: '2023-1-20', examId: '2023-2024-1', no: 20, section: '三、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '有理函数积分', difficulty: 1,
    stem: R`计算 $\displaystyle\int\frac{\mathrm dx}{x^2-a^2}\ (a\ne0)$。`,
    conclusion: R`$\dfrac1{2a}\ln\left|\dfrac{x-a}{x+a}\right|+C$。`,
    steps: [R`$\frac1{x^2-a^2}=\frac1{2a}\left(\frac1{x-a}-\frac1{x+a}\right)$，积分即得。`],
    explanation: R`平方差分解后使用部分分式。`
  };

  q['2023-1-21'] = {
    id: '2023-1-21', examId: '2023-2024-1', no: 21, section: '三、计算题', type: 'calc',
    chapter: '不定积分', knowledge: '对数化与凑微分', difficulty: 2,
    stem: R`计算 $\displaystyle\int\ln\left[(x+a)^{x+a}(x+b)^{x+b}\right]\frac{\mathrm dx}{(x+a)(x+b)}\ (x+a>0,\ x+b>0)$。`,
    conclusion: R`$\ln(x+a)\ln(x+b)+C$。`,
    steps: [
      R`$\ln[(x+a)^{x+a}(x+b)^{x+b}]=(x+a)\ln(x+a)+(x+b)\ln(x+b)$。`,
      R`被积函数 $=\frac{\ln(x+a)}{x+b}+\frac{\ln(x+b)}{x+a}$。`,
      R`注意到 $\dfrac{\mathrm d}{\mathrm dx}[\ln(x+a)\ln(x+b)]=\frac{\ln(x+b)}{x+a}+\frac{\ln(x+a)}{x+b}$，故原函数为 $\ln(x+a)\ln(x+b)+C$。`
    ],
    explanation: R`把对数拆开后，正好是乘积 $\ln(x+a)\ln(x+b)$ 的导数。`
  };

  q['2023-1-22'] = {
    id: '2023-1-22', examId: '2023-2024-1', no: 22, section: '四、证明题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '利用导数证明不等式', difficulty: 2,
    stem: R`证明：$\ln(1+x)\ge\dfrac{\arctan x}{1+x}\ (x\ge0)$。`,
    conclusion: R`令 $F(x)=(1+x)\ln(1+x)-\arctan x$，证明 $F(x)\ge0$。`,
    steps: [
      R`$F(0)=0$；$F'(x)=\ln(1+x)+1-\frac1{1+x^2}=\ln(1+x)+\frac{x^2}{1+x^2}\ge0$。`,
      R`所以 $F(x)\ge F(0)=0$，即 $(1+x)\ln(1+x)\ge\arctan x$；因 $1+x>0$，两边除以 $1+x$ 即得。`
    ],
    explanation: R`去分母后构造差函数，求导判断单调性。`
  };

  q['2023-1-23'] = {
    id: '2023-1-23', examId: '2023-2024-1', no: 23, section: '五、证明题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '利用导数证明不等式', difficulty: 2,
    stem: R`证明：若 $x>0$，则 $\dfrac{x}{1+x}<\ln(1+x)<x$。`,
    conclusion: R`分别构造函数证明左右两个不等式。`,
    steps: [
      R`左边：令 $u(x)=\ln(1+x)-\frac{x}{1+x}$，$u(0)=0$，$u'(x)=\frac1{1+x}-\frac1{(1+x)^2}=\frac{x}{(1+x)^2}>0\ (x>0)$，故 $u(x)>0$。`,
      R`右边：令 $v(x)=x-\ln(1+x)$，$v(0)=0$，$v'(x)=1-\frac1{1+x}=\frac{x}{1+x}>0\ (x>0)$，故 $v(x)>0$。`
    ],
    explanation: R`两个不等式分别构造差函数，求导后利用 $x>0$ 判断符号。`
  };

  q['2023-1-24'] = {
    id: '2023-1-24', examId: '2023-2024-1', no: 24, section: '六、应用题', type: 'calc',
    chapter: '导数与微分', knowledge: '导数的几何意义（切线斜率）', difficulty: 1,
    stem: R`求曲线 $y=\sin x$ 在具有下列横坐标的各点处切线的斜率：$x_1=\dfrac{2\pi}{3},\ x_2=\pi$。`,
    conclusion: R`$k_1=-\dfrac12,\ k_2=-1$。`,
    steps: [
      R`$y'=\cos x$。`,
      R`$k_1=\cos\frac{2\pi}{3}=-\frac12$；$k_2=\cos\pi=-1$。`
    ],
    explanation: R`曲线 $y=\sin x$ 在 $x$ 处切线斜率就是 $\cos x$。`
  };

  q['2023-1-25'] = {
    id: '2023-1-25', examId: '2023-2024-1', no: 25, section: '七、应用题', type: 'calc',
    chapter: '中值定理与导数应用', knowledge: '最优化问题', difficulty: 2,
    stem: R`某村一承包户要建一个面积为 $288\,\mathrm m^2$ 的长方形晒谷场，一边可利用原来的石条沿，其它三边需要砌新的石条沿，问晒谷场的长和宽各为多少时，才能使材料最省？`,
    conclusion: R`平行于旧石条沿的一边长 $24\,\mathrm m$，垂直于旧石条沿的两边各长 $12\,\mathrm m$。`,
    steps: [
      R`设平行于旧石条沿的一边长为 $x$，垂直于它的一边长为 $y$，则 $xy=288$。`,
      R`新石条总长 $S=x+2y=x+\frac{576}{x}$。`,
      R`$S'=1-\frac{576}{x^2}=0\Rightarrow x=24$（$x>0$）；$y=12$。$S''>0$，故为最小值。`
    ],
    explanation: R`一边利用旧石条，只需砌三边；把要最小化的总长表示为单变量函数。`
  };

  q['2023-1-26'] = {
    id: '2023-1-26', examId: '2023-2024-1', no: 26, section: '八、综合题', type: 'proof',
    chapter: '导数与微分', knowledge: '连续性与可导性', difficulty: 3,
    stem: R`证明：$f(x)=\begin{cases}\dfrac{\sqrt{1+x}-1}{\sqrt x},&x\ne0,\\0,&x=0\end{cases}$ 在 $x=0$ 处连续，但在 $x=0$ 处不可导。`,
    conclusion: R`$\lim_{x\to0^+}f(x)=0=f(0)$，故连续；$\lim_{x\to0^+}\frac{f(x)-f(0)}x=+\infty$，故不可导。`,
    steps: [
      R`定义域为 $x\ge0$，在 $x=0$ 处考察右极限：$\frac{\sqrt{1+x}-1}{\sqrt x}=\frac{x}{\sqrt x(\sqrt{1+x}+1)}=\frac{\sqrt x}{\sqrt{1+x}+1}\to0=f(0)$，所以在 $x=0$ 处连续。`,
      R`考察右导数：$\frac{f(x)-f(0)}{x-0}=\frac{1}{\sqrt x(\sqrt{1+x}+1)}\to+\infty$，极限不存在（无穷大），所以在 $x=0$ 处不可导。`
    ],
    explanation: R`分子有理化可看连续；求差商可见导数趋于无穷。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2023-2024-1',
    name: '2023–2024 学年第一学期《高等数学》期末试卷',
    short: '2023-2024 第一学期',
    duration: 120,
    desc: '本试卷共 3 页，26 道题。',
    sections: [
      { title: '一、是非题', qids: ['2023-1-1', '2023-1-2', '2023-1-3', '2023-1-4', '2023-1-5'] },
      { title: '二、填空题', qids: ['2023-1-6', '2023-1-7', '2023-1-8', '2023-1-9', '2023-1-10'] },
      { title: '三、计算题', qids: ['2023-1-11', '2023-1-12', '2023-1-13', '2023-1-14', '2023-1-15', '2023-1-16', '2023-1-17', '2023-1-18', '2023-1-19', '2023-1-20', '2023-1-21'] },
      { title: '四、证明题', qids: ['2023-1-22'] },
      { title: '五、证明题', qids: ['2023-1-23'] },
      { title: '六、应用题', qids: ['2023-1-24'] },
      { title: '七、应用题', qids: ['2023-1-25'] },
      { title: '八、综合题', qids: ['2023-1-26'] }
    ]
  });
})();
