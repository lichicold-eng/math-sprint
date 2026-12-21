/* 中国地质大学（北京）2017–2018 学年第二学期《高等数学 2B》(A卷) 期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const q = {};

  q['2017-2B-1'] = {
    id: '2017-2B-1', examId: '2017-2018-2B', no: 1, section: '一、填空题', type: 'blank',
    chapter: '多元函数微分学', knowledge: '曲面的切平面', difficulty: 2,
    stem: R`已知在曲面 $z=4-x^2-y^2$ 上点 $M$ 的切平面平行于平面 $2x+2y+z+1=0$，则点 $M$ 的坐标为 ____。`,
    blanks: [blank(R`(1,1,2)`, R`(1,1,2)`, R`（1,1,2）`)],
    steps: [
      R`令 $F=x^2+y^2+z-4=0$，法向量 $\vec n=(2x,2y,1)$。`,
      R`与已知平面法向量 $(2,2,1)$ 平行，得 $2x=2,\ 2y=2,\ 1=1$，所以 $x=1,y=1$。`,
      R`代入曲面得 $z=4-1-1=2$，故 $M(1,1,2)$。`
    ],
    explanation: R`切平面法向量为曲面法向量；平行即成比例。`
  };

  q['2017-2B-2'] = {
    id: '2017-2B-2', examId: '2017-2018-2B', no: 2, section: '一、填空题', type: 'blank',
    chapter: '多元函数微分学', knowledge: '多元函数极值的必要条件', difficulty: 2,
    stem: R`函数 $f(x,y)=2x^2+ax+xy^2+2y$ 在点 $(1,-1)$ 取得极值，则常数 $a=$ ____。`,
    blanks: [blank(R`-5`, R`-5`)],
    steps: [
      R`$f_x=4x+a+y^2$，$f_y=2xy+2$。`,
      R`在极值点 $(1,-1)$ 处 $f_x=4+a+1=0$，得 $a=-5$；且 $f_y=2\cdot1\cdot(-1)+2=0$ 自动成立。`
    ],
    explanation: R`可导函数在极值点处两个偏导数都为零。`
  };

  q['2017-2B-3'] = {
    id: '2017-2B-3', examId: '2017-2018-2B', no: 3, section: '一、填空题', type: 'blank',
    chapter: '多元函数微分学', knowledge: '复合函数与隐函数求偏导', difficulty: 3,
    stem: R`设函数 $u=f(x,y,z)$ 可微，且 $z=z(x,y)$ 是由方程 $x^2+2e^y+3z^2=8$ 所确定的函数，则 $\dfrac{\partial u}{\partial x}=$ ____。`,
    blanks: [blank(R`f_x-\frac{x}{3z}f_z`, R`f_x - x/(3z) f_z`, R`f_x-x/(3z)f_z`, R`f_x-(x/(3z))f_z`)],
    steps: [
      R`对方程 $x^2+2e^y+3z^2=8$ 两边对 $x$ 求偏导：$2x+6z\,z_x=0$，故 $z_x=-\frac{x}{3z}$。`,
      R`由链式法则 $u_x=f_x+f_z z_x=f_x-\frac{x}{3z}f_z$。`
    ],
    explanation: R`$u$ 通过 $z$ 依赖于 $x$，所以先求隐函数偏导 $z_x$，再用链式法则。`
  };

  q['2017-2B-4'] = {
    id: '2017-2B-4', examId: '2017-2018-2B', no: 4, section: '一、填空题', type: 'blank',
    chapter: '无穷级数', knowledge: '幂级数的收敛域', difficulty: 2,
    stem: R`幂级数 $\displaystyle\sum_{n=1}^\infty(-1)^{n+1}\frac{(x-1)^n}{n^2}$ 的收敛域为 ____。`,
    blanks: [blank(R`[0,2]`, R`[0,2]`, R`0<=x<=2`, R`0≤x≤2`)],
    steps: [
      R`令 $t=x-1$，级数为 $\sum(-1)^{n+1}\frac{t^n}{n^2}$，收敛半径 $R=1$。`,
      R`$t=1$ 时为 $\sum\frac{(-1)^{n+1}}{n^2}$，收敛；$t=-1$ 时为 $\sum\frac{-1}{n^2}$，收敛。`,
      R`所以 $t\in[-1,1]$，即 $x\in[0,2]$。`
    ],
    explanation: R`先求收敛半径，再单独检查两个端点 $t=\pm1$。`
  };

  q['2017-2B-5'] = {
    id: '2017-2B-5', examId: '2017-2018-2B', no: 5, section: '一、填空题', type: 'blank',
    chapter: '无穷级数', knowledge: '傅里叶级数的和函数', difficulty: 3,
    stem: R`将 $f(x)=\begin{cases}x-1,&0\le x<1,\\2x+1,&1\le x\le2,\end{cases}$ 展开成周期为 $4$ 的余弦级数 $\dfrac{a_0}{2}+\sum_{n=1}^\infty a_n\cos\frac{n\pi x}{2}$，其和函数记为 $s(x)$，则 $s(-5)=$ ____。`,
    blanks: [blank(R`\frac32`, R`3/2`, R`1.5`)],
    steps: [
      R`余弦级数作偶延拓，周期为 $4$，故 $s(-5)=s(-5+8)=s(3)$? 更直接地 $s(-5)=s(-1)=s(1)$。`,
      R`在 $x=1$ 处 $f$ 有跳跃：$f(1-)=0,\ f(1+)=3$。`,
      R`傅里叶级数在跳跃点收敛到左右极限平均值：$s(1)=\frac{0+3}{2}=\frac32$。`
    ],
    explanation: R`先利用周期 $4$ 与偶性把 $-5$ 化到 $[0,2]$ 内的 $1$，再注意 $x=1$ 是跳跃点。`
  };

  q['2017-2B-6'] = {
    id: '2017-2B-6', examId: '2017-2018-2B', no: 6, section: '二、选择题', type: 'choice',
    chapter: '无穷级数', knowledge: '交错级数的收敛性', difficulty: 1,
    stem: R`级数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}}{1+a^n}\ (a>0)$ 的敛散性为（　　）.`,
    options: [R`$a>1$ 时绝对收敛`, R`$a>1$ 时条件收敛`, R`$a\ge1$ 时绝对收敛`, R`$a\le1$ 时条件收敛`],
    answer: 'A',
    steps: [
      R`当 $a>1$ 时，$\frac1{1+a^n}<\frac1{a^n}$，而 $\sum\frac1{a^n}$ 收敛，所以原级数绝对收敛。`,
      R`当 $0<a\le1$ 时，通项不趋于 $0$，级数发散。`
    ],
    explanation: R`先看绝对值级数；$a>1$ 时是几何级数。选 <strong>A</strong>。`
  };

  q['2017-2B-7'] = {
    id: '2017-2B-7', examId: '2017-2018-2B', no: 7, section: '二、选择题', type: 'choice',
    chapter: '重积分', knowledge: '二重积分的对称性', difficulty: 2,
    stem: R`设 $xOy$ 平面上的半圆形区域 $D=\{(x,y)\mid x^2+y^2\le4,\ y\ge x\}$，$D_1$ 是 $D$ 在第一象限的部分，则二重积分 $\displaystyle\iint_Dy(x^3+\sin^2x)\,\mathrm d\sigma=$（　　）.`,
    options: [
      R`$\displaystyle2\iint_{D_1}x^3y\,\mathrm d\sigma$`,
      R`$\displaystyle2\iint_{D_1}y\sin^2x\,\mathrm d\sigma$`,
      R`$\displaystyle4\iint_{D_1}y\sin^2x\,\mathrm d\sigma$`,
      R`$0$`
    ],
    answer: 'B',
    steps: [
      R`把 $D$ 分成 $D_A=\{\theta\in[\frac\pi4,\frac{3\pi}4]\}$（关于 $y$ 轴对称）与 $D_B=\{\theta\in[\frac{3\pi}4,\frac{5\pi}4]\}$（关于 $x$ 轴对称），$D_1$ 是 $D_A$ 在第一象限的一半。`,
      R`在 $D_A$ 上，$x^3y$ 关于 $x$ 为奇函数，积分为 $0$；$y\sin^2x$ 关于 $x$ 为偶函数，积分为 $2\iint_{D_1}y\sin^2x\,\mathrm d\sigma$。`,
      R`在 $D_B$ 上，被积函数关于 $y$ 为奇函数，积分为 $0$。故原积分 $=2\iint_{D_1}y\sin^2x\,\mathrm d\sigma$。`
    ],
    explanation: R`按对称轴把半圆区域拆成两块，分别利用奇偶性。选 <strong>B</strong>。`
  };

  q['2017-2B-8'] = {
    id: '2017-2B-8', examId: '2017-2018-2B', no: 8, section: '二、选择题', type: 'choice',
    chapter: '曲线积分与曲面积分', knowledge: '格林公式', difficulty: 2,
    stem: R`设 $L$ 是上半平面内由点 $A(1,0)$ 到点 $B(-1,0)$ 的圆弧 $y=\sqrt{1-x^2}$，则曲线积分 $\displaystyle\int_L3x^2\cos y\,\mathrm dx+(2x-x^3\sin y)\,\mathrm dy=$（　　）.`,
    options: [R`$\pi+1$`, R`$\pi-1$`, R`$\pi+2$`, R`$\pi-2$`],
    answer: 'D',
    steps: [
      R`补上 $x$ 轴上的线段 $BA$，与 $L$ 构成上半单位圆的逆时针闭曲线。`,
      R`$P=3x^2\cos y,\ Q=2x-x^3\sin y$，$Q_x-P_y=(2-3x^2\sin y)-(-3x^2\sin y)=2$。`,
      R`闭曲线积分 $=\iint_D2\,\mathrm d\sigma=2\cdot\frac\pi2=\pi$。线段 $BA$（$y=0$）上积分为 $\int_{-1}^1 3x^2\mathrm dx=2$。`,
      R`所以 $\int_L=\pi-2$。`
    ],
    explanation: R`补线用格林公式；注意线段方向是从 $B$ 到 $A$。选 <strong>D</strong>。`
  };

  q['2017-2B-9'] = {
    id: '2017-2B-9', examId: '2017-2018-2B', no: 9, section: '二、选择题', type: 'choice',
    chapter: '曲线积分与曲面积分', knowledge: '全微分与原函数存在条件', difficulty: 2,
    stem: R`已知 $\dfrac{a x\,\mathrm dx-\mathrm dy}{(x^2+y)^2}$ 为某二元函数的全微分，则常数 $a$ 的值为（　　）.`,
    options: [R`$-1$`, R`$1$`, R`$-2$`, R`$2$`],
    answer: 'C',
    steps: [
      R`$P=\frac{ax}{(x^2+y)^2}$，$Q=\frac{-1}{(x^2+y)^2}$。`,
      R`$P_y=-\frac{2ax}{(x^2+y)^3}$，$Q_x=\frac{4x}{(x^2+y)^3}$。`,
      R`全微分要求 $P_y=Q_x$，故 $-2a=4$，$a=-2$。`
    ],
    explanation: R`$\frac{\partial P}{\partial y}=\frac{\partial Q}{\partial x}$ 是全微分存在的充要条件（在单连通区域）。选 <strong>C</strong>。`
  };

  q['2017-2B-10'] = {
    id: '2017-2B-10', examId: '2017-2018-2B', no: 10, section: '二、选择题', type: 'choice',
    chapter: '无穷级数', knowledge: '幂级数的和函数', difficulty: 2,
    stem: R`幂级数 $\displaystyle\sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{(2n)!}$ 的和函数 $S(x)$ 为（　　）.`,
    options: [R`$x\sin x$`, R`$x\cos x$`, R`$\cos x$`, R`$\sin x$`],
    answer: 'B',
    steps: [
      R`$x\cos x=x\sum_{n=0}^\infty\frac{(-1)^n x^{2n}}{(2n)!}=\sum_{n=0}^\infty\frac{(-1)^n x^{2n+1}}{(2n)!}$。`
    ],
    explanation: R`对照 $\cos x$ 的展开式即可；注意分母是 $(2n)!$ 而不是 $(2n+1)!$。选 <strong>B</strong>。`
  };

  q['2017-2B-11'] = {
    id: '2017-2B-11', examId: '2017-2018-2B', no: 11, section: '三、计算题', type: 'calc',
    chapter: '曲线积分与曲面积分', knowledge: '对弧长的曲线积分', difficulty: 2,
    stem: R`计算曲线积分 $\displaystyle\int_L\frac{\mathrm ds}{x^2+y^2+z^2}$，其中曲线 $L$ 是螺旋线 $\begin{cases}x=2\cos t,\\y=2\sin t,\\z=t,\end{cases}$ 对应于 $0\le t\le4$ 的弧段。`,
    conclusion: R`$\dfrac{\sqrt5}{2}\arctan2$。`,
    steps: [
      R`$x^2+y^2+z^2=4+t^2$，$\mathrm ds=\sqrt{(-2\sin t)^2+(2\cos t)^2+1}\,\mathrm dt=\sqrt5\,\mathrm dt$。`,
      R`原式 $=\sqrt5\int_0^4\frac{\mathrm dt}{4+t^2}=\frac{\sqrt5}{2}\left.\arctan\frac t2\right|_0^4=\frac{\sqrt5}{2}\arctan2$。`
    ],
    explanation: R`对弧长的曲线积分先求 $\mathrm ds$，再代入参数方程；第一类曲线积分与方向无关。`
  };

  q['2017-2B-12'] = {
    id: '2017-2B-12', examId: '2017-2018-2B', no: 12, section: '三、计算题', type: 'calc',
    chapter: '重积分', knowledge: '柱坐标计算三重积分', difficulty: 3,
    stem: R`计算 $\displaystyle\iiint_\Omega\left(x^2y+\sqrt{x^2+y^2}\right)\mathrm dV$，其中 $\Omega=\{(x,y,z)\mid\sqrt{x^2+y^2}\le z\le\sqrt{4-x^2-y^2}\}$。`,
    conclusion: R`$\pi(\pi-2)$。`,
    steps: [
      R`$\Omega$ 关于 $y=0$ 对称，$x^2y$ 关于 $y$ 为奇函数，积分为 $0$。`,
      R`柱坐标：$0\le\theta\le2\pi,\ 0\le r\le\sqrt2,\ r\le z\le\sqrt{4-r^2}$，被积函数为 $r$，$\mathrm dV=r\,\mathrm dz\,\mathrm dr\,\mathrm d\theta$。`,
      R`原式 $=2\pi\int_0^{\sqrt2}r^2\left(\sqrt{4-r^2}-r\right)\mathrm dr$。`,
      R`$\int_0^{\sqrt2}r^2\sqrt{4-r^2}\mathrm dr=\frac\pi2$，$\int_0^{\sqrt2}r^3\mathrm dr=1$，所以原式 $=\pi(\pi-2)$。`
    ],
    explanation: R`先利用奇偶性消去 $x^2y$；区域是圆锥 $z=r$ 与球面 $z=\sqrt{4-r^2}$ 之间，用柱坐标。`
  };

  q['2017-2B-13'] = {
    id: '2017-2B-13', examId: '2017-2018-2B', no: 13, section: '三、计算题', type: 'calc',
    chapter: '重积分', knowledge: '曲面的面积', difficulty: 3,
    stem: R`设 $\Omega$ 为曲面 $z=13-x^2-y^2$ 与平面 $z=4$ 所围的空间有界区域，求 $\Omega$ 的全表面积 $A$。`,
    conclusion: R`$A=\dfrac\pi6(37\sqrt{37}+53)$。`,
    steps: [
      R`交线：$13-r^2=4\Rightarrow r=3$。表面积由旋转抛物面盖和平面圆盘两块组成。`,
      R`抛物面 $z=13-r^2$ 的 $z_r=-2r$，面积元 $\sqrt{1+4r^2}\,r\,\mathrm dr\,\mathrm d\theta$。`,
      R`盖面积 $=2\pi\int_0^3r\sqrt{1+4r^2}\mathrm dr=\frac\pi6(37\sqrt{37}-1)$。`,
      R`圆盘面积 $=9\pi$，所以 $A=\frac\pi6(37\sqrt{37}+53)$。`
    ],
    explanation: R`先求交线确定 $r$ 的范围；抛物面面积用 $\iint\sqrt{1+z_x^2+z_y^2}\mathrm d\sigma$，再加底面圆盘。`
  };

  q['2017-2B-14'] = {
    id: '2017-2B-14', examId: '2017-2018-2B', no: 14, section: '三、计算题', type: 'calc',
    chapter: '无穷级数', knowledge: '函数展开成幂级数', difficulty: 2,
    stem: R`将函数 $f(x)=(1+x)e^{-x}$ 展成形如 $a_0+\sum_{n=1}^\infty a_nx^n$ 的幂级数。`,
    conclusion: R`$f(x)=1+\displaystyle\sum_{n=1}^\infty\frac{(-1)^n(1-n)}{n!}x^n,\quad -\infty<x<+\infty$。`,
    steps: [
      R`$e^{-x}=\sum_{n=0}^\infty\frac{(-1)^n}{n!}x^n$。`,
      R`$xe^{-x}=\sum_{n=0}^\infty\frac{(-1)^n}{n!}x^{n+1}$；与 $e^{-x}$ 相加合并同次项。`,
      R`$a_0=1$；$n\ge1$ 时 $a_n=\frac{(-1)^n}{n!}+\frac{(-1)^{n-1}}{(n-1)!}=\frac{(-1)^n(1-n)}{n!}$。`
    ],
    explanation: R`先写 $e^{-x}$ 的展开式，再乘以 $1+x$ 并合并同次项。`
  };

  q['2017-2B-15'] = {
    id: '2017-2B-15', examId: '2017-2018-2B', no: 15, section: '四、计算题', type: 'calc',
    chapter: '曲线积分与曲面积分', knowledge: '高斯公式', difficulty: 4,
    stem: R`计算曲面积分 $\displaystyle\iint_\Sigma x^2\,\mathrm dy\mathrm dz+(y^2+xz)\,\mathrm dz\mathrm dx+(z^2-2)\,\mathrm dx\mathrm dy$，其中 $\Sigma$ 是球面 $x^2+y^2+z^2=4$ 位于平面 $z=\sqrt3$ 和 $z=2$ 之间的部分，方向取上侧。`,
    conclusion: R`$\dfrac{3\pi}{2}$。`,
    steps: [
      R`补上平面 $z=\sqrt3$ 上的圆盘 $D:x^2+y^2\le1$，取下侧，与 $\Sigma$ 围成区域 $V$。`,
      R`$\nabla\cdot\vec F=2x+2y+2z$，由对称性 $\iiint_V2x=\iiint_V2y=0$。`,
      R`$\iiint_V2z\,\mathrm dV=2\pi\int_{\sqrt3}^2z(4-z^2)\mathrm dz=\frac\pi2$。`,
      R`圆盘通量 $=\iint_D[-(z^2-2)]\mathrm d\sigma=-(3-2)\pi=-\pi$。所以 $\iint_\Sigma=\frac\pi2-(-\pi)=\frac{3\pi}{2}$。`
    ],
    explanation: R`用高斯公式补面；注意补面取外侧（下侧），其通量为 $-\pi$。`
  };

  q['2017-2B-16'] = {
    id: '2017-2B-16', examId: '2017-2018-2B', no: 16, section: '四、计算题', type: 'calc',
    chapter: '曲线积分与曲面积分', knowledge: '斯托克斯公式', difficulty: 4,
    stem: R`计算曲线积分 $\displaystyle\oint_L y\,\mathrm dx+z\,\mathrm dy+x\,\mathrm dz$，其中 $L:\begin{cases}x^2+y^2+z^2=2z,\\x+z=1,\end{cases}$ 且从 $z$ 轴正向看去 $L$ 为逆时针方向。`,
    conclusion: R`$-\sqrt2\pi$。`,
    steps: [
      R`$L$ 是平面 $x+z=1$ 与球面 $x^2+y^2+(z-1)^2=1$ 的交线。平面过球心，所以交线是半径 $1$ 的圆，所围平面圆盘面积为 $\pi$。`,
      R`$\vec F=(y,z,x)$，$\nabla\times\vec F=(-1,-1,-1)$。`,
      R`平面法向量取 $(1,0,1)$（$z$ 分量为正，与从 $z$ 轴正向看逆时针一致），单位法向量 $\frac1{\sqrt2}(1,0,1)$。`,
      R`由斯托克斯公式，积分 $=\iint_S(-\sqrt2)\,\mathrm dS=-\sqrt2\pi$。`
    ],
    explanation: R`先判断曲线是圆并用法向量定向；旋度为常向量，直接乘面积。`
  };

  q['2017-2B-17'] = {
    id: '2017-2B-17', examId: '2017-2018-2B', no: 17, section: '四、计算题', type: 'calc',
    chapter: '多元函数微分学', knowledge: '梯度与条件极值', difficulty: 3,
    stem: R`设函数 $h(x,y)=x^2+y^2-xy$。（1）求 $h(x,y)$ 的梯度向量 $\mathbf{grad}\,h(x,y)$；（2）求 $|\mathbf{grad}\,h(x,y)|$ 在条件 $x^2+y^2-xy=3$ 下的最小值。`,
    conclusion: R`（1）$\mathbf{grad}\,h=(2x-y,\,2y-x)$；（2）最小值为 $\sqrt6$。`,
    steps: [
      R`（1）$h_x=2x-y,\ h_y=2y-x$，故 $\mathbf{grad}\,h=(2x-y,2y-x)$。`,
      R`（2）$|\mathbf{grad}\,h|^2=(2x-y)^2+(2y-x)^2=5(x^2+y^2)-8xy$。`,
      R`由约束 $x^2+y^2-xy=3$ 得 $x^2+y^2=3+xy$，代入得 $|\mathbf{grad}\,h|^2=15-3xy$。`,
      R`求 $xy$ 的最大值：设 $p=xy$，由 $(x^2+y^2)-xy=3$ 及 $x^2+y^2\ge2|xy|$ 得 $3\ge xy$，即 $p\le3$，且 $x=y=\pm\sqrt3$ 时取到。`,
      R`所以 $|\mathbf{grad}\,h|^2\ge15-9=6$，最小值 $|\mathbf{grad}\,h|=\sqrt6$。`
    ],
    explanation: R`先把模平方表示为 $xy$ 的函数，再用基本不等式求 $xy$ 的范围。`
  };

  q['2017-2B-18'] = {
    id: '2017-2B-18', examId: '2017-2018-2B', no: 18, section: '五、解答题', type: 'calc',
    chapter: '无穷级数', knowledge: '幂级数的收敛域与和函数', difficulty: 3,
    stem: R`求级数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^{n-1}(x+1)^n}{n\cdot4^n}$ 的收敛域及和函数。`,
    conclusion: R`收敛域 $(-5,3]$；和函数 $S(x)=\ln\dfrac{x+5}{4}$。`,
    steps: [
      R`令 $t=\frac{x+1}{4}$，级数为 $\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}t^n$，收敛半径 $1$。$t=1$ 收敛，$t=-1$ 发散，所以 $t\in(-1,1]$，即 $x\in(-5,3]$。`,
      R`当 $|t|<1$ 时，由 $\ln(1+t)=\sum_{n=1}^\infty\frac{(-1)^{n-1}}{n}t^n$，得 $S=\ln(1+t)=\ln\frac{x+5}{4}$。`,
      R`当 $x=3$（$t=1$）时，级数收敛于 $\ln2$，与公式一致。`
    ],
    explanation: R`先换元成标准交错幂级数；端点 $t=1$ 收敛到 $\ln2$，$t=-1$ 发散。`
  };

  q['2017-2B-19'] = {
    id: '2017-2B-19', examId: '2017-2018-2B', no: 19, section: '五、解答题', type: 'calc',
    chapter: '无穷级数', knowledge: '傅里叶级数与数项级数求和', difficulty: 4,
    stem: R`将函数 $f(x)=\begin{cases}2-|x|,&-2<x<2,\\0,&2\le|x|\le\pi\end{cases}$ 展开成以 $2\pi$ 为周期的傅里叶级数，并求数项级数 $\displaystyle\sum_{n=1}^\infty\frac{\sin^2n}{n^2}$ 的和。`,
    conclusion: R`$f(x)=\dfrac2\pi+\dfrac4\pi\sum_{n=1}^\infty\dfrac{\sin^2n}{n^2}\cos nx$；$\displaystyle\sum_{n=1}^\infty\frac{\sin^2n}{n^2}=\frac{\pi-1}{2}$。`,
    steps: [
      R`$f$ 为偶函数，$b_n=0$；$a_0=\frac2\pi\int_0^2(2-x)\mathrm dx=\frac4\pi$。`,
      R`$a_n=\frac2\pi\int_0^2(2-x)\cos nx\,\mathrm dx=\frac2\pi\cdot\frac{1-\cos2n}{n^2}=\frac{4}{\pi}\frac{\sin^2n}{n^2}$。`,
      R`所以 $f(x)=\frac2\pi+\frac4\pi\sum_{n=1}^\infty\frac{\sin^2n}{n^2}\cos nx$。`,
      R`令 $x=0$，$f(0)=2$（连续点），得 $2=\frac2\pi+\frac4\pi\sum\frac{\sin^2n}{n^2}$，解得 $\sum\frac{\sin^2n}{n^2}=\frac{\pi-1}{2}$。`
    ],
    explanation: R`先算傅里叶系数，再在连续点 $x=0$ 处代入级数，得到数项级数的和。`
  };

  q['2017-2B-20'] = {
    id: '2017-2B-20', examId: '2017-2018-2B', no: 20, section: '六、证明题', type: 'proof',
    chapter: '无穷级数', knowledge: '正项级数比较判别法', difficulty: 2,
    stem: R`设数列 $\{a_n\}$ 满足：$a_1=3,\ a_2=5,\ a_n=a_{n-2}+a_{n-1}\ (n\ge3)$。证明级数 $\displaystyle\sum_{n=1}^\infty\frac1{a_n}$ 收敛。`,
    conclusion: R`$a_n$ 至少按 $2^{n/2}$ 的速度增长，故 $\sum1/a_n$ 收敛。`,
    steps: [
      R`由递推式及 $a_1,a_2>0$ 可知 $a_n$ 为正项递增数列。`,
      R`当 $n\ge3$ 时，$a_n=a_{n-1}+a_{n-2}\ge2a_{n-2}$。`,
      R`反复使用得 $a_{2k}\ge5\cdot2^{k-1}$，$a_{2k+1}\ge8\cdot2^{k-1}$，从而存在常数 $C>0$ 使 $a_n\ge C\,2^{n/2}$。`,
      R`于是 $\frac1{a_n}\le\frac1C\left(\frac1{\sqrt2}\right)^n$，由等比级数收敛及比较判别法，原级数收敛。`
    ],
    explanation: R`递推式中每两步至少翻倍，因此 $a_n$ 指数增长；与几何级数比较即可。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2017-2018-2B',
    name: '2017–2018 学年第二学期《高等数学 2B》(A卷)',
    short: '2017-2018 第二学期 2B',
    duration: 120,
    desc: '本试卷共 4 页，20 道题，考试时间 120 分钟。',
    sections: [
      { title: '一、填空题', qids: ['2017-2B-1', '2017-2B-2', '2017-2B-3', '2017-2B-4', '2017-2B-5'] },
      { title: '二、选择题', qids: ['2017-2B-6', '2017-2B-7', '2017-2B-8', '2017-2B-9', '2017-2B-10'] },
      { title: '三、计算题', qids: ['2017-2B-11', '2017-2B-12', '2017-2B-13', '2017-2B-14'] },
      { title: '四、计算题', qids: ['2017-2B-15', '2017-2B-16', '2017-2B-17'] },
      { title: '五、解答题', qids: ['2017-2B-18', '2017-2B-19'] },
      { title: '六、证明题', qids: ['2017-2B-20'] }
    ]
  });
})();
