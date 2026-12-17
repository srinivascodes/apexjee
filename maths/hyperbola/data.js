window.TOPIC_DATA = {
  "id": "hyperbola",
  "slug": "hyperbola",
  "unit": "Coordinate Geometry",
  "title": "Hyperbola",
  "subtitle": "Eccentricity, conjugate hyperbola, asymptotes, rectangular hyperbola xy=c² & tangents.",
  "theory": [
    {
      "title": "Standard Hyperbola x²/a² − y²/b² = 1",
      "points": [
        "Eccentricity: $e = \\sqrt{1 + \\frac{b^2}{a^2}} > 1$; Foci: $(\\pm ae, 0)$; Directrices: $x = \\pm \\frac{a}{e}$.",
        "Difference of focal distances: $|SP - S'P| = 2a$.",
        "Conjugate hyperbola: $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = -1$, with $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$."
      ]
    },
    {
      "title": "Asymptotes & Rectangular Hyperbola",
      "points": [
        "Asymptotes: $y = \\pm \\frac{b}{a}x$. Angle between them is $2\\tan^{-1}(b/a)$.",
        "Rectangular hyperbola ($a = b$): $e = \\sqrt{2}$. In rotated form $xy = c^2$, parametric point is $(ct, c/t)$."
      ]
    }
  ],
  "traps": [
    "Director circle $x^2 + y^2 = a^2 - b^2$ is real ONLY when $a > b$ (i.e., $e < \\sqrt{2}$)."
  ],
  "practice": [
    {
      "id": "h1",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Eccentricity",
      "stem": "The eccentricity of the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$ is:",
      "options": [
        "$5/3$",
        "$5/4$",
        "$4/3$",
        "$\\sqrt{7}/3$"
      ],
      "answer": "A",
      "solution": "$e = \\sqrt{1 + 16/9} = 5/3$."
    },
    {
      "id": "h2",
      "difficulty": "Easy",
      "format": "Numerical",
      "subtopic": "Focal Property",
      "stem": "For any point $P$ on $\\frac{x^2}{25} - \\frac{y^2}{11} = 1$ with foci $S, S'$, find $|SP - S'P|$.",
      "answer": "10",
      "solution": "$|SP - S'P| = 2a = 10$."
    },
    {
      "id": "h3",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Asymptotes",
      "stem": "The asymptotes of $4x^2 - 9y^2 = 36$ are:",
      "options": [
        "$2x \\pm 3y = 0$",
        "$3x \\pm 2y = 0$",
        "$4x \\pm 9y = 0$",
        "$x \\pm y = 0$"
      ],
      "answer": "A",
      "solution": "Set constant to 0: $4x^2 - 9y^2 = 0 \\implies 2x \\pm 3y = 0$."
    },
    {
      "id": "h4",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Conjugate Hyperbola",
      "stem": "If $e_1 = 2$ is the eccentricity of a hyperbola and $e_2$ is that of its conjugate, find $3e_2^2$.",
      "answer": "4",
      "solution": "$\\frac{1}{4} + \\frac{1}{e_2^2} = 1 \\implies e_2^2 = 4/3 \\implies 3e_2^2 = 4$."
    },
    {
      "id": "h5",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Tangency",
      "stem": "The line $y = 2x + c$ touches $\\frac{x^2}{4} - \\frac{y^2}{7} = 1$ if $|c|$ equals:",
      "options": [
        "$3$",
        "$9$",
        "$\\sqrt{23}$",
        "$1$"
      ],
      "answer": "A",
      "solution": "$|c| = \\sqrt{a^2m^2 - b^2} = \\sqrt{16 - 7} = 3$."
    },
    {
      "id": "h6",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Rectangular Hyperbola",
      "stem": "Find the area of the triangle formed by any tangent to $xy = 12$ and the coordinate axes.",
      "answer": "24",
      "solution": "Area is constant and equals $2c^2 = 2(12) = 24$."
    },
    {
      "id": "h7",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Director Circle",
      "stem": "For $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$, which statements are true?",
      "options": [
        "Eccentricity is $5/4$",
        "Director circle is $x^2 + y^2 = 7$",
        "Latus rectum is $9/2$",
        "Asymptotes are perpendicular"
      ],
      "answer": "A,B,C",
      "solution": "$e=5/4$, $a^2-b^2=7 > 0$, $LR=2(9)/4=9/2$. Asymptotes are not perpendicular since $a \\neq b$."
    },
    {
      "id": "h8",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Normal to xy=c²",
      "stem": "If the normal to $xy = c^2$ at $t_1 = 2$ meets the curve again at $t_2$, find $-8t_2$.",
      "answer": "1",
      "solution": "$t_1^3 t_2 = -1 \\implies 8t_2 = -1 \\implies -8t_2 = 1$."
    },
    {
      "id": "h9",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Asymptote Angle",
      "stem": "If the angle between the asymptotes of a hyperbola is $60^\\circ$, its eccentricity is:",
      "options": [
        "$2/\\sqrt{3}$",
        "$2$",
        "$\\sqrt{2}$",
        "$\\sqrt{3}$"
      ],
      "answer": "A",
      "solution": "$2\\tan^{-1}(b/a) = 60^\\circ \\implies b/a = 1/\\sqrt{3} \\implies e = \\sqrt{1 + 1/3} = 2/\\sqrt{3}$."
    },
    {
      "id": "h10",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Orthogonal Conics",
      "stem": "An ellipse and a hyperbola have the same foci. Find the angle (in degrees) at which they intersect.",
      "answer": "90",
      "solution": "Confocal central conics always intersect orthogonally ($90^\\circ$)."
    },
    {
      "id": "h11",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Asymptotes",
      "stem": "The product of perpendiculars from any point on $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ to its asymptotes is:",
      "options": [
        "$\\frac{a^2b^2}{a^2+b^2}$",
        "$\\frac{a^2b^2}{a^2-b^2}$",
        "$a^2+b^2$",
        "$ab$"
      ],
      "answer": "A",
      "solution": "Classic JEE result: $p_1 p_2 = \\frac{a^2b^2}{a^2 + b^2}$."
    },
    {
      "id": "h12",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Hyperbola Centre",
      "stem": "Find the distance between the foci of $9x^2 - 16y^2 - 18x - 64y - 199 = 0$.",
      "answer": "10",
      "solution": "$9(x-1)^2 - 16(y+2)^2 = 144 \\implies a^2=16, b^2=9 \\implies c = 5 \\implies 2c = 10$."
    },
    {
      "id": "h13",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Rectangular Hyperbola Orthocentre",
      "stem": "A triangle is inscribed in the rectangular hyperbola $xy = 6$. If its orthocentre is $(h, k)$, find the value of $hk$.",
      "answer": "6",
      "solution": "The orthocentre of any triangle inscribed in $xy = c^2$ always lies on the same hyperbola $xy = c^2$. Hence $hk = 6$."
    },
    {
      "id": "h14",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Chord with Given Midpoint",
      "stem": "The equation of the chord of the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ bisected at $(5, 2)$ is:",
      "options": [
        "$10x - 9y = 32$",
        "$10x + 9y = 68$",
        "$9x - 10y = 25$",
        "$5x - 9y = 7$"
      ],
      "answer": "A",
      "solution": "Using $T = S_1$: $\\frac{5x}{9} - \\frac{2y}{4} = \\frac{25}{9} - 1 = \\frac{16}{9} \\implies 10x - 9y = 32$."
    },
    {
      "id": "h15",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Tangent & Asymptotes Area",
      "stem": "Any tangent to $\\frac{x^2}{16} - \\frac{y^2}{9} = 1$ meets its asymptotes at $P$ and $Q$. Find the area of $\\triangle OPQ$ where $O$ is the origin.",
      "answer": "12",
      "solution": "The triangle formed by any tangent to $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ with its asymptotes has constant area $ab = 4 \\times 3 = 12$."
    },
    {
      "id": "h16",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Common Tangent",
      "stem": "Find the positive slope $m$ of a common tangent to the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{7} = 1$ and the circle $x^2 + y^2 = 1$.",
      "answer": "1",
      "solution": "Equating $c^2$: $9m^2 - 7 = 1(1 + m^2) \\implies 8m^2 = 8 \\implies m = 1$."
    },
    {
      "id": "h17",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Director Circle Existence",
      "stem": "Find the number of points in the plane from which a pair of mutually perpendicular real tangents can be drawn to $\\frac{x^2}{9} - \\frac{y^2}{16} = 1$.",
      "answer": "0",
      "solution": "The director circle is $x^2 + y^2 = a^2 - b^2 = 9 - 16 = -7 < 0$, which has no real points. Thus $0$ such points exist."
    },
    {
      "id": "h18",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Conjugate Eccentricities",
      "stem": "If $e_1$ and $e_2$ are the eccentricities of a hyperbola and its conjugate hyperbola, find the minimum possible value of $(e_1 + e_2)^2$.",
      "answer": "8",
      "solution": "Since $\\frac{1}{e_1^2} + \\frac{1}{e_2^2} = 1$, by Power Mean / Cauchy-Schwarz, $e_1 + e_2$ is minimized when $e_1 = e_2 = \\sqrt{2}$, giving $(e_1 + e_2)^2 \\ge (2\\sqrt{2})^2 = 8$."
    },
    {
      "id": "h19",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Normal to Rectangular Hyperbola",
      "stem": "The normal to the rectangular hyperbola $xy = 8$ at $P(4, 2)$ intersects the hyperbola again at $Q(x_2, y_2)$. Find $|x_2 - y_2|$.",
      "answer": "7",
      "solution": "Differentiating $xy = 8$ gives $\\frac{dy}{dx} = -\\frac{y}{x} = -\\frac{1}{2}$ at $(4, 2)$, so the normal has slope $2$: $y - 2 = 2(x - 4) \\implies y = 2x - 6$. Intersecting with $xy = 8$ gives $x(2x - 6) = 8 \\implies x^2 - 3x - 4 = 0 \\implies x_2 = -1, y_2 = -8$. Hence $|x_2 - y_2| = |-1 - (-8)| = 7$."
    },
    {
      "id": "h20",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Tangent & Asymptotes",
      "stem": "A tangent to $\\frac{x^2}{9} - \\frac{y^2}{4} = 1$ meets its asymptotes at $A$ and $B$. If $O$ is the centre of the hyperbola, find the value of $OA \\cdot OB$.",
      "answer": "13",
      "solution": "For any tangent to $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ meeting the asymptotes at $A$ and $B$, $OA \\cdot OB$ is constant and equals $a^2 + b^2 = 9 + 4 = 13$."
    },
    {
      "id": "h21",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Confocal Conics Intersection",
      "stem": "Let $P(x_0, y_0)$ be a point of intersection of the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ and the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{7} = 1$. Find $x_0^2 + y_0^2$.",
      "answer": "18",
      "solution": "Solving the linear system in $x_0^2$ and $y_0^2$: multiply the first by $7$ and second by $9$ and add to get $x_0^2\\left(\\frac{7}{25} + 1\\right) = 16 \\implies x_0^2 = \\frac{225}{16}$, and $y_0^2 = \\frac{63}{16}$. Thus $x_0^2 + y_0^2 = \\frac{288}{16} = 18$."
    },
    {
      "id": "h22",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Pedal Curve / Foot of Perpendicular",
      "stem": "The locus of the foot of the perpendicular drawn from the centre of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ to any of its tangents is:",
      "options": [
        "$(x^2 + y^2)^2 = a^2x^2 - b^2y^2$",
        "$(x^2 + y^2)^2 = a^2x^2 + b^2y^2$",
        "$(x^2 - y^2)^2 = a^2x^2 - b^2y^2$",
        "$x^2 + y^2 = a^2 - b^2$"
      ],
      "answer": "A",
      "solution": "If $(h, k)$ is the foot of the perpendicular from $(0, 0)$, the tangent is $hx + ky = h^2 + k^2$ ($m = -h/k,\\ c = (h^2+k^2)/k$). Applying $c^2 = a^2m^2 - b^2$ yields $(h^2 + k^2)^2 = a^2h^2 - b^2k^2$."
    },
    {
      "id": "h23",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Eccentricity & Latus Rectum",
      "stem": "If a latus rectum of the hyperbola $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ subtends a right angle at its centre, and $e$ is its eccentricity, find $(2e - 1)^2$.",
      "answer": "5",
      "solution": "Ends of the latus rectum $(ae, \\pm b^2/a)$ subtend $90^\\circ$ at $(0, 0)$ iff $\\frac{b^2/a}{ae} = 1 \\implies e^2 - 1 = e \\implies e = \\frac{1 + \\sqrt{5}}{2}$. Thus $(2e - 1)^2 = (\\sqrt{5})^2 = 5$."
    },
    {
      "id": "h24",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Rectangular Hyperbola Properties",
      "stem": "For the rectangular hyperbola $xy = 16$, which of the following statements are true?",
      "options": [
        "Its eccentricity is $\\sqrt{2}$",
        "Its foci are $(4\\sqrt{2}, 4\\sqrt{2})$ and $(-4\\sqrt{2}, -4\\sqrt{2})$",
        "The length of its latus rectum is $8\\sqrt{2}$",
        "The tangent at $(4, 4)$ is $x + y = 8$"
      ],
      "answer": "A,B,C,D",
      "solution": "For $xy = c^2$ with $c = 4$: $e = \\sqrt{2}$ (A), foci are $(\\pm c\\sqrt{2}, \\pm c\\sqrt{2}) = (\\pm 4\\sqrt{2}, \\pm 4\\sqrt{2})$ (B), latus rectum $= 2c\\sqrt{2} = 8\\sqrt{2}$ (C), and tangent at $(4, 4)$ is $4y + 4x = 32 \\implies x + y = 8$ (D)."
    },
    {
      "id": "h25",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Shortest Distance from Point",
      "stem": "If $d$ is the shortest distance from the point $(0, 3)$ to the hyperbola $x^2 - y^2 = 1$, find $2d^2$.",
      "answer": "11",
      "solution": "For $(x, y)$ on $x^2 = 1 + y^2$, the squared distance from $(0, 3)$ is $d^2 = (1 + y^2) + (y - 3)^2 = 2y^2 - 6y + 10 = 2\\left(y - \\frac{3}{2}\\right)^2 + \\frac{11}{2}$. The minimum occurs at $y = \\frac{3}{2}$ (giving $x^2 = \\frac{13}{4} > 0$), so $2d^2 = 11$."
    }
  ],
  "pyqs": [
    {
      "id": "hp1",
      "exam": "JEE Main",
      "year": "2023",
      "difficulty": "Easy",
      "format": "SCQ",
      "stem": "If the latus rectum of a hyperbola is $8$ and its eccentricity is $3/\\sqrt{5}$, then $a^2$ equals:",
      "options": [
        "$25$",
        "$20$",
        "$16$",
        "$10$"
      ],
      "answer": "A",
      "solution": "$b^2/a^2 = e^2 - 1 = 4/5 \\implies LR = 2b^2/a = \\frac{8}{5}a = 8 \\implies a = 5 \\implies a^2 = 25$."
    },
    {
      "id": "hp2",
      "exam": "JEE Main",
      "year": "2021",
      "difficulty": "Medium",
      "format": "Numerical",
      "stem": "Let $H: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ have foci $(\\pm 2, 0)$ and eccentricity $2$. Find $4a^2$.",
      "answer": "4",
      "solution": "$ae = 2$ and $e = 2 \\implies a = 1 \\implies 4a^2 = 4$."
    },
    {
      "id": "hp3",
      "exam": "IIT-JEE",
      "year": "2011",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "Let $P(6, 3)$ be a point on $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$. If the normal at $P$ intersects the x-axis at $(9, 0)$, then the eccentricity of the hyperbola is:",
      "options": [
        "$\\sqrt{5/2}$",
        "$\\sqrt{3/2}$",
        "$\\sqrt{2}$",
        "$\\sqrt{3}$"
      ],
      "answer": "B",
      "solution": "X-intercept of normal is $e^2 x_1 = 9 \\implies 6e^2 = 9 \\implies e = \\sqrt{3/2}$."
    },
    {
      "id": "hp4",
      "exam": "JEE Advanced",
      "year": "2017",
      "difficulty": "Hard",
      "format": "Numerical",
      "stem": "If $2x - y + 1 = 0$ is a tangent to $\\frac{x^2}{a^2} - \\frac{y^2}{16} = 1$, then $a^2$ is:",
      "answer": "4.25",
      "solution": "$c^2 = a^2 m^2 - b^2 \\implies 1 = 4a^2 - 16 \\implies a^2 = 17/4 = 4.25$."
    },
    {
      "id": "hp5",
      "exam": "AIEEE",
      "year": "2010",
      "difficulty": "Medium",
      "format": "SCQ",
      "stem": "If the eccentricity of $\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ is $\\sqrt{2}$, then the angle between its asymptotes is:",
      "options": [
        "$45^\\circ$",
        "$60^\\circ$",
        "$90^\\circ$",
        "$120^\\circ$"
      ],
      "answer": "C",
      "solution": "$e = \\sqrt{2}$ means rectangular hyperbola ($a = b$), so asymptotes are perpendicular ($90^\\circ$)."
    },
    {
      "id": "hp6",
      "exam": "JEE Advanced",
      "year": "2018",
      "difficulty": "Advanced",
      "format": "Numerical",
      "stem": "Let $H: \\frac{x^2}{a^2} - \\frac{y^2}{b^2} = 1$ where $a > b > 0$ have eccentricity $\\sqrt{5}/2$ and pass through $(2\\sqrt{2}, 1)$. Find $a^2$.",
      "answer": "4",
      "solution": "$b^2 = a^2(5/4 - 1) = a^2/4$. Plugging $(2\\sqrt{2}, 1)$: $8/a^2 - 4/a^2 = 1 \\implies a^2 = 4$."
    }
  ]
};
