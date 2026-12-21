/* 中国地质大学（北京）2016–2017 学年第二学期《高等数学 A》期末试卷 */
(function () {
  const R = String.raw;
  const B = window.QUESTION_BANK;
  const blank = (display, ...accepted) => ({ label: '', accepted: [display, ...accepted], display });
  const q = {};

  q['2016A-2-1'] = {
    id: '2016A-2-1', examId: '2016-2017-2A', no: 1, section: '一、填空题', type: 'blank',
    chapter: '多元函数微分学', knowledge: '二元函数的定义域', difficulty: 1,
    stem: R`二元函数 $z=\ln(y^2-2x+1)$ 的定义域为 ____。`,
    blanks: [blank(R`y^2-2x+1>0`, R`y^2-2x+1>0`, R`y²-2x+1>0`, R`2x<y^2+1`, R`y^2>2x-1`)],
    steps: [R`对数的真数必须为正，所以 $y^2-2x+1>0$，即 $2x<y^2+1$。`],
    explanation: R`只要求真数大于零，定义域写成集合或不等式均可。`
  };

  q['2016A-2-2'] = {
    id: '2016A-2-2', examId: '2016-2017-2A', no: 2, section: '一、填空题', type: 'blank',
    chapter: '向量代数与空间解析几何', knowledge: '向量垂直与数量积', difficulty: 1,
    stem: R`设向量 $\vec a=(2,1,2)$，$\vec b=(4,-1,10)$，$\vec c=\vec b-\lambda\vec a$，且 $\vec a\perp\vec c$，则 $\lambda=$ ____。`,
    blanks: [blank(R`3`, R`3`)],
    steps: [
      R`$\vec a\cdot\vec c=\vec a\cdot\vec b-\lambda|\vec a|^2=0$。`,
      R`$\vec a\cdot\vec b=8-1+20=27$，$|\vec a|^2=4+1+4=9$，所以 $27-9\lambda=0$，$\lambda=3$。`
    ],
    explanation: R`垂直用数量积为零；$\vec a\cdot(\vec b-\lambda\vec a)=0$。`
  };

  q['2016A-2-3'] = {
    id: '2016A-2-3', examId: '2016-2017-2A', no: 3, section: '一、填空题', type: 'blank',
    chapter: '向量代数与空间解析几何', knowledge: '平面方程', difficulty: 2,
    stem: R`经过 $(4,0,-2)$ 和 $(5,1,7)$ 且平行于 $x$ 轴的平面方程为 ____。`,
    blanks: [blank(R`9y-z-2=0`, R`9y-z-2=0`, R`9y-z=2`, R`z-9y+2=0`)],
    steps: [
      R`平面平行于 $x$ 轴，法向量与 $(1,0,0)$ 垂直；又过两点，故法向量垂直于 $(1,1,9)$。`,
      R`取法向量 $(1,0,0)\times(1,1,9)=(0,-9,1)$，过 $(4,0,-2)$ 得 $-9y+(z+2)=0$，即 $9y-z-2=0$。`
    ],
    explanation: R`平行于 $x$ 轴说明方程中没有 $x$；两点确定方向向量 $(1,1,9)$，与 $x$ 轴方向叉乘得法向量。`
  };

  q['2016A-2-4'] = {
    id: '2016A-2-4', examId: '2016-2017-2A', no: 4, section: '一、填空题', type: 'blank',
    chapter: '多元函数微分学', knowledge: '全微分', difficulty: 2,
    stem: R`设 $u=x^{yz}$，则 $\mathrm du=$ ____。`,
    blanks: [blank(R`yzx^{yz-1}\mathrm dx+zx^{yz}\ln x\,\mathrm dy+yx^{yz}\ln x\,\mathrm dz`, R`yz*x^(yz-1)dx+z*x^(yz)lnx dy+y*x^(yz)lnx dz`)],
    steps: [
      R`$u_x=yzx^{yz-1}$。`,
      R`$u_y=zx^{yz}\ln x$，$u_z=yx^{yz}\ln x$。`,
      R`所以 $\mathrm du=yzx^{yz-1}\mathrm dx+zx^{yz}\ln x\,\mathrm dy+yx^{yz}\ln x\,\mathrm dz$。`
    ],
    explanation: R`对 $x,y,z$ 分别求偏导再写全微分；注意 $x$ 出现在底数和两处指数中。`
  };

  q['2016A-2-5'] = {
    id: '2016A-2-5', examId: '2016-2017-2A', no: 5, section: '一、填空题', type: 'blank',
    chapter: '无穷级数', knowledge: '交错 p-级数', difficulty: 2,
    stem: R`级数 $\displaystyle\sum_{n=1}^\infty(-1)^n\frac1{n^p}$，当 $p$ 满足 ____ 条件时级数条件收敛。`,
    blanks: [blank(R`0<p\le1`, R`0<p<=1`, R`0<p≤1`, R`0<p≤1`)],
    steps: [
      R`绝对值级数 $\sum 1/n^p$ 当 $p>1$ 收敛、$p\le1$ 发散。`,
      R`原级数为交错级数，当 $p>0$ 时 $\frac1{n^p}$ 单调递减趋于 $0$，由莱布尼茨判别法收敛。`,
      R`条件收敛要求原级数收敛但绝对值级数发散，故 $0<p\le1$。`
    ],
    explanation: R`交错 $p$-级数：$p>1$ 绝对收敛，$0<p\le1$ 条件收敛，$p\le0$ 发散。`
  };

  q['2016A-2-6'] = {
    id: '2016A-2-6', examId: '2016-2017-2A', no: 6, section: '二、单项选择题', type: 'choice',
    chapter: '常微分方程', knowledge: '可分离变量微分方程', difficulty: 2,
    stem: R`微分方程 $2(xy+x)y'=y$ 的通解是（　　）.`,
    options: [R`$y=Ce^{2x}$`, R`$y^2=Ce^{2x}$`, R`$y^2e^{2y}=Cx$`, R`$e^{2y}=Cxy$`],
    answer: 'C',
    steps: [
      R`分离变量：$\frac{y+1}{y}\mathrm dy=\frac{\mathrm dx}{2x}$。`,
      R`积分得 $y+\ln|y|=\frac12\ln|x|+C_1$，即 $2y+\ln y^2=\ln|x|+C_2$，$y^2e^{2y}=Cx$。`
    ],
    explanation: R`先把 $x(y+1)$ 移到右边分离变量，再两边积分。选 <strong>C</strong>。`
  };

  q['2016A-2-7'] = {
    id: '2016A-2-7', examId: '2016-2017-2A', no: 7, section: '二、单项选择题', type: 'choice',
    chapter: '多元函数微分学', knowledge: '二元函数的极限', difficulty: 1,
    stem: R`$\displaystyle\lim_{(x,y)\to(0,0)}\frac{2-\sqrt{xy+4}}{xy}=$（　　）.`,
    options: [R`$\frac14$`, R`$-\frac12$`, R`$-\frac14$`, R`$\frac12$`],
    answer: 'C',
    steps: [
      R`令 $t=xy$，则 $t\to0$，原式 $=\displaystyle\lim_{t\to0}\frac{2-\sqrt{4+t}}{t}$。`,
      R`有理化：$\frac{4-(4+t)}{t(2+\sqrt{4+t})}=\frac{-1}{2+\sqrt{4+t}}\to-\frac14$。`
    ],
    explanation: R`根式相减先有理化，再约去 $t$。选 <strong>C</strong>。`
  };

  q['2016A-2-8'] = {
    id: '2016A-2-8', examId: '2016-2017-2A', no: 8, section: '二、单项选择题', type: 'choice',
    chapter: '向量代数与空间解析几何', knowledge: '直线与平面的位置关系', difficulty: 1,
    stem: R`直线 $L:\dfrac{x}{3}=\dfrac{y}{-2}=\dfrac z7$ 和平面 $\pi:3x-2y+7z-8=0$ 的位置关系是（　　）.`,
    options: [R`直线 $L$ 平行于平面 $\pi$`, R`直线 $L$ 在平面 $\pi$ 上`, R`直线 $L$ 垂直于平面 $\pi$`, R`直线 $L$ 与平面 $\pi$ 斜交`],
    answer: 'C',
    steps: [
      R`直线方向向量 $\vec s=(3,-2,7)$，平面法向量 $\vec n=(3,-2,7)$。`,
      R`$\vec s\parallel\vec n$，所以直线垂直于平面。`
    ],
    explanation: R`方向向量与法向量成比例时，直线与平面垂直。选 <strong>C</strong>。`
  };

  q['2016A-2-9'] = {
    id: '2016A-2-9', examId: '2016-2017-2A', no: 9, section: '二、单项选择题', type: 'choice',
    chapter: '重积分', knowledge: '利用极坐标计算二重积分', difficulty: 2,
    stem: R`$D$ 是闭区域 $\{(x,y)\mid a^2\le x^2+y^2\le b^2\}$，则 $\displaystyle\iint_D\sqrt{x^2+y^2}\,\mathrm d\sigma=$（　　）.`,
    options: [R`$\frac\pi2(b^3-a^3)$`, R`$\frac{2\pi}{3}(b^3-a^3)$`, R`$\frac{4\pi}{3}(b^3-a^3)$`, R`$\frac{3\pi}{2}(b^3-a^3)$`],
    answer: 'B',
    steps: [
      R`极坐标下 $\sqrt{x^2+y^2}=r$，$\mathrm d\sigma=r\,\mathrm dr\,\mathrm d\theta$。`,
      R`积分 $=\int_0^{2\pi}\mathrm d\theta\int_a^b r^2\mathrm dr=2\pi\cdot\frac{b^3-a^3}{3}$。`
    ],
    explanation: R`圆环区域用极坐标；被积函数 $r$ 与面积元中的 $r$ 合成 $r^2$。选 <strong>B</strong>。`
  };

  q['2016A-2-10'] = {
    id: '2016A-2-10', examId: '2016-2017-2A', no: 10, section: '二、单项选择题', type: 'choice',
    chapter: '无穷级数', knowledge: '正项级数敛散性判别', difficulty: 2,
    stem: R`下列级数收敛的是（　　）.`,
    options: [
      R`$\sum_{n=1}^\infty\frac{1}{(n+1)(n+4)}$`,
      R`$\sum_{n=1}^\infty\frac{1+n}{n^2+1}$`,
      R`$\sum_{n=1}^\infty\frac{1}{2n-1}$`,
      R`$\sum_{n=1}^\infty\frac{1}{\sqrt[3]{n(n+1)}}$`
    ],
    answer: 'A',
    steps: [
      R`A：通项 $\frac1{(n+1)(n+4)}\sim\frac1{n^2}$，收敛。`,
      R`B：通项 $\sim\frac1n$，发散；C：与调和级数同阶，发散；D：通项 $\sim n^{-2/3}$，发散。`
    ],
    explanation: R`正项级数看通项的阶：A 是 $1/n^2$ 阶，其余为 $1/n$ 或更慢。选 <strong>A</strong>。`
  };

  q['2016A-2-11'] = {
    id: '2016A-2-11', examId: '2016-2017-2A', no: 11, section: '三、计算题', type: 'calc',
    chapter: '常微分方程', knowledge: '一阶线性微分方程', difficulty: 2,
    stem: R`求微分方程 $y'+y=e^x$ 满足初始条件 $x=0,\ y=2$ 的特解。`,
    conclusion: R`$y=\dfrac12e^x+\dfrac32e^{-x}$。`,
    steps: [
      R`乘以积分因子 $e^x$：$(ye^x)'=e^{2x}$。`,
      R`积分得 $ye^x=\frac12e^{2x}+C$，即 $y=\frac12e^x+Ce^{-x}$。`,
      R`代入 $y(0)=2$：$\frac12+C=2$，$C=\frac32$，故 $y=\frac12e^x+\frac32e^{-x}$。`
    ],
    explanation: R`一阶线性方程标准解法：先求积分因子 $e^{\int1\mathrm dx}=e^x$。`
  };

  q['2016A-2-12'] = {
    id: '2016A-2-12', examId: '2016-2017-2A', no: 12, section: '三、计算题', type: 'calc',
    chapter: '重积分', knowledge: '极坐标计算二重积分', difficulty: 2,
    stem: R`计算二重积分 $\displaystyle\iint_D\frac{x+y}{x^2+y^2}\,\mathrm dx\mathrm dy$，其中 $D=\{(x,y)\mid x^2+y^2\le1,\ x+y\ge1\}$。`,
    conclusion: R`$2-\dfrac\pi2$。`,
    steps: [
      R`极坐标：$x=r\cos\theta,\ y=r\sin\theta$，条件化为 $\frac1{\cos\theta+\sin\theta}\le r\le1$，$0\le\theta\le\frac\pi2$。`,
      R`被积函数 $\frac{r(\cos\theta+\sin\theta)}{r^2}\cdot r\,\mathrm dr\mathrm d\theta=(\cos\theta+\sin\theta)\mathrm dr\mathrm d\theta$。`,
      R`积分 $=\int_0^{\pi/2}\left[(\cos\theta+\sin\theta)-1\right]\mathrm d\theta=[\sin\theta-\cos\theta-\theta]_0^{\pi/2}=2-\frac\pi2$。`
    ],
    explanation: R`区域是单位圆内、直线 $x+y=1$ 上方的弓形；极坐标下 $r$ 的下限由直线给出。`
  };

  q['2016A-2-13'] = {
    id: '2016A-2-13', examId: '2016-2017-2A', no: 13, section: '三、计算题', type: 'calc',
    chapter: '多元函数微分学', knowledge: '隐函数求偏导', difficulty: 2,
    stem: R`设 $z=z(x,y)$ 为方程 $2\sin(x+2y-3z)=x-4y+3z$ 确定的隐函数，求 $\dfrac{\partial z}{\partial x}+\dfrac{\partial z}{\partial y}$。`,
    conclusion: R`$\dfrac{\partial z}{\partial x}+\dfrac{\partial z}{\partial y}=1$。`,
    steps: [
      R`令 $F=2\sin(x+2y-3z)-x+4y-3z$，则 $F_x=2\cos u-1$，$F_y=4\cos u+4$，$F_z=-6\cos u-3$，其中 $u=x+2y-3z$。`,
      R`$z_x=-\frac{F_x}{F_z}=\frac{2\cos u-1}{6\cos u+3}$，$z_y=-\frac{F_y}{F_z}=\frac{4\cos u+4}{6\cos u+3}$。`,
      R`相加得 $\frac{6\cos u+3}{6\cos u+3}=1$。`
    ],
    explanation: R`隐函数求导公式 $z_x=-F_x/F_z$；两式相加时分子分母恰好相同。`
  };

  q['2016A-2-14'] = {
    id: '2016A-2-14', examId: '2016-2017-2A', no: 14, section: '三、计算题', type: 'calc',
    chapter: '曲线积分与曲面积分', knowledge: '对坐标的曲线积分', difficulty: 2,
    stem: R`求曲线积分 $\displaystyle\int_L(x+y)\,\mathrm dx+(x-y)\,\mathrm dy$，其中 $L$ 沿 $x^2+y^2=a^2\ (x\ge0,\ y\ge0)$，逆时针方向。`,
    conclusion: R`$-a^2$。`,
    steps: [
      R`令 $x=a\cos t,\ y=a\sin t,\ 0\le t\le\frac\pi2$，则 $\mathrm dx=-a\sin t\,\mathrm dt$，$\mathrm dy=a\cos t\,\mathrm dt$。`,
      R`代入得 $\displaystyle a^2\int_0^{\pi/2}(\cos2t-\sin2t)\,\mathrm dt$。`,
      R`积分为 $a^2\left[\frac12\sin2t+\frac12\cos2t\right]_0^{\pi/2}=-a^2$。`
    ],
    explanation: R`沿四分之一圆弧参数化；注意 $L$ 是从 $(a,0)$ 到 $(0,a)$ 的方向。`
  };

  q['2016A-2-15'] = {
    id: '2016A-2-15', examId: '2016-2017-2A', no: 15, section: '三、计算题', type: 'calc',
    chapter: '重积分', knowledge: '交换积分次序与二重积分', difficulty: 3,
    stem: R`计算 $\displaystyle\iint_D y^5\sqrt{1+x^2-y^6}\,\mathrm dx\mathrm dy$，其中 $D$ 是由 $y=\sqrt[3]{x}$、$x=-1$ 及 $y=1$ 所围成的区域。`,
    conclusion: R`$\dfrac16$。`,
    steps: [
      R`区域改写为 $-1\le x\le1,\ \sqrt[3]{x}\le y\le1$，先对 $y$ 积分。`,
      R`$\int y^5\sqrt{1+x^2-y^6}\,\mathrm dy=-\frac19(1+x^2-y^6)^{3/2}$，代入上下限得 $\frac19(1-|x|^3)$。`,
      R`再对 $x$ 积分：$\frac19\int_{-1}^1(1-|x|^3)\mathrm dx=\frac19\cdot2\left(1-\frac14\right)=\frac16$。`
    ],
    explanation: R`被积函数含 $y^5$ 与 $y^6$，先对 $y$ 积分可凑成幂函数；内层上限 $y=1$ 与下限 $y=\sqrt[3]{x}$ 代入后出现 $|x|^3$。`
  };

  q['2016A-2-16'] = {
    id: '2016A-2-16', examId: '2016-2017-2A', no: 16, section: '三、计算题', type: 'calc',
    chapter: '无穷级数', knowledge: '交错级数与条件收敛', difficulty: 3,
    stem: R`判断级数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n n}{n+1}\cdot\frac1{\sqrt n}$ 的敛散性，并指出是条件收敛还是绝对收敛。`,
    conclusion: R`级数收敛，且为条件收敛。`,
    steps: [
      R`加绝对值后通项 $\frac{n}{(n+1)\sqrt n}\sim\frac1{\sqrt n}$，绝对值级数发散。`,
      R`又 $\frac{(-1)^n n}{(n+1)\sqrt n}=(-1)^n\left(\frac1{\sqrt n}-\frac{1}{(n+1)\sqrt n}\right)$。`,
      R`$\sum\frac{(-1)^n}{\sqrt n}$ 与 $\sum\frac{(-1)^n}{(n+1)\sqrt n}$ 都绝对收敛，故原级数收敛。因此为条件收敛。`
    ],
    explanation: R`先看绝对值发散，再把通项拆成两个收敛的交错级数之差。`
  };

  q['2016A-2-17'] = {
    id: '2016A-2-17', examId: '2016-2017-2A', no: 17, section: '三、计算题', type: 'calc',
    chapter: '无穷级数', knowledge: '函数展开成幂级数', difficulty: 2,
    stem: R`将函数 $\dfrac1{(1-x)(2-x)}$ 展开成 $x$ 的幂级数，并求其成立的区间。`,
    conclusion: R`$\displaystyle\sum_{n=0}^\infty\left(1-\frac1{2^{n+1}}\right)x^n,\quad |x|<1$。`,
    steps: [
      R`部分分式：$\frac1{(1-x)(2-x)}=\frac1{1-x}-\frac1{2-x}$。`,
      R`$\frac1{1-x}=\sum_{n=0}^\infty x^n\ (|x|<1)$；$\frac1{2-x}=\frac12\sum_{n=0}^\infty(\frac x2)^n\ (|x|<2)$。`,
      R`相减得 $\sum_{n=0}^\infty(1-2^{-(n+1)})x^n$，公共收敛区间为 $|x|<1$。`
    ],
    explanation: R`分式先拆项，再用几何级数；公共收敛区间取两者交集。`
  };

  q['2016A-2-18'] = {
    id: '2016A-2-18', examId: '2016-2017-2A', no: 18, section: '四、解答题', type: 'calc',
    chapter: '多元函数微分学', knowledge: '条件极值与拉格朗日乘数法', difficulty: 4,
    stem: R`抛物面 $z=x^2+y^2$ 被平面 $x+y+z=1$ 截成一椭圆，求原点到这椭圆的最长与最短距离。`,
    conclusion: R`最短距离 $\sqrt{9-5\sqrt3}$，最长距离 $\sqrt{9+5\sqrt3}$。`,
    steps: [
      R`设 $z=x^2+y^2\ge0$，则约束化为 $x+y=1-z$，且 $x^2+y^2=z$。`,
      R`由 $(x+y)^2\le2(x^2+y^2)$ 得 $(1-z)^2\le2z$，即 $2-\sqrt3\le z\le2+\sqrt3$。`,
      R`原点到椭圆上点的距离平方为 $x^2+y^2+z^2=z+z^2$，在 $[2-\sqrt3,2+\sqrt3]$ 上递增。`,
      R`故最短距离平方为 $9-5\sqrt3$，最长距离平方为 $9+5\sqrt3$，开方即得。`
    ],
    explanation: R`用 $z$ 作单变量目标，把椭圆上的约束转化为 $z$ 的范围，避免直接解拉格朗日方程组。`
  };

  q['2016A-2-19'] = {
    id: '2016A-2-19', examId: '2016-2017-2A', no: 19, section: '四、解答题', type: 'calc',
    chapter: '无穷级数', knowledge: '幂级数的和函数', difficulty: 3,
    stem: R`求幂级数 $\displaystyle\sum_{n=1}^\infty\frac{(-1)^n n x^n}{(n+1)!}$ 的和函数。`,
    conclusion: R`$S(x)=\dfrac{(1+x)e^{-x}-1}{x}\ (x\ne0)$，$S(0)=0$。`,
    steps: [
      R`$\frac{n}{(n+1)!}=\frac1{n!}-\frac1{(n+1)!}$，所以 $S(x)=\sum_{n=1}^\infty\frac{(-x)^n}{n!}-\sum_{n=1}^\infty\frac{(-1)^n x^n}{(n+1)!}$。`,
      R`第一项 $=e^{-x}-1$；第二项令 $m=n+1$，化为 $\frac1x(e^{-x}-1+x)$。`,
      R`相加得 $S(x)=e^{-x}-1+\frac1x(e^{-x}-1+x)=\frac{(1+x)e^{-x}-1}{x}$。`,
      R`$x=0$ 时原级数各项为 $0$，故 $S(0)=0$；且 $\lim_{x\to0}S(x)=0$。`
    ],
    explanation: R`拆项 $\frac n{(n+1)!}=\frac1{n!}-\frac1{(n+1)!}$，再借助 $e^{-x}$ 的展开式。`
  };

  q['2016A-2-20'] = {
    id: '2016A-2-20', examId: '2016-2017-2A', no: 20, section: '四、解答题', type: 'calc',
    chapter: '曲线积分与曲面积分', knowledge: '格林公式与未知函数', difficulty: 4,
    stem: R`设函数 $f(x)$ 和 $g(x)$ 有连续导数，且 $f(0)=1,\ g(0)=0$，$L$ 为平面上任意简单光滑闭曲线，取逆时针方向，$L$ 围成的平面区域为 $D$，已知 $\displaystyle\oint_L xy\,\mathrm dx+[yf(x)+g(x)]\,\mathrm dy=\iint_D yg(x)\,\mathrm d\sigma$，求 $f(x)$ 和 $g(x)$。`,
    conclusion: R`$g(x)=\dfrac{x^2}{2}$，$f(x)=1+\dfrac{x^3}{6}$。`,
    steps: [
      R`由格林公式，左边 $=\iint_D[yf'(x)+g'(x)-x]\,\mathrm d\sigma$。`,
      R`与右边比较，由 $D$ 任意性得 $yf'(x)+g'(x)-x=yg(x)$。`,
      R`由 $y$ 任意得 $f'(x)=g(x)$，$g'(x)=x$。`,
      R`由 $g(0)=0$ 得 $g(x)=\frac{x^2}{2}$；由 $f(0)=1$ 得 $f(x)=1+\frac{x^3}{6}$。`
    ],
    explanation: R`任意区域上的积分等式推出被积函数恒等；再比较 $y$ 的系数。`
  };

  Object.assign(B.questions, q);
  B.exams.push({
    id: '2016-2017-2A',
    name: '2016–2017 学年第二学期高等数学 A 期末试卷',
    short: '2016-2017 第二学期 A',
    duration: 120,
    desc: '本试卷共 10 页（含参考答案），20 道题，考试时间 120 分钟。',
    sections: [
      { title: '一、填空题', qids: ['2016A-2-1', '2016A-2-2', '2016A-2-3', '2016A-2-4', '2016A-2-5'] },
      { title: '二、单项选择题', qids: ['2016A-2-6', '2016A-2-7', '2016A-2-8', '2016A-2-9', '2016A-2-10'] },
      { title: '三、计算题', qids: ['2016A-2-11', '2016A-2-12', '2016A-2-13', '2016A-2-14', '2016A-2-15', '2016A-2-16', '2016A-2-17'] },
      { title: '四、解答题', qids: ['2016A-2-18', '2016A-2-19', '2016A-2-20'] }
    ]
  });
})();
