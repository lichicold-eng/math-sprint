/* 中国地质大学（北京）2016–2017 学年第二学期《高等数学》期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const q = {};

  q['2016-2-1'] = {
    id: '2016-2-1', examId: '2016-2017-2', no: 1, section: '一、单项选择题', type: 'choice',
    chapter: '函数与极限', knowledge: '无穷小阶的比较', difficulty: 1,
    stem: R`设 $\alpha(x)=2x-x^2,\ \beta(x)=x^2-x^3$，当 $x\to 0$ 时（　　）.`,
    options: [
      R`$\alpha(x)$ 是比 $\beta(x)$ 高阶的无穷小`,
      R`$\alpha(x)$ 是比 $\beta(x)$ 低阶的无穷小`,
      R`$\alpha(x)$ 与 $\beta(x)$ 是同阶但不等价的无穷小`,
      R`$\alpha(x)$ 与 $\beta(x)$ 是等价无穷小`
    ],
    answer: 'B',
    steps: [
      R`当 $x\to0$ 时，$\alpha(x)=x(2-x)\sim 2x$，$\beta(x)=x^2(1-x)\sim x^2$。`,
      R`于是 $\dfrac{\beta(x)}{\alpha(x)}\sim\dfrac{x^2}{2x}=\dfrac x2\to0$，说明 $\beta$ 比 $\alpha$ 高阶，即 $\alpha$ 比 $\beta$ 低阶。`
    ],
    explanation: R`阶的比较看比值极限：$\lim\frac{\beta}{\alpha}=0$ 表示 $\beta$ 是高阶无穷小。故选 <strong>B</strong>。`
  };

  q['2016-2-2'] = {
    id: '2016-2-2', examId: '2016-2017-2', no: 2, section: '一、单项选择题', type: 'choice',
    chapter: '中值定理与导数应用', knowledge: '函数极值判定', difficulty: 2,
    stem: R`设 $f(x)=x\sin x+\cos x$，下列命题中正确的是（　　）.`,
    options: [
      R`$f(0)$ 是极小值，$f\left(\frac\pi2\right)$ 是极大值`,
      R`$f(0)$ 是极大值，$f\left(\frac\pi2\right)$ 是极小值`,
      R`$f(0)$ 是极大值，$f\left(\frac\pi2\right)$ 也是极大值`,
      R`$f(0)$ 是极小值，$f\left(\frac\pi2\right)$ 也是极小值`
    ],
    answer: 'A',
    steps: [
      R`$f'(x)=\sin x+x\cos x-\sin x=x\cos x$，在 $\left(0,\frac\pi2\right)$ 内驻点为 $x=\frac\pi2$，另有 $x=0$。`,
      R`$f''(x)=\cos x-x\sin x$，故 $f''(0)=1>0$，$f''\left(\frac\pi2\right)=-\frac\pi2<0$。`,
      R`所以 $f(0)$ 为极小值，$f\left(\frac\pi2\right)$ 为极大值。`
    ],
    explanation: R`用二阶导数符号判断驻点：$f''>0$ 为极小，$f''<0$ 为极大。选 <strong>A</strong>。`
  };

  q['2016-2-3'] = {
    id: '2016-2-3', examId: '2016-2017-2', no: 3, section: '一、单项选择题', type: 'choice',
    chapter: '函数与极限', knowledge: '间断点分类', difficulty: 2,
    stem: R`$f(x)=\dfrac{1}{1+2^{\frac{1}{x-1}}}$ 的间断点为（　　）.`,
    options: [R`第一类跳跃间断点`, R`第一类可去间断点`, R`第二类无穷间断点`, R`第二类振荡间断点`],
    answer: 'A',
    steps: [
      R`只可能在 $x=1$ 处间断。$x\to1^-$ 时 $\frac1{x-1}\to-\infty$，$2^{\frac1{x-1}}\to0$，故 $f(x)\to1$。`,
      R`$x\to1^+$ 时 $\frac1{x-1}\to+\infty$，$2^{\frac1{x-1}}\to+\infty$，故 $f(x)\to0$。`,
      R`左右极限都存在但不相等，所以 $x=1$ 是第一类跳跃间断点。`
    ],
    explanation: R`两侧极限分别 $1,0$，有限不等即为跳跃间断点。选 <strong>A</strong>。`
  };

  q['2016-2-4'] = {
    id: '2016-2-4', examId: '2016-2017-2', no: 4, section: '一、单项选择题', type: 'choice',
    chapter: '定积分', knowledge: '反常积分敛散性', difficulty: 1,
    stem: R`下列结论中正确的是（　　）.`,
    options: [
      R`$\int_1^{+\infty}\frac{\mathrm dx}{x}$ 与 $\int_0^1\frac{\mathrm dx}{x}$ 都收敛`,
      R`$\int_1^{+\infty}\frac{\mathrm dx}{x}$ 与 $\int_0^1\frac{\mathrm dx}{x}$ 都发散`,
      R`$\int_1^{+\infty}\frac{\mathrm dx}{x}$ 发散，$\int_0^1\frac{\mathrm dx}{x}$ 收敛`,
      R`$\int_1^{+\infty}\frac{\mathrm dx}{x}$ 收敛，$\int_0^1\frac{\mathrm dx}{x}$ 发散`
    ],
    answer: 'B',
    steps: [
      R`$\int_1^{+\infty}\frac{\mathrm dx}{x}=\ln x|_1^{+\infty}=+\infty$，发散。`,
      R`$\int_0^1\frac{\mathrm dx}{x}=\ln x|_0^1=+\infty$，也发散。`
    ],
    explanation: R`$\int_1^{+\infty}x^{-p}\mathrm dx$ 在 $p\le1$ 时发散；本题 $p=1$。选 <strong>B</strong>。`
  };

  q['2016-2-5'] = {
    id: '2016-2-5', examId: '2016-2017-2', no: 5, section: '一、单项选择题', type: 'choice',
    chapter: '不定积分', knowledge: '不定积分与微分的关系', difficulty: 1,
    stem: R`$\displaystyle\int\mathrm d\!\int\mathrm df(x)=$（　　）.`,
    options: [R`$f(x)$`, R`$f'(x)$`, R`$f(x)+C$`, R`$f'(x)+C$`],
    answer: 'C',
    steps: [
      R`内层 $\int\mathrm df(x)=f(x)+C_1$。`,
      R`于是 $\int\mathrm d\bigl(f(x)+C_1\bigr)=\int\mathrm df(x)=f(x)+C$。`
    ],
    explanation: R`不定积分与微分互逆，连续使用两次，常数合并为一个 $C$。选 <strong>C</strong>。`
  };

  q['2016-2-6'] = {
    id: '2016-2-6', examId: '2016-2017-2', no: 6, section: '二、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '隐函数求导', difficulty: 2,
    stem: R`设 $y=y(x)$ 由方程 $x^2-xy+e^y=1$ 确定，则 $\left.\dfrac{\mathrm dy}{\mathrm dx}\right|_{x=0}=$ ____，$\left.\dfrac{\mathrm d^2y}{\mathrm dx^2}\right|_{x=0}=$ ____。`,
    blanks: [blank(R`0`, R`0`), blank(R`-2`, R`-2`)],
    steps: [
      R`$x=0$ 时 $e^y=1$，得 $y(0)=0$。方程两边对 $x$ 求导：$2x-y-xy'+e^y y'=0$，代入 $(0,0)$ 得 $y'(0)=0$。`,
      R`再求导：$2-y'-y'-xy''+e^y(y')^2+e^y y''=0$，代入 $(0,0)$ 得 $2+y''(0)=0$，故 $y''(0)=-2$。`
    ],
    explanation: R`隐函数求导后逐次代入已知点求值，不要先把 $y$ 解出来。`
  };

  q['2016-2-7'] = {
    id: '2016-2-7', examId: '2016-2017-2', no: 7, section: '二、填空题', type: 'blank',
    chapter: '函数与极限', knowledge: '变限积分与洛必达法则', difficulty: 2,
    stem: R`$\displaystyle\lim_{x\to0}\frac{\int_0^{x^2}(e^{t^2}-1)\,\mathrm dt}{x^6}=$ ____。`,
    blanks: [blank(R`\frac13`, R`1/3`, R`\frac{1}{3}`)],
    steps: [
      R`洛必达法则：$\displaystyle\lim_{x\to0}\frac{\frac{\mathrm d}{\mathrm dx}\int_0^{x^2}(e^{t^2}-1)\mathrm dt}{6x^5}=\lim_{x\to0}\frac{2x(e^{x^4}-1)}{6x^5}$。`,
      R`$e^{x^4}-1\sim x^4$，所以极限 $=\displaystyle\lim_{x\to0}\frac{2x^5}{6x^5}=\frac13$。`
    ],
    explanation: R`先洛必达，再用等价无穷小；注意上限 $x^2$ 求导产生因子 $2x$。`
  };

  q['2016-2-8'] = {
    id: '2016-2-8', examId: '2016-2017-2', no: 8, section: '二、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '幂指函数求导与微分', difficulty: 2,
    stem: R`设 $y=(1+\sin x)^x$，则 $\left.\mathrm dy\right|_{x=\frac\pi2}=$ ____。`,
    blanks: [blank(R`2^{\frac\pi2}\ln2\,\mathrm dx`, R`2^(pi/2)ln2 dx`, R`2^{pi/2} ln2 dx`, R`2^{π/2}ln2dx`, R`2^{\pi/2}\ln 2\,\mathrm{d}x`)],
    steps: [
      R`取对数：$\ln y=x\ln(1+\sin x)$，则 $\dfrac{y'}y=\ln(1+\sin x)+\dfrac{x\cos x}{1+\sin x}$。`,
      R`$x=\frac\pi2$ 时 $y=(1+1)^{\pi/2}=2^{\pi/2}$，$\cos\frac\pi2=0$，所以 $y'(\frac\pi2)=2^{\pi/2}\ln2$。`,
      R`故微分 $\mathrm dy=2^{\pi/2}\ln2\,\mathrm dx$。`
    ],
    explanation: R`幂指函数先取对数再求导；微分要带 $\mathrm dx$。`
  };

  q['2016-2-9'] = {
    id: '2016-2-9', examId: '2016-2017-2', no: 9, section: '二、填空题', type: 'blank',
    chapter: '导数与微分', knowledge: '参数方程求导', difficulty: 2,
    stem: R`曲线 $\begin{cases}x=t e^t,\\y=2t-t^2,\end{cases}$ 在 $t=0$ 处的切线方程为 ____，且 $\left.\dfrac{\mathrm d^2y}{\mathrm dx^2}\right|_{t=0}=$ ____。`,
    blanks: [blank(R`y=2x`, R`y=2x`), blank(R`-6`, R`-6`)],
    steps: [
      R`$x'(t)=e^t(1+t)$，$y'(t)=2-2t$；$t=0$ 时点为 $(0,0)$，斜率 $\frac{y'}{x'}=2$，切线为 $y=2x$。`,
      R`$\frac{\mathrm dy}{\mathrm dx}=\frac{2-2t}{e^t(1+t)}$，对 $t$ 求导后在 $t=0$ 得 $-6$，再除以 $x'(0)=1$，得 $\frac{\mathrm d^2y}{\mathrm dx^2}|_{t=0}=-6$。`
    ],
    explanation: R`参数方程二阶导公式：$\frac{\mathrm d^2y}{\mathrm dx^2}=\frac{(\mathrm dy/\mathrm dx)'_t}{x'_t}$。`
  };

  q['2016-2-10'] = {
    id: '2016-2-10', examId: '2016-2017-2', no: 10, section: '二、填空题', type: 'blank',
    chapter: '中值定理与导数应用', knowledge: '拐点条件', difficulty: 2,
    stem: R`若点 $(1,3)$ 为曲线 $y=ax^3+bx^2$ 的拐点，则 $a=$ ____，$b=$ ____。`,
    blanks: [blank(R`-\frac32`, R`-3/2`, R`-1.5`), blank(R`\frac92`, R`9/2`, R`4.5`)],
    steps: [
      R`$y''=6ax+2b$，拐点处 $y''(1)=0$，即 $6a+2b=0\Rightarrow b=-3a$。`,
      R`又曲线过 $(1,3)$：$a+b=3$。代入得 $a-3a=3$，$a=-\frac32$，$b=\frac92$。`
    ],
    explanation: R`拐点需同时满足“在曲线上”和“二阶导数为零（左右变号）”。`
  };

  q['2016-2-11'] = {
    id: '2016-2-11', examId: '2016-2017-2', no: 11, section: '三、解答题', type: 'calc',
    chapter: '函数与极限', knowledge: '$1^\infty$ 型极限', difficulty: 2,
    stem: R`设 $f(x)$ 可导且 $f'(x)>0,\ f(a)\ne0$，求极限 $\displaystyle\lim_{n\to\infty}\left(\frac{f\left(a+\frac1n\right)}{f(a)}\right)^n$。`,
    conclusion: R`原极限 $=e^{\frac{f'(a)}{f(a)}}$。`,
    steps: [
      R`令 $u=\frac1n\to0$，原式 $=\displaystyle\lim_{u\to0}\left(\frac{f(a+u)}{f(a)}\right)^{1/u}$，为 $1^\infty$ 型。`,
      R`取对数：$\displaystyle\ln L=\lim_{u\to0}\frac{\ln f(a+u)-\ln f(a)}{u}=\left.\frac{\mathrm d}{\mathrm dx}\ln f(x)\right|_{x=a}=\frac{f'(a)}{f(a)}$。`,
      R`所以 $L=e^{\frac{f'(a)}{f(a)}}$。`
    ],
    explanation: R`$1^\infty$ 型的标准处理：取对数后用导数定义（或等价无穷小 $\ln(1+v)\sim v$）。`,
    tip: R`看到 $\frac{f(a+u)}{f(a)}$ 的 $1/u$ 次方，先取对数。`
  };

  q['2016-2-12'] = {
    id: '2016-2-12', examId: '2016-2017-2', no: 12, section: '三、解答题', type: 'calc',
    chapter: '不定积分', knowledge: '换元积分法', difficulty: 2,
    stem: R`求 $\displaystyle\int\frac{\arctan\sqrt x}{\sqrt x(1+x)}\,\mathrm dx$。`,
    conclusion: R`$\displaystyle(\arctan\sqrt x)^2+C$。`,
    steps: [
      R`令 $t=\sqrt x$，则 $x=t^2,\ \mathrm dx=2t\,\mathrm dt$。`,
      R`原式 $=\displaystyle\int\frac{\arctan t}{t(1+t^2)}\,2t\,\mathrm dt=2\int\frac{\arctan t}{1+t^2}\,\mathrm dt$。`,
      R`令 $u=\arctan t$，则 $\mathrm du=\frac{\mathrm dt}{1+t^2}$，原式 $=2\int u\,\mathrm du=u^2+C=(\arctan\sqrt x)^2+C$。`
    ],
    explanation: R`$\sqrt x$ 与 $1+x$ 同时出现时，令 $t=\sqrt x$ 可把根号和分母一起化简。`
  };

  q['2016-2-13'] = {
    id: '2016-2-13', examId: '2016-2017-2', no: 13, section: '三、解答题', type: 'calc',
    chapter: '导数与微分', knowledge: '分段函数求导与导数连续性', difficulty: 3,
    stem: R`设 $\displaystyle f(x)=\begin{cases}x\arctan\dfrac1{x^2},&x\ne0,\\0,&x=0.\end{cases}$（1）求 $f'(x)$；（2）讨论 $f'(x)$ 在 $x=0$ 处的连续性。`,
    conclusion: R`$x\ne0$ 时 $f'(x)=\arctan\frac1{x^2}-\frac{2x^2}{1+x^4}$；$f'(0)=\frac\pi2$；$f'(x)$ 在 $x=0$ 处连续。`,
    steps: [
      R`$x\ne0$ 时直接用乘积法则：$f'(x)=\arctan\frac1{x^2}+x\cdot\frac{1}{1+(1/x^2)^2}\cdot\left(-\frac2{x^3}\right)=\arctan\frac1{x^2}-\frac{2x^2}{1+x^4}$。`,
      R`$f'(0)=\displaystyle\lim_{x\to0}\frac{x\arctan(1/x^2)-0}{x}=\lim_{x\to0}\arctan\frac1{x^2}=\frac\pi2$。`,
      R`又 $\displaystyle\lim_{x\to0}f'(x)=\frac\pi2-0=\frac\pi2=f'(0)$，所以 $f'(x)$ 在 $x=0$ 处连续。`
    ],
    explanation: R`分段点必须用导数定义；判断导数连续则比较 $\lim_{x\to0}f'(x)$ 与 $f'(0)$。`
  };

  q['2016-2-14'] = {
    id: '2016-2-14', examId: '2016-2017-2', no: 14, section: '三、解答题', type: 'calc',
    chapter: '定积分', knowledge: '平面图形面积与旋转体体积', difficulty: 3,
    stem: R`设 $0<a<2$，由曲线 $y=x^2\ (0\le x\le a)$ 与直线 $y=2x$ 及直线 $x=a$ 所围成的平面图形为 $D$。（1）求 $a$ 的适当值，使 $D$ 的面积等于 $\frac23a^2$；（2）对于上述 $a$，求 $D$ 绕 $x$ 轴旋转所得旋转体的体积。`,
    conclusion: R`（1）$a=1$；（2）$V=\dfrac{17\pi}{15}$。`,
    steps: [
      R`$0<a<2$ 时，在 $[0,a]$ 上 $2x\ge x^2$，面积 $S=\int_0^a(2x-x^2)\mathrm dx=a^2-\frac{a^3}{3}$。`,
      R`由 $a^2-\frac{a^3}{3}=\frac23a^2$ 得 $a^2(1-a)=0$，因 $0<a<2$，故 $a=1$。`,
      R`$a=1$ 时，$D$ 在 $x\in[0,1]$ 上介于 $y=x^2$ 与 $y=2x$ 之间。`
      , R`$V=\pi\int_0^1\left[(2x)^2-(x^2)^2\right]\mathrm dx=\pi\int_0^1(4x^2-x^4)\mathrm dx=\pi\left(\frac43-\frac15\right)=\frac{17\pi}{15}$。`
    ],
    explanation: R`先画图确定上下边界；绕 $x$ 轴旋转用“外半径²−内半径²”公式。`
  };

  q['2016-2-15'] = {
    id: '2016-2-15', examId: '2016-2017-2', no: 15, section: '四、证明题', type: 'proof',
    chapter: '定积分', knowledge: '分部积分与递推关系', difficulty: 2,
    stem: R`设 $I_n=\displaystyle\int_1^e x^2(\ln x)^n\,\mathrm dx,\ n=1,2,3,\cdots$。求证：$I_{n+1}=\dfrac{e^3}{3}-\dfrac{n+1}{3}I_n$。`,
    conclusion: R`递推式成立。`,
    steps: [
      R`对 $I_{n+1}=\int_1^e x^2(\ln x)^{n+1}\mathrm dx$ 取 $u=(\ln x)^{n+1}$，$\mathrm dv=x^2\mathrm dx$，则 $v=\frac{x^3}{3}$。`,
      R`$I_{n+1}=\left.\frac{x^3}{3}(\ln x)^{n+1}\right|_1^e-\int_1^e\frac{x^3}{3}(n+1)(\ln x)^n\cdot\frac1x\mathrm dx$。`,
      R`边界项为 $\frac{e^3}{3}$，剩余项为 $\frac{n+1}{3}I_n$，故 $I_{n+1}=\frac{e^3}{3}-\frac{n+1}{3}I_n$。`
    ],
    explanation: R`把 $(\ln x)^{n+1}$ 作为求导部分，分部积分一次即出现 $I_n$。`
  };

  q['2016-2-16'] = {
    id: '2016-2-16', examId: '2016-2017-2', no: 16, section: '四、证明题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '单调性与不等式证明', difficulty: 2,
    stem: R`证明不等式 $2x\arctan x\ge \ln(1+x^2)$。`,
    conclusion: R`对一切实数 $x$，不等式成立。`,
    steps: [
      R`令 $F(x)=2x\arctan x-\ln(1+x^2)$，则 $F(0)=0$，且 $F(-x)=F(x)$，只需证 $x\ge0$。`,
      R`$F'(x)=2\arctan x+2x\cdot\frac1{1+x^2}-\frac{2x}{1+x^2}=2\arctan x$。`,
      R`当 $x>0$ 时 $F'(x)>0$，故 $F(x)>F(0)=0$；由偶性，$x<0$ 时也成立。`
    ],
    explanation: R`先移项构造函数，求导后恰好剩下 $2\arctan x$，单调性立得。`
  };

  q['2016-2-17'] = {
    id: '2016-2-17', examId: '2016-2017-2', no: 17, section: '四、证明题', type: 'proof',
    chapter: '中值定理与导数应用', knowledge: '积分中值定理与罗尔定理', difficulty: 4,
    stem: R`设 $f(x)$ 在 $[0,1]$ 上连续，在 $(0,1)$ 内可导，且 $\displaystyle f(1)=2\int_0^{1/2}xf(x)\,\mathrm dx$。试证：存在 $\xi\in(0,1)$，使得 $f(\xi)+\xi f'(\xi)=0$。`,
    conclusion: R`令 $g(x)=xf(x)$，由积分中值定理与罗尔定理可证。`,
    steps: [
      R`令 $g(x)=xf(x)$，则 $g$ 在 $[0,1]$ 上连续、在 $(0,1)$ 内可导，且 $\int_0^{1/2}g(x)\mathrm dx=\frac12 f(1)$。`,
      R`由积分中值定理，存在 $c\in(0,\frac12)$，使 $\int_0^{1/2}g(x)\mathrm dx=g(c)\cdot\frac12$，于是 $g(c)=f(1)$。`,
      R`又 $g(1)=1\cdot f(1)=f(1)$，所以 $g(c)=g(1)$。由罗尔定理，存在 $\xi\in(c,1)\subset(0,1)$，使 $g'(\xi)=0$。`,
      R`而 $g'(x)=xf'(x)+f(x)$，故 $f(\xi)+\xi f'(\xi)=0$。`
    ],
    explanation: R`要证 $g'(\xi)=0$，需找两个点使 $g$ 值相等：积分条件提供 $c$，右端点 $x=1$ 提供另一点。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2016-2017-2',
    name: '2016–2017 学年第二学期期末试卷',
    short: '2016-2017 第二学期',
    duration: 95,
    desc: '本试卷共 6 页，17 道题，考试时间 95 分钟。',
    sections: [
      { title: '一、单项选择题', qids: ['2016-2-1', '2016-2-2', '2016-2-3', '2016-2-4', '2016-2-5'] },
      { title: '二、填空题', qids: ['2016-2-6', '2016-2-7', '2016-2-8', '2016-2-9', '2016-2-10'] },
      { title: '三、解答题', qids: ['2016-2-11', '2016-2-12', '2016-2-13', '2016-2-14'] },
      { title: '四、证明题', qids: ['2016-2-15', '2016-2-16', '2016-2-17'] }
    ]
  });
})();
