window.TOPIC_DATA = {
  "id": "quadratic",
  "slug": "quadratic-equations",
  "unit": "Algebra",
  "title": "Quadratic Equations",
  "subtitle": "Nature of roots, Vieta's relations, Location of roots, Common roots & Newton's sums.",
  "theory": [
    {
      "title": "Foundations & Vieta's Formulas",
      "points": [
        "For $ax^2 + bx + c = 0$ ($a \\neq 0$), roots are $x = \\frac{-b \\pm \\sqrt{D}}{2a}$ where $D = b^2 - 4ac$.",
        "Sum of roots: $\\alpha + \\beta = -\\frac{b}{a}$; Product of roots: $\\alpha\\beta = \\frac{c}{a}$.",
        "If $a, b, c \\in \\mathbb{R}$ and $D < 0$, complex roots occur in conjugate pairs $p \\pm iq$."
      ]
    },
    {
      "title": "Location of Roots (JEE Advanced)",
      "points": [
        "Both roots $> k$: $D \\ge 0$, $-\\frac{b}{2a} > k$, and $a \\cdot f(k) > 0$.",
        "Number $k$ lies between roots: simply $a \\cdot f(k) < 0$.",
        "$ax^2 + bx + c > 0 \\ \\forall x \\in \\mathbb{R} \\iff a > 0$ and $D < 0$."
      ]
    },
    {
      "title": "Newton's Sums & Common Roots",
      "points": [
        "If $S_n = \\alpha^n + \\beta^n$, then $aS_n + bS_{n-1} + cS_{n-2} = 0$.",
        "Both roots common: $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$."
      ]
    }
  ],
  "traps": [
    "Always check the degenerate case $a = 0$ when the coefficient of $x^2$ contains a parameter.",
    "Do not assume irrational/complex roots occur in conjugate pairs unless coefficients are rational/real respectively."
  ],
  "practice": [
    {
      "id": "q1",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Vieta's Formulas",
      "stem": "If $\\alpha, \\beta$ are the roots of $x^2 - 7x + 10 = 0$, find $\\alpha^2 + \\beta^2$.",
      "options": [
        "$29$",
        "$39$",
        "$49$",
        "$69$"
      ],
      "answer": "A",
      "solution": "$(\\alpha+\\beta)^2 - 2\\alpha\\beta = 49 - 20 = 29$.",
      "traps": {
        "B": "Missed the factor of 2 in $2\\alpha\\beta$.",
        "C": "Computed $(\\alpha+\\beta)^2$ only."
      }
    },
    {
      "id": "q2",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Nature of Roots",
      "stem": "For what value of $k$ does $x^2 + kx + 9 = 0$ have equal real roots?",
      "options": [
        "$k = \\pm 3$",
        "$k = \\pm 6$",
        "$k = 9$",
        "$k = \\pm 18$"
      ],
      "answer": "B",
      "solution": "$D = k^2 - 36 = 0 \\implies k = \\pm 6$.",
      "traps": {
        "A": "Forgot the factor of 4 in $4ac$."
      }
    },
    {
      "id": "q3",
      "difficulty": "Easy",
      "format": "Numerical",
      "subtopic": "Vieta's Formulas",
      "stem": "If one root of $x^2 - 6x + c = 0$ is double the other, find $c$.",
      "answer": "8",
      "solution": "Roots are $\\alpha, 2\\alpha \\implies 3\\alpha = 6 \\implies \\alpha = 2$. Thus $c = 2\\alpha^2 = 8$."
    },
    {
      "id": "q4",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Modulus Equations",
      "stem": "The number of real roots of $x^2 - 5|x| + 6 = 0$ is:",
      "options": [
        "$0$",
        "$2$",
        "$3$",
        "$4$"
      ],
      "answer": "D",
      "solution": "Let $t = |x| \\ge 0$. $(t-2)(t-3)=0 \\implies |x|=2,3 \\implies x=\\pm 2, \\pm 3$ (4 roots).",
      "traps": {
        "B": "Stopped after finding $t=2,3$ without expanding $|x|=t$."
      }
    },
    {
      "id": "q5",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Range & Sign",
      "stem": "The minimum value of $f(x) = 2x^2 - 8x + 11$ for $x \\in \\mathbb{R}$ is:",
      "options": [
        "$1$",
        "$3$",
        "$5$",
        "$11$"
      ],
      "answer": "B",
      "solution": "Vertex at $x = 2 \\implies f(2) = 8 - 16 + 11 = 3$."
    },
    {
      "id": "q6",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Common Roots",
      "stem": "If $x^2 + ax + 12 = 0$ and $x^2 + bx + 15 = 0$ have a common root $x = 3$, find $a - b$.",
      "answer": "1",
      "solution": "$9+3a+12=0 \\implies a=-7$; $9+3b+15=0 \\implies b=-8$. Thus $a - b = 1$."
    },
    {
      "id": "q7",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Location of Roots",
      "stem": "For $x^2 - 2ax + a^2 + a - 3 = 0$, if both roots are real and strictly less than $3$, which are true?",
      "options": [
        "$a < 2$",
        "$a = 2$ works",
        "$a \\in (2,3)$",
        "$a = 0$ is valid"
      ],
      "answer": "A,D",
      "solution": "$D \\ge 0 \\implies a \\le 3$; vertex $a < 3$; $f(3) > 0 \\implies (a-2)(a-3)>0 \\implies a < 2$. So A and D hold.",
      "traps": {
        "A,B": "Used $f(3) \\ge 0$ instead of strict $f(3) > 0$."
      }
    },
    {
      "id": "q8",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Always Positive",
      "stem": "The number of integral values of $m$ for which $x^2 - 2mx + m + 6 > 0 \\ \\forall x \\in \\mathbb{R}$ is:",
      "options": [
        "$3$",
        "$4$",
        "$5$",
        "$6$"
      ],
      "answer": "B",
      "solution": "$D < 0 \\implies 4m^2 - 4(m+6) < 0 \\implies (m-3)(m+2) < 0 \\implies m \\in (-2, 3)$. Integers: $-1,0,1,2$ (4 values)."
    },
    {
      "id": "q9",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Newton's Sums",
      "stem": "If $\\alpha, \\beta$ are roots of $x^2 - 8x - 3 = 0$ and $a_n = \\alpha^n - \\beta^n$, find $\\frac{a_{12} - 3a_{10}}{2a_{11}}$.",
      "answer": "4",
      "solution": "$a_{12} - 3a_{10} = 8a_{11} \\implies \\frac{8a_{11}}{2a_{11}} = 4$."
    },
    {
      "id": "q10",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Functional/Roots",
      "stem": "If $f(x) = ax^2 + bx + c$ has no real roots and $a + b + c < 0$, then:",
      "options": [
        "$c > 0$",
        "$c < 0$",
        "$c = 0$",
        "Sign of $c$ cannot be determined"
      ],
      "answer": "B",
      "solution": "Since $f(x)$ never crosses the x-axis and $f(1) = a+b+c < 0$, $f(x) < 0 \\ \\forall x$, so $f(0) = c < 0$."
    },
    {
      "id": "q11",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Parameter Roots",
      "stem": "Find the number of real values of $a$ for which $x^2 + ax + 1 = 0$ and $x^2 + x + a = 0$ have a common real root.",
      "answer": "1",
      "solution": "Subtracting gives $(a-1)(x-1)=0$. For $a=1$, $x^2+x+1=0$ has no real roots. For $x=1$, $1+a+1=0 \\implies a=-2$ (1 value)."
    },
    {
      "id": "q12",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Inequalities",
      "stem": "If $\\alpha, \\beta$ are roots of $x^2 - 2x + 3 = 0$, find the value of $(\\alpha^3 - 3\\alpha^2 + 5\\alpha - 2) + (\\beta^3 - 3\\beta^2 + 5\\beta - 2)$.",
      "options": [
        "$0$",
        "$1$",
        "$2$",
        "$4$"
      ],
      "answer": "C",
      "solution": "Since $x^3-3x^2+5x-2 = (x-1)(x^2-2x+3) + 1$, each expression equals $1$, so their sum is $2$."
    },
    {
      "id": "q13",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Location of Roots",
      "stem": "Find the number of integral values of $a$ for which both roots of $x^2 - 2ax + a^2 - 1 = 0$ lie strictly in the interval $(-2, 4)$.",
      "answer": "3",
      "solution": "Factoring gives $(x - (a-1))(x - (a+1)) = 0$, so roots are $a - 1$ and $a + 1$. Requiring $-2 < a - 1$ and $a + 1 < 4$ gives $-1 < a < 3$. The integers are $0, 1, 2$ (3 values)."
    },
    {
      "id": "q14",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Exponential-Quadratic",
      "stem": "Find the sum of all real solutions of the equation $(x^2 - 5x + 5)^{x^2 + 4x - 60} = 1$.",
      "answer": "3",
      "solution": "Three cases: (1) Base $= 1 \\implies x^2 - 5x + 4 = 0 \\implies x = 1, 4$. (2) Exponent $= 0$ (base $\\neq 0$) $\\implies x^2 + 4x - 60 = 0 \\implies x = -10, 6$. (3) Base $= -1$ and exponent is even: $x^2 - 5x + 6 = 0 \\implies x = 2, 3$. At $x = 2$, exponent $= -48$ (even, valid); at $x = 3$, exponent $= -39$ (odd, invalid). Sum $= 1 + 4 - 10 + 6 + 2 = 3$."
    },
    {
      "id": "q15",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Newton's Sums",
      "stem": "If $\\alpha, \\beta$ are the roots of $x^2 - 4x + 1 = 0$, find the value of $\\alpha^4 + \\beta^4$.",
      "answer": "194",
      "solution": "$\\alpha + \\beta = 4, \\alpha\\beta = 1 \\implies \\alpha^2 + \\beta^2 = 16 - 2 = 14 \\implies \\alpha^4 + \\beta^4 = 14^2 - 2(1)^2 = 194$."
    },
    {
      "id": "q16",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Range of Rational Quadratic",
      "stem": "For all $x \\in \\mathbb{R}$, the range of the expression $y = \\frac{x^2 + 2x + 3}{x^2 + 2x + 2}$ is:",
      "options": [
        "$(1, 2]$",
        "$[1, 2]$",
        "$(1, 3/2]$",
        "$[1, 2)$"
      ],
      "answer": "A",
      "solution": "Rewrite $y = 1 + \\frac{1}{(x+1)^2 + 1}$. Since $(x+1)^2 + 1 \\in [1, \\infty)$, its reciprocal lies in $(0, 1]$, so $y \\in (1, 2]$.",
      "traps": {
        "B": "Included $y = 1$, which is only approached asymptotically as $|x| \\to \\infty$."
      }
    },
    {
      "id": "q17",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Common Roots & Cube Roots of Unity",
      "stem": "Find the number of common roots (real or complex) of the equations $x^3 + 2x^2 + 2x + 1 = 0$ and $x^{2026} + x^{2024} + 1 = 0$.",
      "answer": "2",
      "solution": "Factoring the first gives $(x + 1)(x^2 + x + 1) = 0$, with roots $-1, \\omega, \\omega^2$. Testing in the second: $x = -1$ gives $1 + 1 + 1 = 3 \\neq 0$. Since $2026 \\equiv 1 \\pmod 3$ and $2024 \\equiv 2 \\pmod 3$, both $\\omega$ and $\\omega^2$ give $\\omega + \\omega^2 + 1 = 0$. Thus there are $2$ common roots."
    },
    {
      "id": "q18",
      "difficulty": "Advanced",
      "format": "MCQ",
      "subtopic": "Rolle's Theorem & Roots",
      "stem": "Let $a, b, c \\in \\mathbb{R}$ ($a \\neq 0$) satisfy $a + b + c = 0$. Which of the following statements are necessarily true for $g(x) = 3ax^2 + 2bx + c$?",
      "options": [
        "$g(x) = 0$ has at least one real root in $(0, 1)$",
        "The discriminant of $g(x) = 0$ is strictly positive",
        "$g(0) \\cdot g(1) \\le 0$ always",
        "$b^2 \\ge 3ac$"
      ],
      "answer": "A,B,D",
      "solution": "Consider $f(x) = ax^3 + bx^2 + cx$. Since $f(0) = 0$ and $f(1) = a + b + c = 0$, Rolle's Theorem guarantees a root of $f'(x) = g(x) = 0$ in $(0, 1)$ (A). Substituting $b = -(a + c)$ into the discriminant gives $D/4 = b^2 - 3ac = a^2 - ac + c^2 = (a - c/2)^2 + 3c^2/4 > 0$ since $a \\neq 0$, so both B and D hold."
    },
    {
      "id": "q19",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Integer-Root Bounding",
      "stem": "Positive integers $p, q, r$ satisfy that $px^2 - qx + r = 0$ has two distinct real roots strictly between $0$ and $1$. If $q$ is even, find the minimum possible value of $p$.",
      "answer": "6",
      "solution": "Let $f(x) = px^2 - qx + r = p(x-\\alpha)(x-\\beta)$ with $0 < \\alpha < \\beta < 1$. Since $p, q, r \\in \\mathbb{Z}^+$, $f(0) = r \\ge 1$ and $f(1) = p - q + r \\ge 1$. By AM-GM (strict since $\\alpha \\neq \\beta$), $p^2 \\alpha(1-\\alpha)\\beta(1-\\beta) = f(0)f(1) \\ge 1 \\implies p > 4$, so $p \\ge 5$. For $p = 5$ and $q$ even: $q \\in \\{2, 4\\}$ gives $D = q^2 - 20r \\le 16 - 20 < 0$ (no real roots), and $q \\ge 6$ forces $f(1) = 5 - q + r \\le 0$ unless $r \\ge 2$ (which fails $D > 0$). For $p = 6$, taking $q = 6, r = 1$ gives $6x^2 - 6x + 1 = 0$, whose roots are $\\frac{3 \\pm \\sqrt{3}}{6} \\in (0, 1)$. Thus $p_{\\min} = 6$."
    },
    {
      "id": "q20",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Common Roots",
      "stem": "If the equations $x^2 + ax + 12 = 0$, $x^2 + bx + 15 = 0$, and $x^2 + (a + b)x + 36 = 0$ share a common positive root, find $|a + b|$.",
      "answer": "15",
      "solution": "Let $r > 0$ be the common root. Adding the first two equations gives $2r^2 + (a+b)r + 27 = 0$. Subtracting the third equation $r^2 + (a+b)r + 36 = 0$ yields $r^2 - 9 = 0 \\implies r = 3$. Substituting $r = 3$ into the first two gives $a = -7$ and $b = -8$, so $|a + b| = 15$."
    },
    {
      "id": "q21",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Functional / Nested Quadratics",
      "stem": "Find the number of distinct real roots of the equation $(x^2 - 3x + 1)^2 - 3(x^2 - 3x + 1) + 1 = x$.",
      "answer": "4",
      "solution": "Let $f(x) = x^2 - 3x + 1$. We need $f(f(x)) = x$, so $f(x) - x = x^2 - 4x + 1$ divides $f(f(x)) - x$. Factoring gives $(x^2 - 4x + 1)(x^2 - 2x - 1) = 0$. The discriminants are $D_1 = 16 - 4 = 12 > 0$ (roots $2 \\pm \\sqrt{3}$) and $D_2 = 4 + 4 = 8 > 0$ (roots $1 \\pm \\sqrt{2}$). All $4$ roots are real and distinct."
    },
    {
      "id": "q22",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Reciprocal Equations",
      "stem": "The sum of all real roots of the equation $x^4 - 5x^3 + 6x^2 - 5x + 1 = 0$ is:",
      "options": [
        "$4$",
        "$5$",
        "$1$",
        "$6$"
      ],
      "answer": "A",
      "solution": "Divide by $x^2$ ($x \\neq 0$) and set $t = x + \\frac{1}{x}$: $(t^2 - 2) - 5t + 6 = 0 \\implies (t - 1)(t - 4) = 0$. For $t = 1$, $x^2 - x + 1 = 0$ has no real roots ($D = -3 < 0$). For $t = 4$, $x^2 - 4x + 1 = 0$ has two real roots whose sum is $4$.",
      "traps": {
        "B": "Added the sum of complex roots ($1$) from $x^2 - x + 1 = 0$ to the real root sum ($4$)."
      }
    },
    {
      "id": "q23",
      "difficulty": "Advanced",
      "format": "MCQ",
      "subtopic": "Location of Roots",
      "stem": "Consider $f(x) = x^2 - (k + 1)x + k^2 + k - 8 = 0$. If one root is strictly greater than $2$ and the other is strictly less than $2$, which of the following are true?",
      "options": [
        "$k \\in (-2, 3)$",
        "There are exactly $4$ integral values of $k$",
        "$k = 3$ satisfies the condition",
        "$k = 0$ satisfies the condition"
      ],
      "answer": "A,B,D",
      "solution": "Since $a = 1 > 0$, $2$ lies strictly between the roots iff $f(2) < 0$: $4 - 2(k+1) + k^2 + k - 8 < 0 \\implies k^2 - k - 6 < 0 \\implies (k - 3)(k + 2) < 0 \\implies k \\in (-2, 3)$ (A). The integers are $-1, 0, 1, 2$ (4 values: B, D). At $k = 3$, $f(2) = 0$, so $2$ itself is a root (C is false)."
    },
    {
      "id": "q24",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Optimization of Roots",
      "stem": "If $\\alpha$ and $\\beta$ are the roots of $x^2 - (a - 2)x - (a + 1) = 0$, find the minimum possible value of $\\alpha^2 + \\beta^2$ as $a$ varies over $\\mathbb{R}$.",
      "answer": "5",
      "solution": "$\\alpha^2 + \\beta^2 = (\\alpha + \\beta)^2 - 2\\alpha\\beta = (a - 2)^2 + 2(a + 1) = a^2 - 2a + 6 = (a - 1)^2 + 5$. The minimum value is $5$ (attained at $a = 1$, where $D = 9 > 0$)."
    },
    {
      "id": "q25",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Integral Roots",
      "stem": "Find the number of integral values of $k$ for which the equation $x^2 + kx + (k + 3) = 0$ has both roots as integers.",
      "answer": "4",
      "solution": "For integer roots, $D = k^2 - 4k - 12 = (k - 2)^2 - 16 = m^2$ for some integer $m \\ge 0$. Thus $(k - 2 - m)(k - 2 + m) = 16$. Matching same-parity factor pairs of $16$: $(2, 8), (4, 4), (-8, -2), (-4, -4)$ gives $k - 2 \\in \\{5, 4, -5, -4\\}$, i.e., $k \\in \\{-3, -2, 6, 7\\}$ (4 values)."
    }
  ],
  "pyqs": [
    {
      "id": "qp1",
      "exam": "JEE Main",
      "year": "2023",
      "difficulty": "Easy",
      "format": "SCQ",
      "stem": "If $\\alpha, \\beta$ are the roots of $x^2 - x - 1 = 0$ and $S_n = 2023\\alpha^n + 2024\\beta^n$, then:",
      "options": [
        "$S_{12} = S_{11} + S_{10}$",
        "$S_{12} = S_{11} - S_{10}$",
        "$2S_{12} = S_{11} + S_{10}$",
        "$S_{11} = S_{12} + S_{10}$"
      ],
      "answer": "A",
      "solution": "Since $\\alpha^2 = \\alpha + 1$ and $\\beta^2 = \\beta + 1$, $S_n = S_{n-1} + S_{n-2}$."
    },
    {
      "id": "qp2",
      "exam": "JEE Main",
      "year": "2021",
      "difficulty": "Medium",
      "format": "Numerical",
      "stem": "The number of real roots of $e^{4x} + 2e^{3x} - e^x - 6 = 0$ is:",
      "answer": "1",
      "solution": "Let $t = e^x > 0$. $f(t) = t^4 + 2t^3 - t - 6$. $f'(t) = 4t^3 + 6t^2 - 1$ has 1 positive root; $f(0) = -6$, so exactly 1 positive root."
    },
    {
      "id": "qp3",
      "exam": "IIT-JEE",
      "year": "2011",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "Let $\\alpha, \\beta$ be the roots of $x^2 - 6x - 2 = 0$ with $\\alpha > \\beta$. If $a_n = \\alpha^n - \\beta^n$, then $\\frac{a_{10} - 2a_8}{2a_9}$ equals:",
      "options": [
        "$1$",
        "$2$",
        "$3$",
        "$4$"
      ],
      "answer": "C",
      "solution": "$a_{10} - 2a_8 = 6a_9 \\implies \\frac{6a_9}{2a_9} = 3$."
    },
    {
      "id": "qp4",
      "exam": "JEE Advanced",
      "year": "2016",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "Let $-\\frac{\\pi}{6} < \\theta < -\\frac{\\pi}{12}$. If $\\alpha_1, \\beta_1$ are roots of $x^2 - 2x\\sec\\theta + 1 = 0$ and $\\alpha_2, \\beta_2$ of $x^2 + 2x\\tan\\theta - 1 = 0$ with $\\alpha_1 > \\beta_1, \\alpha_2 > \\beta_2$, then $\\alpha_1 + \\beta_2$ equals:",
      "options": [
        "$2(\\sec\\theta - \\tan\\theta)$",
        "$2\\sec\\theta$",
        "$-2\\tan\\theta$",
        "$0$"
      ],
      "answer": "C",
      "solution": "Since $\\tan\\theta < 0$, $\\alpha_1 = \\sec\\theta - \\tan\\theta$ and $\\beta_2 = -\\tan\\theta - \\sec\\theta$, so $\\alpha_1 + \\beta_2 = -2\\tan\\theta$."
    },
    {
      "id": "qp5",
      "exam": "AIEEE",
      "year": "2009",
      "difficulty": "Medium",
      "format": "SCQ",
      "stem": "If the roots of $bx^2 + cx + a = 0$ are imaginary, then for all real $x$, $3b^2x^2 + 6bcx + 2c^2$ is:",
      "options": [
        "Greater than $4ab$",
        "Less than $4ab$",
        "Greater than $-4ab$",
        "Less than $-4ab$"
      ],
      "answer": "C",
      "solution": "Vertex value is $2c^2 - 3c^2 = -c^2 > -4ab$ since $c^2 - 4ab < 0$."
    },
    {
      "id": "qp6",
      "exam": "IOQM",
      "year": "2020",
      "difficulty": "Advanced",
      "format": "Numerical",
      "stem": "Find the number of integers $n$ such that $n^2 - 19n + 99$ is a perfect square.",
      "answer": "4",
      "solution": "Let $n^2 - 19n + 99 = k^2 \\implies (2n-19)^2 + 35 = (2k)^2 \\implies (2k - 2n + 19)(2k + 2n - 19) = 35$. Factoring $35 = 1\\cdot 35, 5\\cdot 7$ gives 4 integer values of $n$."
    }
  ]
};
