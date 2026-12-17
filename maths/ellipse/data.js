window.TOPIC_DATA = {
  "id": "ellipse",
  "slug": "ellipse",
  "unit": "Coordinate Geometry",
  "title": "Ellipse",
  "subtitle": "Eccentricity, focal distances, auxiliary circle, director circle & tangents/normals.",
  "theory": [
    {
      "title": "Standard Ellipse x²/a² + y²/b² = 1 (a > b)",
      "points": [
        "Eccentricity: $e = \\sqrt{1 - \\frac{b^2}{a^2}} < 1$; Foci: $(\\pm ae, 0)$; Directrices: $x = \\pm \\frac{a}{e}$.",
        "Sum of focal distances: $SP + S'P = 2a$ for every point $P$ on the ellipse.",
        "Latus Rectum $= \\frac{2b^2}{a}$; Parametric point: $(a\\cos\\theta, b\\sin\\theta)$."
      ]
    },
    {
      "title": "Tangents, Auxiliary & Director Circles",
      "points": [
        "Slope form of tangent: $y = mx \\pm \\sqrt{a^2m^2 + b^2}$.",
        "Auxiliary circle: $x^2 + y^2 = a^2$ (locus of feet of perpendiculars from foci to any tangent).",
        "Director circle: $x^2 + y^2 = a^2 + b^2$."
      ]
    }
  ],
  "traps": [
    "Always check whether $a > b$ (horizontal major axis) or $b > a$ (vertical major axis) before writing foci or eccentricity."
  ],
  "practice": [
    {
      "id": "e1",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Eccentricity",
      "stem": "The eccentricity of the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$ is:",
      "options": [
        "$3/5$",
        "$4/5$",
        "$3/4$",
        "$9/25$"
      ],
      "answer": "A",
      "solution": "$e = \\sqrt{1 - 16/25} = 3/5$."
    },
    {
      "id": "e2",
      "difficulty": "Easy",
      "format": "Numerical",
      "subtopic": "Focal Property",
      "stem": "If $P$ is any point on $\\frac{x^2}{36} + \\frac{y^2}{20} = 1$ with foci $S, S'$, find $SP + S'P$.",
      "answer": "12",
      "solution": "$SP + S'P = 2a = 2(6) = 12$."
    },
    {
      "id": "e3",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Director Circle",
      "stem": "The radius of the director circle of $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ is:",
      "options": [
        "$5$",
        "$7$",
        "$25$",
        "$\\sqrt{7}$"
      ],
      "answer": "A",
      "solution": "$R = \\sqrt{a^2 + b^2} = \\sqrt{16 + 9} = 5$."
    },
    {
      "id": "e4",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Latus Rectum",
      "stem": "Find the length of the latus rectum of $9x^2 + 16y^2 = 144$.",
      "answer": "4.5",
      "solution": "$a^2 = 16, b^2 = 9 \\implies \\frac{2b^2}{a} = \\frac{18}{4} = 4.5$."
    },
    {
      "id": "e5",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Tangency",
      "stem": "The line $y = x + c$ touches $\\frac{x^2}{9} + \\frac{y^2}{7} = 1$ if $|c|$ equals:",
      "options": [
        "$4$",
        "$2$",
        "$16$",
        "$\\sqrt{2}$"
      ],
      "answer": "A",
      "solution": "$|c| = \\sqrt{a^2m^2 + b^2} = \\sqrt{9 + 7} = 4$."
    },
    {
      "id": "e6",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Auxiliary Circle",
      "stem": "The product of perpendiculars from the foci to any tangent of $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ is:",
      "answer": "9",
      "solution": "Product of perpendiculars from foci to any tangent is always $b^2 = 9$."
    },
    {
      "id": "e7",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Properties",
      "stem": "For the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$, which statements are true?",
      "options": [
        "Distance between foci is $8$",
        "Auxiliary circle is $x^2 + y^2 = 25$",
        "Maximum area of inscribed rectangle is $30$",
        "Eccentricity is $4/5$"
      ],
      "answer": "A,B,C,D",
      "solution": "$e=4/5$, $2ae=8$, max inscribed rectangle area $= 2ab = 30$. All four hold."
    },
    {
      "id": "e8",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Reflection",
      "stem": "A ray from focus $(4,0)$ strikes $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ at $P$. The reflected ray always passes through $(-k, 0)$. Find $k$.",
      "answer": "4",
      "solution": "By optical property, a ray from one focus reflects through the other focus $(-4, 0)$, so $k = 4$."
    },
    {
      "id": "e9",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Eccentricity",
      "stem": "If the latus rectum of an ellipse is equal to half of its minor axis, its eccentricity is:",
      "options": [
        "$\\frac{\\sqrt{3}}{2}$",
        "$\\frac{1}{2}$",
        "$\\frac{1}{\\sqrt{2}}$",
        "$\\frac{\\sqrt{3}}{4}$"
      ],
      "answer": "A",
      "solution": "$2b^2/a = b \\implies b/a = 1/2 \\implies e = \\sqrt{1 - 1/4} = \\sqrt{3}/2$."
    },
    {
      "id": "e10",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Inscribed Triangle",
      "stem": "The maximum area of a triangle inscribed in $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ is $k\\sqrt{3}$. Find $k$.",
      "answer": "9",
      "solution": "Max area $= \\frac{3\\sqrt{3}}{4}ab = \\frac{3\\sqrt{3}}{4}(12) = 9\\sqrt{3} \\implies k = 9$."
    },
    {
      "id": "e11",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Normal",
      "stem": "The normal at an end of a latus rectum of an ellipse passes through an extremity of the minor axis if:",
      "options": [
        "$e^4 + e^2 - 1 = 0$",
        "$e^4 - e^2 + 1 = 0$",
        "$e^2 + e - 1 = 0$",
        "$e^4 + e^2 - 2 = 0$"
      ],
      "answer": "A",
      "solution": "Classic JEE result: plugging $(0, -b)$ into normal at $(ae, b^2/a)$ yields $e^4 + e^2 - 1 = 0$."
    },
    {
      "id": "e12",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Confocal Conics",
      "stem": "If the ellipse $\\frac{x^2}{25} + \\frac{y^2}{b^2} = 1$ and the hyperbola $\\frac{x^2}{9} - \\frac{y^2}{7} = 1$ are confocal, find $b^2$.",
      "answer": "9",
      "solution": "$c^2 = 9 + 7 = 16$, so $25 - b^2 = 16 \\implies b^2 = 9$."
    },
    {
      "id": "e13",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Common Tangent",
      "stem": "Find the positive slope $m$ of a common tangent to the ellipse $\\frac{x^2}{16} + \\frac{y^2}{4} = 1$ and the circle $x^2 + y^2 = 10$.",
      "answer": "1",
      "solution": "Equating $c^2$: $16m^2 + 4 = 10(1 + m^2) \\implies 6m^2 = 6 \\implies m = 1$."
    },
    {
      "id": "e14",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Chord with Given Midpoint",
      "stem": "The equation of the chord of the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ whose midpoint is $(2, 1)$ is:",
      "options": [
        "$9x + 8y = 26$",
        "$8x + 9y = 25$",
        "$9x - 8y = 10$",
        "$9x + 8y = 13$"
      ],
      "answer": "A",
      "solution": "Using $T = S_1$: $\\frac{2x}{16} + \\frac{y}{9} = \\frac{4}{16} + \\frac{1}{9} \\implies \\frac{x}{8} + \\frac{y}{9} = \\frac{13}{36} \\implies 9x + 8y = 26$."
    },
    {
      "id": "e15",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Focal Triangle Area",
      "stem": "Let $S$ and $S'$ be the foci of $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$. If $P$ is a point on the ellipse such that $\\angle SPS' = 90^\\circ$, find the area of $\\triangle SPS'$.",
      "answer": "9",
      "solution": "$SP + S'P = 2a = 10$ and $SP^2 + S'P^2 = (2c)^2 = 64$. Thus $2(SP)(S'P) = 100 - 64 = 36 \\implies \\text{Area} = \\frac{1}{2}(SP)(S'P) = 9$."
    },
    {
      "id": "e16",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Tangent Intercepts",
      "stem": "A tangent to $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ meets the coordinate axes at $A$ and $B$. Find the minimum possible length of the segment $AB$.",
      "answer": "7",
      "solution": "Tangent at $(a\\cos\\theta, b\\sin\\theta)$ gives intercepts $a\\sec\\theta$ and $b\\csc\\theta$. $AB^2 = a^2\\sec^2\\theta + b^2\\csc^2\\theta \\ge (a + b)^2$. Thus $AB_{\\min} = a + b = 4 + 3 = 7$."
    },
    {
      "id": "e17",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Inscribed Quadrilateral",
      "stem": "Find the maximum area of a quadrilateral inscribed in the ellipse $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$.",
      "answer": "40",
      "solution": "By affine scaling from the unit circle, the maximum area of an inscribed quadrilateral is $2ab = 2(5)(4) = 40$."
    },
    {
      "id": "e18",
      "difficulty": "Advanced",
      "format": "MCQ",
      "subtopic": "Co-normal & Auxiliary Properties",
      "stem": "For the ellipse $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ ($a > b$), which of the following statements are always true?",
      "options": [
        "At most $4$ normals can be drawn from any point in the plane",
        "The feet of perpendiculars from the foci to any tangent lie on the auxiliary circle",
        "The normal at $P$ bisects $\\angle SPS'$ internally",
        "The product of focal perpendiculars to any tangent equals $a^2$"
      ],
      "answer": "A,B,C",
      "solution": "A, B, and C are standard JEE Advanced theorems. For D, the product of focal perpendiculars is $b^2$, not $a^2$."
    },
    {
      "id": "e19",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Focal Triangle Inradius",
      "stem": "Let $S$ and $S'$ be the foci of $\\frac{x^2}{25} + \\frac{y^2}{16} = 1$, and let $B$ be an extremity of its minor axis. Find the inradius of $\\triangle BSS'$.",
      "answer": "1.5",
      "solution": "Here $a = 5, b = 4, c = \\sqrt{25 - 16} = 3$. The triangle $\\triangle BSS'$ has sides $5, 5, 6$, semi-perimeter $s = 8$, and area $\\Delta = \\frac{1}{2}(6)(4) = 12$. Thus inradius $r = \\frac{\\Delta}{s} = \\frac{12}{8} = 1.5$."
    },
    {
      "id": "e20",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Eccentricity Geometry",
      "stem": "If the minor axis of an ellipse subtends a right angle at each focus, find $2e^2$ where $e$ is the eccentricity.",
      "answer": "1",
      "solution": "At focus $(ae, 0)$, the ends of the minor axis $(0, \\pm b)$ subtend $90^\\circ$ iff $\\left(\\frac{b}{ae}\\right)\\left(\\frac{-b}{ae}\\right) = -1 \\implies b = ae$. Since $b^2 = a^2(1 - e^2)$, we get $1 - e^2 = e^2 \\implies 2e^2 = 1$."
    },
    {
      "id": "e21",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Normal Intercept",
      "stem": "A normal to the ellipse $\\frac{x^2}{25} + \\frac{y^2}{9} = 1$ at a variable point $P$ meets the major axis at $G$. Find the maximum possible distance of $G$ from the centre $O$.",
      "answer": "3.2",
      "solution": "The normal at $P(x_1, y_1)$ meets the x-axis at $G(e^2 x_1, 0)$. Here $e^2 = 1 - \\frac{9}{25} = \\frac{16}{25}$ and $|x_1| \\le 5$, so $OG_{\\max} = \\frac{16}{25}(5) = \\frac{16}{5} = 3.2$."
    },
    {
      "id": "e22",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Locus of Focal Chord Midpoints",
      "stem": "The locus of the midpoints of all chords of $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ passing through the focus $(ae, 0)$ is:",
      "options": [
        "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = \\frac{ex}{a}$",
        "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = \\frac{x}{ae}$",
        "$\\frac{x^2}{a^2} - \\frac{y^2}{b^2} = \\frac{ex}{a}$",
        "$\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = \\frac{2ex}{a}$"
      ],
      "answer": "A",
      "solution": "The chord with midpoint $(h, k)$ is $\\frac{hx}{a^2} + \\frac{ky}{b^2} = \\frac{h^2}{a^2} + \\frac{k^2}{b^2}$. Passing through $(ae, 0)$ yields $\\frac{h(ae)}{a^2} = \\frac{h^2}{a^2} + \\frac{k^2}{b^2} \\implies \\frac{x^2}{a^2} + \\frac{y^2}{b^2} = \\frac{ex}{a}$."
    },
    {
      "id": "e23",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Shortest Distance to Line",
      "stem": "If $d$ is the shortest distance between the line $x + 3y = 15$ and the ellipse $\\frac{x^2}{16} + \\frac{y^2}{1} = 1$, find $d^2$.",
      "answer": "10",
      "solution": "The tangent parallel to $x + 3y = 15$ on the same side is $x + 3y = \\sqrt{a^2(1)^2 + b^2(3)^2} = \\sqrt{16 + 9} = 5$. Thus $d = \\frac{|15 - 5|}{\\sqrt{1^2 + 3^2}} = \\frac{10}{\\sqrt{10}} = \\sqrt{10} \\implies d^2 = 10$."
    },
    {
      "id": "e24",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Director Circle",
      "stem": "Consider the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ and the point $P(3, 4)$. Which of the following statements are true?",
      "options": [
        "$P$ lies on the director circle of the ellipse",
        "The two tangents drawn from $P$ to the ellipse are perpendicular",
        "The chord of contact of $P$ is $27x + 64y = 144$",
        "$P$ lies inside the auxiliary circle"
      ],
      "answer": "A,B,C",
      "solution": "The director circle is $x^2 + y^2 = 16 + 9 = 25$, and $3^2 + 4^2 = 25$, so A and B hold. Chord of contact $T = 0$ is $\\frac{3x}{16} + \\frac{4y}{9} = 1 \\implies 27x + 64y = 144$ (C). The auxiliary circle is $x^2 + y^2 = 16$, so $P$ lies outside it (D is false)."
    },
    {
      "id": "e25",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Perpendicular Semi-Diameters",
      "stem": "If $CP$ and $CQ$ are two mutually perpendicular semi-diameters of the ellipse $\\frac{x^2}{16} + \\frac{y^2}{9} = 1$ with centre $C$, find $144\\left(\\frac{1}{CP^2} + \\frac{1}{CQ^2}\\right)$.",
      "answer": "25",
      "solution": "In polar coordinates, $\\frac{1}{CP^2} = \\frac{\\cos^2\\theta}{16} + \\frac{\\sin^2\\theta}{9}$ and $\\frac{1}{CQ^2} = \\frac{\\sin^2\\theta}{16} + \\frac{\\cos^2\\theta}{9}$. Adding gives $\\frac{1}{CP^2} + \\frac{1}{CQ^2} = \\frac{1}{16} + \\frac{1}{9} = \\frac{25}{144}$, so the answer is $25$."
    }
  ],
  "pyqs": [
    {
      "id": "ep1",
      "exam": "JEE Main",
      "year": "2022",
      "difficulty": "Easy",
      "format": "SCQ",
      "stem": "If the length of the latus rectum of an ellipse is $4$ and the distance between a focus and its nearest vertex on the major axis is $3/2$, its eccentricity is:",
      "options": [
        "$1/2$",
        "$1/3$",
        "$2/3$",
        "$1/4$"
      ],
      "answer": "B",
      "solution": "$a(1-e) = 3/2$ and $2a(1-e^2) = 4 \\implies 2(3/2)(1+e) = 4 \\implies e = 1/3$."
    },
    {
      "id": "ep2",
      "exam": "JEE Main",
      "year": "2020",
      "difficulty": "Medium",
      "format": "Numerical",
      "stem": "If the distance between the foci of an ellipse is $6$ and the distance between its directrices is $12$, find the square of the length of its latus rectum.",
      "answer": "18",
      "solution": "$2ae = 6, 2a/e = 12 \\implies a^2 = 18, e^2 = 1/2 \\implies b^2 = 9$. $LR = 2b^2/a = 18/(3\\sqrt{2}) = 3\\sqrt{2} \\implies LR^2 = 18$."
    },
    {
      "id": "ep3",
      "exam": "IIT-JEE",
      "year": "2009",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "The normal at a point $P$ on the ellipse $x^2 + 4y^2 = 16$ meets the x-axis at $Q$. If $M$ is the midpoint of $PQ$, the locus of $M$ intersects the latus rectum of the ellipse at:",
      "options": [
        "$(\\pm\\frac{3\\sqrt{5}}{2}, \\pm\\frac{2}{7})$",
        "$(\\pm 2\\sqrt{3}, \\pm\\frac{1}{7})$",
        "$(\\pm 2\\sqrt{3}, \\pm\\frac{4\\sqrt{3}}{7})$",
        "$(\\pm 2\\sqrt{3}, \\pm\\frac{1}{2})$"
      ],
      "answer": "B",
      "solution": "Normal at $P(4\\cos\\theta, 2\\sin\\theta)$ meets the x-axis at $Q(3\\cos\\theta, 0)$. Midpoint $M(h, k)$ has $h = \\frac{7}{2}\\cos\\theta, k = \\sin\\theta \\implies \\frac{4h^2}{49} + k^2 = 1$. At latus rectum $h = \\pm 2\\sqrt{3}$, $k = \\pm\\frac{1}{7}$."
    },
    {
      "id": "ep4",
      "exam": "JEE Advanced",
      "year": "2015",
      "difficulty": "Hard",
      "format": "Numerical",
      "stem": "Find the distance between the foci of the ellipse $\\frac{x^2}{9} + \\frac{y^2}{5} = 1$.",
      "answer": "4",
      "solution": "$c = \\sqrt{9 - 5} = 2$, so distance between foci is $2c = 4$."
    },
    {
      "id": "ep5",
      "exam": "AIEEE",
      "year": "2011",
      "difficulty": "Medium",
      "format": "SCQ",
      "stem": "Equation of the ellipse whose axes are the coordinate axes and which passes through $(-3, 1)$ and has eccentricity $\\sqrt{2/5}$ is:",
      "options": [
        "$3x^2 + 5y^2 = 32$",
        "$5x^2 + 3y^2 = 48$",
        "$3x^2 + 5y^2 = 15$",
        "$5x^2 + 3y^2 = 32$"
      ],
      "answer": "A",
      "solution": "$b^2/a^2 = 1 - 2/5 = 3/5$. Plugging $(-3,1)$ into $3x^2 + 5y^2 = k$ gives $27 + 5 = 32$."
    },
    {
      "id": "ep6",
      "exam": "JEE Advanced",
      "year": "2020",
      "difficulty": "Advanced",
      "format": "Numerical",
      "stem": "Let $a, b$ be positive real numbers such that $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ has eccentricity $1/2$ and latus rectum $3$. Find $a$.",
      "answer": "2",
      "solution": "$b^2/a^2 = 3/4 \\implies LR = 2b^2/a = \\frac{3}{2}a = 3 \\implies a = 2$."
    }
  ]
};
