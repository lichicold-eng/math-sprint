/* 中国地质大学（北京）高等数学期末冲刺 · 题库
 * 数据结构说明见 README.md
 * 如需追加试卷，在 exams 中新增一项，并在 questions 中补充对应题目即可。
 */
(function () {
  const R = String.raw;

  const questions = {
    /* ================= 2016-2017 第一学期期末试卷 ================= */
    '2016-1-1': {
      id: '2016-1-1', examId: '2016-2017-1', no: 1, section: '一、单项选择题', type: 'choice',
      chapter: '不定积分', knowledge: '原函数存在定理', difficulty: 1,
      stem: R`设 $f(x)$ 是区间 $[a,b]$ 上的连续函数，则在开区间 $(a,b)$ 内 $f(x)$ 必有（　　）`,
      options: [R`导函数`, R`原函数`, R`驻点`, R`极值`],
      answer: 'B',
      steps: [
        R`连续函数一定有原函数：若 $f$ 在 $[a,b]$ 上连续，则变上限积分 $F(x)=\displaystyle\int_a^x f(t)\,\mathrm{d}t$ 在 $(a,b)$ 内可导，且 $F'(x)=f(x)$。`,
        R`因此 $F(x)=\int_a^x f(t)\,\mathrm{d}t$ 就是 $f(x)$ 在 $(a,b)$ 内的一个原函数。`,
        R`但连续函数不一定可导（例如 $|x|$ 在 $x=0$ 处不可导），也未必有驻点或极值，所以 A、C、D 都不一定成立。`
      ],
      explanation: R`连续只保证“原函数存在”，不保证可导、有驻点或有极值。故选 <strong>B</strong>。`,
      tip: R`连续 ⇒ 有原函数；可导 ⇒ 连续。`
    },

    '2016-1-2': {
      id: '2016-1-2', examId: '2016-2017-1', no: 2, section: '一、单项选择题', type: 'choice',
      chapter: '导数与微分', knowledge: '导数定义', difficulty: 2,
      stem: R`设 $f(x)$ 在 $x_0$ 处可导，则 $\displaystyle\lim_{x\to x_0}\frac{x_0 f(x)-x f(x_0)}{x-x_0}=$（　　）`,
      options: [R`$2f'(x_0)$`, R`$x_0f'(x_0)$`, R`$x_0f'(x_0)-f(x_0)$`, R`$f'(x_0)-x_0f(x_0)$`],
      answer: 'C',
      steps: [
        R`把分子凑成含 $f(x)-f(x_0)$ 的形式：$x_0f(x)-xf(x_0)=x_0[f(x)-f(x_0)]-(x-x_0)f(x_0)$。`,
        R`于是 $\displaystyle\frac{x_0f(x)-xf(x_0)}{x-x_0}=x_0\frac{f(x)-f(x_0)}{x-x_0}-f(x_0)$。`,
        R`令 $x\to x_0$，由导数定义 $\displaystyle\lim_{x\to x_0}\frac{f(x)-f(x_0)}{x-x_0}=f'(x_0)$，得原式 $=x_0f'(x_0)-f(x_0)$。`
      ],
      explanation: R`极限中出现的 $x_0$ 是常数，只有 $x$ 是变量。凑导数定义后得到 <strong>C</strong>。`,
      tip: R`看到 $\frac{f(x)-f(x_0)}{x-x_0}$ 就想导数定义。`
    },

    '2016-1-3': {
      id: '2016-1-3', examId: '2016-2017-1', no: 3, section: '一、单项选择题', type: 'choice',
      chapter: '定积分', knowledge: '变限积分求导', difficulty: 2,
      stem: R`设函数 $f(x)$ 可导，下列等式不成立的是（　　）`,
      options: [
        R`$\displaystyle\frac{\mathrm{d}}{\mathrm{d}x}\int_a^t f(t)\,\mathrm{d}t=0$`,
        R`$\displaystyle\int_a^x f'(x)\,\mathrm{d}x=f(x)-f(a)$`,
        R`$\displaystyle\frac{\mathrm{d}}{\mathrm{d}t}\int_a^t f(x)\,\mathrm{d}x=f(t)$`,
        R`$\displaystyle\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(x)\,\mathrm{d}t=f'(x)(x-a)-f(x)$`
      ],
      answer: 'D',
      steps: [
        R`A：被积表达式与上限 $t$ 都只含 $t$，$\int_a^t f(t)\,\mathrm{d}t$ 对 $x$ 来说是常数，导数为 $0$，成立。`,
        R`B：由牛顿–莱布尼茨公式，$\int_a^x f'(x)\,\mathrm{d}x=f(x)-f(a)$，成立（记号虽不规范，等式本身正确）。`,
        R`C：变上限积分对上限求导，$\displaystyle\frac{\mathrm{d}}{\mathrm{d}t}\int_a^t f(x)\,\mathrm{d}x=f(t)$，成立。`,
        R`D：因为积分变量是 $t$，$f(x)$ 相对 $t$ 是常数，$\displaystyle\int_a^x f(x)\,\mathrm{d}t=f(x)(x-a)$，所以 $\displaystyle\frac{\mathrm{d}}{\mathrm{d}x}\int_a^x f(x)\,\mathrm{d}t=f'(x)(x-a)+f(x)$，与右边差一个符号，不成立。`
      ],
      explanation: R`选 <strong>D</strong>。被积函数含 $x$ 而又对 $x$ 求导时，要先把 $f(x)$ 提到积分号外。`,
      tip: R`变限积分求导：上限是 $x$、被积函数也含 $x$ 时，别直接套公式。`
    },

    '2016-1-4': {
      id: '2016-1-4', examId: '2016-2017-1', no: 4, section: '一、单项选择题', type: 'choice',
      chapter: '定积分', knowledge: '无穷区间反常积分', difficulty: 2,
      stem: R`下列广义积分收敛的是（　　）`,
      options: [
        R`$\displaystyle\int_e^{+\infty}\frac{\ln x}{x}\,\mathrm{d}x$`,
        R`$\displaystyle\int_e^{+\infty}\frac{1}{x\ln x}\,\mathrm{d}x$`,
        R`$\displaystyle\int_e^{+\infty}\frac{1}{x(\ln x)^2}\,\mathrm{d}x$`,
        R`$\displaystyle\int_e^{+\infty}\frac{1}{x\sqrt{\ln x}}\,\mathrm{d}x$`
      ],
      answer: 'C',
      steps: [
        R`四式都令 $u=\ln x$，则 $\mathrm{d}u=\dfrac{\mathrm{d}x}{x}$，当 $x=e$ 时 $u=1$，当 $x\to+\infty$ 时 $u\to+\infty$。`,
        R`A 化为 $\displaystyle\int_1^{+\infty}u\,\mathrm{d}u$，发散；B 化为 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}u}{u}$，发散。`,
        R`C 化为 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}u}{u^2}=\left[-\frac1u\right]_1^{+\infty}=1$，收敛。`,
        R`D 化为 $\displaystyle\int_1^{+\infty}\frac{\mathrm{d}u}{\sqrt u}$，发散。`
      ],
      explanation: R`换元后都是 $\int_1^{+\infty}\frac{\mathrm{d}u}{u^p}$ 型：$p>1$ 收敛，$p\le 1$ 发散。只有 C 的 $p=2>1$。选 <strong>C</strong>。`,
      tip: R`$\int_1^{+\infty}\frac{\mathrm{d}u}{u^p}$：$p>1$ 收敛，$p\le 1$ 发散。`
    },

    '2016-1-5': {
      id: '2016-1-5', examId: '2016-2017-1', no: 5, section: '一、单项选择题', type: 'choice',
      chapter: '定积分', knowledge: '积分极限', difficulty: 2,
      stem: R`设 $\displaystyle I_n=\int_n^{n+\pi}x\sin\frac1x\,\mathrm{d}x$，则 $\displaystyle\lim_{n\to\infty}I_n=$（　　）`,
      options: [R`$-\pi$`, R`$\pi$`, R`$-1$`, R`$1$`],
      answer: 'B',
      steps: [
        R`当 $x\in[n,n+\pi]$ 且 $n\to\infty$ 时，$\dfrac1x\to0$，于是 $x\sin\dfrac1x=\dfrac{\sin(1/x)}{1/x}\to1$。`,
        R`更具体地，$\left|x\sin\dfrac1x-1\right|=\left|x\left(\sin\dfrac1x-\dfrac1x\right)\right|\le \dfrac{1}{6x^2}\le \dfrac{1}{6n^2}\to0$，在积分区间上一致成立。`,
        R`所以 $I_n=\displaystyle\int_n^{n+\pi}\left(x\sin\frac1x-1\right)\mathrm{d}x+\int_n^{n+\pi}1\,\mathrm{d}x\to 0+\pi=\pi$。`
      ],
      explanation: R`被积函数一致趋于 $1$，积分区间长度为 $\pi$，故极限为 $\pi$。选 <strong>B</strong>。`,
      tip: R`$\lim_{t\to0}\frac{\sin t}{t}=1$；这里 $t=1/x$。`
    },

    '2016-1-6': {
      id: '2016-1-6', examId: '2016-2017-1', no: 6, section: '二、填空题', type: 'blank',
      chapter: '函数与极限', knowledge: '重要极限（$1^\infty$ 型）', difficulty: 2,
      stem: R`已知 $\displaystyle\lim_{x\to\infty}\left(\frac{x+c}{x-c}\right)^x=4$，则常数 $c=$ ____。`,
      blanks: [
        { label: 'c =', accepted: [R`\ln 2`, R`\ln2`, R`ln 2`, R`ln2`, R`\ln(2)`], display: R`\ln 2` }
      ],
      steps: [
        R`这是 $1^\infty$ 型极限。$\displaystyle\left(\frac{x+c}{x-c}\right)^x=\left(1+\frac{2c}{x-c}\right)^x=\left[\left(1+\frac{2c}{x-c}\right)^{\frac{x-c}{2c}}\right]^{\frac{2cx}{x-c}}$。`,
        R`当 $x\to\infty$ 时，中括号内趋于 $e$，指数 $\dfrac{2cx}{x-c}\to2c$，所以极限为 $e^{2c}$。`,
        R`由 $e^{2c}=4$ 得 $2c=\ln4=2\ln2$，因此 $c=\ln2$。`
      ],
      explanation: R`$1^\infty$ 型的常用结论：$\lim u^v=\exp\bigl(\lim v(u-1)\bigr)$。这里 $v=x$，$u-1=\dfrac{2c}{x-c}$，故极限 $e^{2c}$。`,
      tip: R`先把底写成 $1+\alpha$，再看 $e^{\lim \alpha\cdot\text{指数}}$。`
    },

    '2016-1-7': {
      id: '2016-1-7', examId: '2016-2017-1', no: 7, section: '二、填空题', type: 'blank',
      chapter: '定积分', knowledge: '变限积分与洛必达法则', difficulty: 3,
      stem: R`$\displaystyle\lim_{x\to0}\frac{\int_{\cos x}^{1}e^{-t^2}\,\mathrm{d}t}{x^2}=$ ____。`,
      blanks: [
        { label: '极限 =', accepted: [R`\frac{1}{2e}`, R`\frac1{2e}`, R`\dfrac{1}{2e}`, R`1/(2e)`, R`1/2e`, R`0.5e^{-1}`, R`e^{-1}/2`], display: R`\frac{1}{2e}` }
      ],
      steps: [
        R`当 $x\to0$ 时，分子 $\int_{\cos x}^{1}e^{-t^2}\,\mathrm{d}t\to\int_1^1=0$，分母 $x^2\to0$，为 $\dfrac00$ 型，用洛必达法则。`,
        R`$\displaystyle\frac{\mathrm{d}}{\mathrm{d}x}\int_{\cos x}^{1}e^{-t^2}\,\mathrm{d}t=e^{-\cos^2 x}\sin x$，分母导数为 $2x$。`,
        R`原式 $=\displaystyle\lim_{x\to0}\frac{e^{-\cos^2x}\sin x}{2x}=\frac12 e^{-1}=\frac{1}{2e}$。`
      ],
      explanation: R`变上限积分求导：$\frac{\mathrm{d}}{\mathrm{d}x}\int_{\varphi(x)}^{a}f(t)\,\mathrm{d}t=-f(\varphi(x))\varphi'(x)$。本题 $\varphi(x)=\cos x$，$\varphi'(x)=-\sin x$。`,
      tip: R`积分下限是函数时，求导别忘乘下限的导数并带负号。`
    },

    '2016-1-8': {
      id: '2016-1-8', examId: '2016-2017-1', no: 8, section: '二、填空题', type: 'blank',
      chapter: '定积分', knowledge: '对称区间与奇偶性', difficulty: 2,
      stem: R`$\displaystyle\int_{-1}^{2}x\sqrt{|x|}\,\mathrm{d}x=$ ____。`,
      blanks: [
        { label: '积分值 =', accepted: [R`\frac{8\sqrt{2}-2}{5}`, R`(8\sqrt{2}-2)/5`, R`(8\sqrt2-2)/5`, R`(8√2-2)/5`, R`\frac25(4\sqrt2-1)`, R`\frac{2}{5}(4\sqrt{2}-1)`, R`(2/5)(4\sqrt{2}-1)`, R`(2(4\sqrt2-1))/5`, R`\frac{2(4\sqrt{2}-1)}{5}`], display: R`\frac{8\sqrt2-2}{5}` }
      ],
      steps: [
        R`令 $g(x)=x\sqrt{|x|}$。因为 $g(-x)=(-x)\sqrt{|-x|}=-g(x)$，所以 $g(x)$ 是奇函数，$\displaystyle\int_{-1}^{1}g(x)\,\mathrm{d}x=0$。`,
        R`当 $x\in[1,2]$ 时，$|x|=x$，$g(x)=x\sqrt x=x^{3/2}$。`,
        R`故原式 $=\displaystyle\int_1^2 x^{3/2}\,\mathrm{d}x=\left[\frac25x^{5/2}\right]_1^2=\frac25\left(2^{5/2}-1\right)=\frac25(4\sqrt2-1)=\frac{8\sqrt2-2}{5}$。`
      ],
      explanation: R`先利用 $[-1,1]$ 上的奇函数对称性把积分化简为 $\int_1^2 x^{3/2}\,\mathrm{d}x$，再计算。`,
      tip: R`对称区间上的积分，先看奇偶性，往往能省一半计算。`
    },

    '2016-1-9': {
      id: '2016-1-9', examId: '2016-2017-1', no: 9, section: '二、填空题', type: 'blank',
      chapter: '导数与微分', knowledge: '参数方程求导', difficulty: 2,
      stem: R`设 $\begin{cases}x=2\arctan t,\\ y=1+\ln(1+t^2),\end{cases}$ 则 $\dfrac{\mathrm{d}y}{\mathrm{d}x}=$ ____，$\dfrac{\mathrm{d}^2y}{\mathrm{d}x^2}=$ ____。`,
      blanks: [
        { label: '第 1 空', accepted: [R`t`], display: R`t` },
        { label: '第 2 空', accepted: [R`\frac{1+t^2}{2}`, R`\frac{1+t^{2}}{2}`, R`(1+t^2)/2`, R`(1+t^{2})/2`, R`(t^2+1)/2`, R`\frac{t^2+1}{2}`, R`\frac12(1+t^2)`], display: R`\frac{1+t^2}{2}` }
      ],
      steps: [
        R`$\displaystyle\frac{\mathrm{d}x}{\mathrm{d}t}=\frac{2}{1+t^2}$，$\displaystyle\frac{\mathrm{d}y}{\mathrm{d}t}=\frac{2t}{1+t^2}$。`,
        R`所以 $\displaystyle\frac{\mathrm{d}y}{\mathrm{d}x}=\frac{\mathrm{d}y/\mathrm{d}t}{\mathrm{d}x/\mathrm{d}t}=t$。`,
        R`$\displaystyle\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\mathrm{d}}{\mathrm{d}t}\!\left(\frac{\mathrm{d}y}{\mathrm{d}x}\right)\Big/\frac{\mathrm{d}x}{\mathrm{d}t}=\frac{1}{\frac{2}{1+t^2}}=\frac{1+t^2}{2}$。`
      ],
      explanation: R`参数方程二阶导：$\displaystyle\frac{\mathrm{d}^2y}{\mathrm{d}x^2}=\frac{\mathrm{d}}{\mathrm{d}t}\!\left(\frac{y'(t)}{x'(t)}\right)\cdot\frac{1}{x'(t)}$，不能直接对 $t$ 求导后就作为结果。`,
      tip: R`二阶导 = 一阶导对 $t$ 求导，再除以 $x'(t)$。`
    },

    '2016-1-10': {
      id: '2016-1-10', examId: '2016-2017-1', no: 10, section: '二、填空题', type: 'blank',
      chapter: '导数与微分', knowledge: '隐函数求导', difficulty: 3,
      stem: R`设 $y=y(x)$ 由方程 $e^y+xy=e^x$ 确定，则 $y'(0)=$ ____，$y''(0)=$ ____。`,
      blanks: [
        { label: '第 1 空', accepted: ['1'], display: '1' },
        { label: '第 2 空', accepted: ['-2', '−2'], display: '-2' }
      ],
      steps: [
        R`令 $x=0$，得 $e^{y(0)}=e^0=1$，所以 $y(0)=0$。`,
        R`方程两边对 $x$ 求导：$e^y y'+y+xy'=e^x$。代入 $x=0,\ y=0$，得 $y'(0)=1$。`,
        R`再求导：$e^y(y')^2+e^y y''+2y'+xy''=e^x$。代入 $x=0,\ y=0,\ y'=1$，得 $1+y''(0)+2=1$，所以 $y''(0)=-2$。`
      ],
      explanation: R`隐函数求导后先代入具体点，再求下一阶，计算量小、出错少。`,
      tip: R`原卷第二空印作 $y'(0)$，按常见题型这里按 $y''(0)$ 处理；若两空都问 $y'(0)$，答案均为 $1$。`
    },

    '2016-1-11': {
      id: '2016-1-11', examId: '2016-2017-1', no: 11, section: '三、简答题', type: 'calc',
      chapter: '函数与极限', knowledge: '间断点分类与连续性', difficulty: 3,
      stem: R`设 $\displaystyle f(x)=\frac{2}{1+3^{1/x}}+\frac{\sin x}{|x|}$。<br>（1）求 $f(x)$ 的间断点并判断类型；<br>（2）能否使 $f(x)$ 在间断点处连续？`,
      conclusion: R`$x=0$ 是可去间断点；补充定义 $f(0)=1$ 后，$f(x)$ 在 $x=0$ 处连续。`,
      steps: [
        R`函数定义域为 $x\neq0$，唯一可能的间断点是 $x=0$。`,
        R`当 $x\to0^+$ 时，$\frac1x\to+\infty$，$3^{1/x}\to+\infty$，所以 $\frac{2}{1+3^{1/x}}\to0$；同时 $\frac{\sin x}{|x|}=\frac{\sin x}{x}\to1$。故右极限 $\lim\limits_{x\to0^+}f(x)=1$。`,
        R`当 $x\to0^-$ 时，$\frac1x\to-\infty$，$3^{1/x}\to0$，所以 $\frac{2}{1+3^{1/x}}\to2$；同时 $\frac{\sin x}{|x|}=\frac{\sin x}{-x}\to-1$。故左极限 $\lim\limits_{x\to0^-}f(x)=2-1=1$。`,
        R`左右极限都存在且相等（等于 $1$），但 $f(0)$ 没有定义，所以 $x=0$ 是可去间断点（第一类间断点）。`,
        R`只要补充定义 $f(0)=1$，函数在 $x=0$ 处就连续。`
      ],
      explanation: R`含 $3^{1/x}$ 的极限，$x\to0^+$ 与 $x\to0^-$ 时指数分别趋于 $+\infty$ 和 $0$，必须左右分开算；含 $|x|$ 也要左右分开去绝对值。`,
      tip: R`可去间断点：左右极限存在且相等，但函数值未定义或不等于极限。`
    },

    '2016-1-12': {
      id: '2016-1-12', examId: '2016-2017-1', no: 12, section: '三、简答题', type: 'calc',
      chapter: '不定积分', knowledge: '分部积分法', difficulty: 3,
      stem: R`求不定积分 $\displaystyle\int\frac{x^2\arctan x}{1+x^2}\,\mathrm{d}x$。`,
      conclusion: R`$\displaystyle\int\frac{x^2\arctan x}{1+x^2}\,\mathrm{d}x=x\arctan x-\frac12\ln(1+x^2)-\frac12(\arctan x)^2+C$。`,
      steps: [
        R`先拆被积函数：$\dfrac{x^2}{1+x^2}=1-\dfrac{1}{1+x^2}$，所以原式 $=\displaystyle\int\arctan x\,\mathrm{d}x-\int\frac{\arctan x}{1+x^2}\,\mathrm{d}x$。`,
        R`对第一项分部积分：$\displaystyle\int\arctan x\,\mathrm{d}x=x\arctan x-\int\frac{x}{1+x^2}\,\mathrm{d}x=x\arctan x-\frac12\ln(1+x^2)$。`,
        R`对第二项凑微分：$\displaystyle\int\frac{\arctan x}{1+x^2}\,\mathrm{d}x=\int\arctan x\,\mathrm{d}(\arctan x)=\frac12(\arctan x)^2$。`,
        R`合并并加任意常数：原式 $=x\arctan x-\frac12\ln(1+x^2)-\frac12(\arctan x)^2+C$。`
      ],
      explanation: R`遇到 $\frac{x^2}{1+x^2}$ 先拆成 $1-\frac{1}{1+x^2}$；$\frac{\mathrm{d}x}{1+x^2}=\mathrm{d}(\arctan x)$ 是常用的凑微分。`,
      tip: R`积分结果别忘了 $+C$。`
    },

    '2016-1-13': {
      id: '2016-1-13', examId: '2016-2017-1', no: 13, section: '三、简答题', type: 'calc',
      chapter: '导数与微分', knowledge: '分段函数的可导性', difficulty: 2,
      stem: R`设函数 $\displaystyle f(x)=\begin{cases}e^{2x}+b,&x\le0,\\ \sin(ax),&x>0.\end{cases}$ 问：$a,b$ 为何值时，$f(x)$ 在 $x=0$ 处可导？并求 $f'(0)$。`,
      conclusion: R`$a=2,\ b=-1$；此时 $f'(0)=2$。`,
      steps: [
        R`先由连续性确定 $b$。$\lim\limits_{x\to0^-}f(x)=e^0+b=1+b$，$\lim\limits_{x\to0^+}f(x)=\sin0=0$。要在 $x=0$ 连续，须 $1+b=0$，得 $b=-1$。`,
        R`再求左右导数。左导数：$f'_-(0)=\lim\limits_{x\to0^-}\frac{e^{2x}-1-0}{x}=2$。`,
        R`右导数：$f'_+(0)=\lim\limits_{x\to0^+}\frac{\sin(ax)-0}{x}=a$。`,
        R`可导要求左右导数存在且相等，故 $a=2$。此时 $f'(0)=2$。`
      ],
      explanation: R`分段函数在分界点可导：先连续（$b=-1$），再左右导数相等（$a=2$）。`,
      tip: R`可导 ⇒ 连续，所以连续性条件必须先满足。`
    },

    '2016-1-14': {
      id: '2016-1-14', examId: '2016-2017-1', no: 14, section: '三、简答题', type: 'calc',
      chapter: '定积分', knowledge: '平面图形面积与旋转体体积', difficulty: 3,
      stem: R`直线 $x=0,\ x=2,\ y=0$ 与抛物线 $y=-x^2+1$ 围成平面图形 $D$。<br>（1）求 $D$ 的面积（要求画出草图）；<br>（2）求 $D$ 绕 $x$ 轴旋转一周所成旋转体的体积。`,
      conclusion: R`（1）$S=2$；（2）$V=\dfrac{46\pi}{15}$。`,
      steps: [
        R`草图要点：抛物线 $y=1-x^2$ 与 $x$ 轴交于 $x=1$（另一交点为 $-1$）。在 $[0,1]$ 上曲线在 $x$ 轴上方，在 $[1,2]$ 上曲线在 $x$ 轴下方，所以 $D$ 由上下两块组成。`,
        R`面积：$S=\displaystyle\int_0^1(1-x^2)\,\mathrm{d}x+\int_1^2(x^2-1)\,\mathrm{d}x=\left[x-\frac{x^3}{3}\right]_0^1+\left[\frac{x^3}{3}-x\right]_1^2=\frac23+\frac43=2$。`,
        R`绕 $x$ 轴旋转，截面半径为 $|1-x^2|$，所以 $V=\pi\displaystyle\int_0^2(1-x^2)^2\,\mathrm{d}x$。`,
        R`$V=\pi\displaystyle\int_0^2(1-2x^2+x^4)\,\mathrm{d}x=\pi\left[x-\frac{2x^3}{3}+\frac{x^5}{5}\right]_0^2=\pi\left(2-\frac{16}{3}+\frac{32}{5}\right)=\frac{46\pi}{15}$。`
      ],
      explanation: R`面积用 $\int|f(x)|\,\mathrm{d}x$，不要漏掉 $[1,2]$ 上位于 $x$ 轴下方的那一块；体积中半径平方自动消去符号。`,
      tip: R`旋转体体积（绕 $x$ 轴）：$V=\pi\int_a^b [f(x)]^2\,\mathrm{d}x$。`
    },

    '2016-1-15': {
      id: '2016-1-15', examId: '2016-2017-1', no: 15, section: '四、解答题', type: 'calc',
      chapter: '定积分', knowledge: '定积分方程（设常数法）', difficulty: 3,
      stem: R`设函数 $\displaystyle f(x)=\frac{1}{\sqrt{1-x^2}}+\sqrt{1-x^2}\int_0^1 f(x)\,\mathrm{d}x$。求 $\displaystyle\int_0^1 f(x)\,\mathrm{d}x$。`,
      conclusion: R`$\displaystyle\int_0^1 f(x)\,\mathrm{d}x=\frac{2\pi}{4-\pi}$。`,
      steps: [
        R`定积分 $\displaystyle\int_0^1 f(x)\,\mathrm{d}x$ 是一个常数，令 $A=\int_0^1 f(x)\,\mathrm{d}x$。`,
        R`则 $f(x)=\dfrac{1}{\sqrt{1-x^2}}+A\sqrt{1-x^2}$。两边在 $[0,1]$ 上积分：$A=\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{1-x^2}}+A\int_0^1\sqrt{1-x^2}\,\mathrm{d}x$。`,
        R`$\displaystyle\int_0^1\frac{\mathrm{d}x}{\sqrt{1-x^2}}=[\arcsin x]_0^1=\frac{\pi}{2}$；$\displaystyle\int_0^1\sqrt{1-x^2}\,\mathrm{d}x=\frac{\pi}{4}$（单位圆四分之一面积）。`,
        R`于是 $A=\dfrac{\pi}{2}+\dfrac{\pi}{4}A$，解得 $A\left(1-\dfrac{\pi}{4}\right)=\dfrac{\pi}{2}$，即 $A=\dfrac{\pi/2}{1-\pi/4}=\dfrac{2\pi}{4-\pi}$。`
      ],
      explanation: R`含定积分的函数方程，先把定积分设为常数 $A$，再对等式两边积分，得到关于 $A$ 的一次方程。`,
      tip: R`$\int_0^1\sqrt{1-x^2}\,\mathrm{d}x$ 可画单位圆四分之一求面积，不必硬算。`
    },

    '2016-1-16': {
      id: '2016-1-16', examId: '2016-2017-1', no: 16, section: '四、解答题', type: 'proof',
      chapter: '中值定理与导数应用', knowledge: '积分中值定理与罗尔定理', difficulty: 4,
      stem: R`设函数 $f(x)$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上连续，在 $\left(0,\dfrac{\pi}{2}\right)$ 内可导，且 $\displaystyle\int_0^1 e^{\cos x}f(x)\,\mathrm{d}x=1,\quad f\left(\frac{\pi}{2}\right)=1$。<br>（1）证明方程 $e^{\cos x}f(x)-1=0$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上至少有两个相异实根；<br>（2）证明至少存在一点 $\eta\in\left(0,\dfrac{\pi}{2}\right)$，使得 $f'(\eta)=\sin\eta\,f(\eta)$。`,
      conclusion: R`（1）$g(x)=e^{\cos x}f(x)-1$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上至少有两个相异零点；（2）存在 $\eta\in\left(0,\dfrac{\pi}{2}\right)$ 使 $f'(\eta)=\sin\eta\,f(\eta)$。`,
      steps: [
        R`（1）令 $g(x)=e^{\cos x}f(x)-1$，则 $g$ 在 $\left[0,\dfrac{\pi}{2}\right]$ 上连续。由 $f\left(\dfrac{\pi}{2}\right)=1$ 得 $g\left(\dfrac{\pi}{2}\right)=e^0\cdot1-1=0$。`,
        R`又 $\displaystyle\int_0^1 g(x)\,\mathrm{d}x=\int_0^1 e^{\cos x}f(x)\,\mathrm{d}x-\int_0^1 1\,\mathrm{d}x=1-1=0$。若 $g$ 在 $(0,1)$ 内没有零点，由连续性，$g$ 在 $(0,1)$ 内恒正、恒负或恒为零；前两种情形与积分为 $0$ 矛盾，恒为零时任取 $\xi\in(0,1)$ 均有 $g(\xi)=0$。故存在 $\xi\in(0,1)$，使 $g(\xi)=0$。`,
        R`因为 $0<\xi<1<\dfrac{\pi}{2}$，所以 $\xi$ 与 $\dfrac{\pi}{2}$ 是两个相异实根，均在 $\left[0,\dfrac{\pi}{2}\right]$ 上。`,
        R`（2）由（1），$g(\xi)=g\left(\dfrac{\pi}{2}\right)=0$，且 $g$ 在 $[\xi,\frac{\pi}{2}]$ 上连续、在 $(\xi,\frac{\pi}{2})$ 内可导，满足罗尔定理条件。故存在 $\eta\in\left(\xi,\dfrac{\pi}{2}\right)\subset\left(0,\dfrac{\pi}{2}\right)$，使 $g'(\eta)=0$。`,
        R`而 $g'(x)=e^{\cos x}\left[f'(x)-\sin x\,f(x)\right]$。由 $g'(\eta)=0$ 及 $e^{\cos\eta}>0$，得 $f'(\eta)=\sin\eta\,f(\eta)$。`
      ],
      explanation: R`第（1）问的关键是看到 $\int_0^1 g(x)\,\mathrm{d}x=0$，由积分中值定理（或连续性）找到第一个根；$x=\frac{\pi}{2}$ 给出第二个根。第（2）问对 $g$ 在两个根之间用罗尔定理，并注意 $(e^{\cos x}f(x))'=e^{\cos x}(f'(x)-\sin x f(x))$。`,
      tip: R`要证 $f'=\sin x\,f$，就构造 $g=e^{\cos x}f$——因为 $(e^{\cos x}f)'=e^{\cos x}(f'-\sin x f)$。`
    }
  };

  const exams = [
    {
      id: '2016-2017-1',
      name: '2016–2017 学年第一学期期末试卷',
      short: '2016-2017 第一学期',
      duration: 95,
      desc: '本试卷共 6 页，16 道题，考试时间 95 分钟。',
      sections: [
        { title: '一、单项选择题', qids: ['2016-1-1', '2016-1-2', '2016-1-3', '2016-1-4', '2016-1-5'] },
        { title: '二、填空题', qids: ['2016-1-6', '2016-1-7', '2016-1-8', '2016-1-9', '2016-1-10'] },
        { title: '三、简答题', qids: ['2016-1-11', '2016-1-12', '2016-1-13', '2016-1-14'] },
        { title: '四、解答题', qids: ['2016-1-15', '2016-1-16'] }
      ]
    }
  ];

  window.QUESTION_BANK = {
    meta: {
      school: '中国地质大学（北京）',
      subject: '高等数学',
      defaultExamDate: '2027-01-12'
    },
    exams: exams,
    questions: questions
  };
})();
