window.TOPIC_DATA = {
  "id": "parabola",
  "slug": "parabola",
  "unit": "Coordinate Geometry",
  "title": "Parabola",
  "subtitle": "Standard form y²=4ax, focal chords, parametric tangents/normals & optical property.",
  "theory": [
    {
      "title": "Standard Parabola y² = 4ax",
      "points": [
        "Focus $S(a, 0)$, Directrix $x = -a$, Latus Rectum $= 4a$, Parametric point $P(at^2, 2at)$.",
        "Focal distance of $P(x_1, y_1)$ is $x_1 + a$.",
        "If $P(t_1)$ and $Q(t_2)$ are ends of a focal chord, then $t_1 t_2 = -1$."
      ]
    },
    {
      "title": "Tangents & Normals",
      "points": [
        "Slope form of tangent: $y = mx + \\frac{a}{m}$; Parametric tangent: $ty = x + at^2$.",
        "Slope form of normal: $y = mx - 2am - am^3$; Parametric normal: $y + tx = 2at + at^3$.",
        "Tangents at ends of a focal chord intersect perpendicularly on the directrix."
      ]
    }
  ],
  "traps": [
    "For $x^2 = 4ay$, swap $x$ and $y$ in all formulas—slope form of tangent becomes $y = mx - am^2$."
  ],
  "practice": [
    {
      "id": "p1",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Focus & Directrix",
      "stem": "The focus of the parabola $y^2 = 12x$ is:",
      "options": [
        "$(3, 0)$",
        "$(0, 3)$",
        "$(-3, 0)$",
        "$(6, 0)$"
      ],
      "answer": "A",
      "solution": "$4a = 12 \\implies a = 3$, focus is $(3, 0)$."
    },
    {
      "id": "p2",
      "difficulty": "Easy",
      "format": "Numerical",
      "subtopic": "Focal Distance",
      "stem": "Find the focal distance of the point $(4, 8)$ on $y^2 = 16x$.",
      "answer": "8",
      "solution": "$a = 4$, focal distance $= x_1 + a = 4 + 4 = 8$."
    },
    {
      "id": "p3",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Tangency",
      "stem": "The line $y = 2x + c$ touches $y^2 = 8x$ if $c$ equals:",
      "options": [
        "$1$",
        "$2$",
        "$4$",
        "$1/2$"
      ],
      "answer": "A",
      "solution": "$a = 2, m = 2 \\implies c = a/m = 1$."
    },
    {
      "id": "p4",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Focal Chord",
      "stem": "If one end of a focal chord of $y^2 = 4x$ is $(4, 4)$, find the x-coordinate of the other end (as a decimal).",
      "answer": "0.25",
      "solution": "$t_1 = 2 \\implies t_2 = -1/2 \\implies x_2 = a t_2^2 = 1/4 = 0.25$."
    },
    {
      "id": "p5",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Normal",
      "stem": "The normal to $y^2 = 4x$ at $(1, 2)$ meets the parabola again at:",
      "options": [
        "$(9, -6)$",
        "$(4, -4)$",
        "$(9, 6)$",
        "$(16, -8)$"
      ],
      "answer": "A",
      "solution": "$t_1 = 1 \\implies t_2 = -t_1 - 2/t_1 = -3 \\implies (9, -6)$."
    },
    {
      "id": "p6",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Latus Rectum",
      "stem": "Find the length of the latus rectum of $(y - 2)^2 = 10(x + 3)$.",
      "answer": "10",
      "solution": "Length of latus rectum is $|4a| = 10$."
    },
    {
      "id": "p7",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Focal Chord Properties",
      "stem": "For any focal chord $PQ$ of $y^2 = 4ax$, which statements are always true?",
      "options": [
        "$t_1 t_2 = -1$",
        "Tangents at $P, Q$ are perpendicular",
        "Circle on $PQ$ as diameter touches the directrix",
        "Harmonic mean of $SP$ and $SQ$ is $2a$"
      ],
      "answer": "A,B,C,D",
      "solution": "All four are classic JEE Advanced properties of a focal chord."
    },
    {
      "id": "p8",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Common Tangent",
      "stem": "Find $|m|$ where $m$ is the slope of the common tangent to $y^2 = 4x$ and $x^2 = 4y$.",
      "answer": "1",
      "solution": "Common tangent is $x + y + 1 = 0$, which has slope $m = -1$, so $|m| = 1$."
    },
    {
      "id": "p9",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Co-normal Points",
      "stem": "The sum of the ordinates of the feet of the three normals drawn from any point to $y^2 = 4ax$ is always:",
      "options": [
        "$0$",
        "$2a$",
        "$4a$",
        "$6a$"
      ],
      "answer": "A",
      "solution": "From $am^3 + (2a-h)m - k = 0$, $m_1 + m_2 + m_3 = 0 \\implies y_1 + y_2 + y_3 = 0$."
    },
    {
      "id": "p10",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Shortest Distance",
      "stem": "If $d$ is the shortest distance between the line $y = x + 2$ and the parabola $y^2 = 4x$, find the value of $2d^2$.",
      "answer": "1",
      "solution": "Parallel tangent is $y = x + 1$. $d = \\frac{|2-1|}{\\sqrt{2}} = \\frac{1}{\\sqrt{2}} \\implies 2d^2 = 1$."
    },
    {
      "id": "p11",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Optical Property",
      "stem": "A ray parallel to the x-axis strikes $y^2 = 8x$ at $(2, 4)$. The reflected ray passes through:",
      "options": [
        "$(2, 0)$",
        "$(0, 2)$",
        "$(4, 0)$",
        "$(1, 0)$"
      ],
      "answer": "A",
      "solution": "Every ray parallel to the axis reflects through the focus $(a, 0) = (2, 0)$."
    },
    {
      "id": "p12",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Triangle Area",
      "stem": "The area of the triangle formed by tangents at $t_1=1, t_2=2, t_3=3$ on $y^2 = 4x$ is:",
      "answer": "1",
      "solution": "Area $= a^2 |(t_1-t_2)(t_2-t_3)(t_3-t_1)| / 2 = 1 \\cdot |(-1)(-1)(2)| / 2 = 1$."
    },
    {
      "id": "p13",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Focal Chord & Circle Tangency",
      "stem": "A focal chord of $y^2 = 16x$ with positive slope $m$ is tangent to the circle $(x - 6)^2 + y^2 = 2$. Find $m$.",
      "answer": "1",
      "solution": "Focus is $(4, 0)$, so the focal chord is $y = m(x - 4)$. Distance from $(6, 0)$ equals $\\sqrt{2}$: $\\frac{|2m|}{\\sqrt{1 + m^2}} = \\sqrt{2} \\implies 4m^2 = 2 + 2m^2 \\implies m = 1$."
    },
    {
      "id": "p14",
      "difficulty": "Advanced",
      "format": "MCQ",
      "subtopic": "Tangent & Normal Theorems",
      "stem": "For the parabola $y^2 = 4ax$, which of the following statements are always true?",
      "options": [
        "The orthocentre of any triangle formed by three tangents lies on the directrix $x = -a$",
        "The circle passing through the feet of three co-normal points always passes through the vertex $(0, 0)$",
        "The circumcircle of the triangle formed by three tangents passes through the focus $(a, 0)$",
        "The centroid of the triangle formed by three co-normal points lies on the directrix"
      ],
      "answer": "A,B,C",
      "solution": "A, B, and C are landmark JEE Advanced parabola theorems. For D, since $y_1 + y_2 + y_3 = 0$, the centroid lies on the axis ($y = 0$), not the directrix."
    },
    {
      "id": "p15",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Chords Subtending 90° at Vertex",
      "stem": "Every chord of $y^2 = 8x$ that subtends a right angle at the vertex $(0, 0)$ passes through a fixed point $(k, 0)$. Find $k$.",
      "answer": "8",
      "solution": "For $y^2 = 4ax$, $t_1 t_2 = -4$ gives the fixed point $(4a, 0)$. Here $4a = 8$, so $k = 8$."
    },
    {
      "id": "p16",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Locus of Tangents",
      "stem": "The locus of the point of intersection of tangents to $y^2 = 4ax$ that are inclined at $45^\\circ$ to each other is:",
      "options": [
        "$y^2 - 4ax = (x + a)^2$",
        "$y^2 - 4ax = (x - a)^2$",
        "$y^2 + 4ax = (x + a)^2$",
        "$x^2 - 4ay = (y + a)^2$"
      ],
      "answer": "A",
      "solution": "Using $m_1 + m_2 = y/x$ and $m_1 m_2 = a/x$, $\\tan 45^\\circ = \\frac{|m_1 - m_2|}{|1 + m_1 m_2|} \\implies \\frac{\\sqrt{y^2 - 4ax}}{|x + a|} = 1 \\implies y^2 - 4ax = (x + a)^2$."
    },
    {
      "id": "p17",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Co-normal Points Condition",
      "stem": "Find the least integer $h$ such that three distinct real normals can be drawn from the point $(h, 0)$ to the parabola $y^2 = 12x$.",
      "answer": "7",
      "solution": "For $y^2 = 4ax$, three distinct real normals from $(h, 0)$ exist iff $h > 2a$. Here $a = 3 \\implies h > 6$, so the least integer is $7$."
    },
    {
      "id": "p18",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Subnormal & Subtangent",
      "stem": "For the parabola $y^2 = 4ax$, the length of the subnormal at any point on the curve is:",
      "options": [
        "Constant and equal to $2a$",
        "Equal to $4a$",
        "Proportional to $y$",
        "Proportional to $x$"
      ],
      "answer": "A",
      "solution": "Subnormal $= \\left|y \\frac{dy}{dx}\\right| = \\left|y \\cdot \\frac{2a}{y}\\right| = 2a$, which is constant for all points."
    },
    {
      "id": "p19",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Common Tangent Segment",
      "stem": "A common tangent to the parabola $y^2 = 8x$ and the circle $x^2 + y^2 = 2$ touches them at $P$ and $Q$ respectively. Find $(PQ)^2$.",
      "answer": "18",
      "solution": "Tangent to $y^2 = 8x$ ($a = 2$) is $y = mx + \\frac{2}{m}$. Tangency to $x^2 + y^2 = 2$ gives $\\frac{4}{m^2} = 2(1 + m^2) \\implies m^4 + m^2 - 2 = 0 \\implies m = \\pm 1$. Taking $m = 1$ ($y = x + 2$), contact points are $P(2, 4)$ on the parabola and $Q(-1, 1)$ on the circle. Thus $(PQ)^2 = (2 - (-1))^2 + (4 - 1)^2 = 18$."
    },
    {
      "id": "p20",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Inscribed vs Tangent Triangle",
      "stem": "Three tangents are drawn to $y^2 = 4x$ at points $P, Q, R$, forming a triangle of area $16$ sq. units. Find the area of $\\triangle PQR$.",
      "answer": "32",
      "solution": "For any three points on $y^2 = 4ax$, the area of the inscribed triangle $\\triangle PQR$ is always twice the area of the triangle formed by the tangents at $P, Q, R$: $\\text{Area}(\\triangle PQR) = 2 \\times 16 = 32$."
    },
    {
      "id": "p21",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Normal Chord",
      "stem": "A normal chord of $y^2 = 4ax$ subtends a right angle at the vertex $(0, 0)$. If $m$ is the slope of this normal chord, find $m^2$.",
      "answer": "2",
      "solution": "A normal at $t_1$ meets the parabola again at $t_2 = -t_1 - \\frac{2}{t_1}$. Since the chord subtends $90^\\circ$ at the vertex, $t_1 t_2 = -4 \\implies -t_1^2 - 2 = -4 \\implies t_1^2 = 2$. Because the slope of the normal at $t_1$ is $m = -t_1$, we get $m^2 = t_1^2 = 2$."
    },
    {
      "id": "p22",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Locus of Midpoints",
      "stem": "The locus of the midpoints of all focal chords of the parabola $y^2 = 4ax$ is:",
      "options": [
        "$y^2 = 2a(x - a)$",
        "$y^2 = 4a(x - a)$",
        "$y^2 = 2a(x + a)$",
        "$y^2 = a(x - 2a)$"
      ],
      "answer": "A",
      "solution": "Chord with midpoint $(h, k)$ is $T = S_1 \\implies ky - 2a(x + h) = k^2 - 4ah$. Since it passes through the focus $(a, 0)$, $-2a(a + h) = k^2 - 4ah \\implies k^2 = 2a(h - a)$."
    },
    {
      "id": "p23",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Shortest Distance to Circle",
      "stem": "Find the shortest distance between the parabola $y^2 = 4x$ and the circle $(x - 5)^2 + y^2 = 4$.",
      "answer": "2",
      "solution": "The circle has centre $C(5, 0)$ and radius $r = 2$. For $P(t^2, 2t)$ on the parabola, $CP^2 = (t^2 - 5)^2 + 4t^2 = t^4 - 6t^2 + 25 = (t^2 - 3)^2 + 16 \\ge 16$, so $CP_{\\min} = 4$. Hence the shortest distance between the curves is $4 - 2 = 2$."
    },
    {
      "id": "p24",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Tangents from Directrix",
      "stem": "From the point $P(-2, 3)$ on the directrix of $y^2 = 8x$, tangents $PA$ and $PB$ are drawn to the parabola. Which of the following statements are true?",
      "options": [
        "$\\angle APB = 90^\\circ$",
        "Chord $AB$ passes through $(2, 0)$",
        "The length of chord $AB$ is $12.5$",
        "The slope of chord $AB$ is $3/4$"
      ],
      "answer": "A,B,C",
      "solution": "Since $P(-2, 3)$ lies on the directrix $x = -2$, tangents from $P$ are perpendicular (A) and chord of contact $AB$ is a focal chord through $S(2, 0)$ (B). Its equation $T = 0$ is $3y = 4(x - 2)$, which has slope $4/3$ (D is false). Thus $\\sin\\theta = 4/5$ and $AB = \\frac{4a}{\\sin^2\\theta} = \\frac{8}{16/25} = 12.5$ (C)."
    },
    {
      "id": "p25",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Minimum Normal Chord Length",
      "stem": "Find the square of the minimum possible length of a normal chord of the parabola $y^2 = 4x$.",
      "answer": "108",
      "solution": "For $a = 1$, a normal at $t$ meets the parabola again at $t_2 = -t - \\frac{2}{t}$. The length squared is $L^2 = \\frac{16(t^2 + 1)^3}{t^4}$. Differentiating $\\frac{(t^2+1)^3}{t^4}$ gives the minimum at $t^2 = 2$, yielding $L_{\\min}^2 = \\frac{16(3)^3}{4} = 108$ (i.e., $L_{\\min} = 6\\sqrt{3}$)."
    }
  ],
  "pyqs": [
    {
      "id": "pp1",
      "exam": "JEE Main",
      "year": "2023",
      "difficulty": "Easy",
      "format": "SCQ",
      "stem": "If the focus of the parabola $y^2 = 4ax$ is $(2, 0)$, the length of the chord $y = x - 2$ is:",
      "options": [
        "$8$",
        "$16$",
        "$12$",
        "$4\\sqrt{2}$"
      ],
      "answer": "B",
      "solution": "Chord passes through focus $(2,0)$ with $\\theta = 45^\\circ$: $L = 4a\\csc^2\\theta = 8(2) = 16$."
    },
    {
      "id": "pp2",
      "exam": "JEE Main",
      "year": "2020",
      "difficulty": "Medium",
      "format": "Numerical",
      "stem": "If the common tangent to $y^2 = 4x$ and $x^2 = 4y$ also touches $x^2 + y^2 = c^2$, find $2c^2$.",
      "answer": "1",
      "solution": "Common tangent is $x + y + 1 = 0$. Distance from origin $= 1/\\sqrt{2} = c \\implies 2c^2 = 1$."
    },
    {
      "id": "pp3",
      "exam": "IIT-JEE",
      "year": "2010",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "Let $A$ and $B$ be two distinct points on $y^2 = 4x$. If the axis of the parabola touches a circle of radius $r$ having $AB$ as diameter, the slope of $AB$ is:",
      "options": [
        "$-1/r$",
        "$1/r$",
        "$2/r$",
        "$-2/r$"
      ],
      "answer": "C",
      "solution": "Centre ordinate is $(y_1+y_2)/2 = \\pm r$. Slope $= \\frac{4}{y_1+y_2} = \\pm \\frac{2}{r}$."
    },
    {
      "id": "pp4",
      "exam": "JEE Advanced",
      "year": "2015",
      "difficulty": "Hard",
      "format": "Numerical",
      "stem": "If the normals of the parabola $y^2 = 4x$ drawn at the end points of its latus rectum are tangents to $(x - 3)^2 + (y + 2)^2 = r^2$, find $r^2$.",
      "answer": "2",
      "solution": "Normal at $(1,2)$ is $x + y = 3$. Distance from $(3, -2)$ is $|3 - 2 - 3|/\\sqrt{2} = \\sqrt{2} \\implies r^2 = 2$."
    },
    {
      "id": "pp5",
      "exam": "AIEEE",
      "year": "2012",
      "difficulty": "Medium",
      "format": "SCQ",
      "stem": "The shortest distance between the line $y - x = 1$ and the curve $x = y^2$ is:",
      "options": [
        "$\\frac{3\\sqrt{2}}{8}$",
        "$\\frac{2\\sqrt{3}}{8}$",
        "$\\frac{3\\sqrt{2}}{5}$",
        "$\\frac{\\sqrt{3}}{4}$"
      ],
      "answer": "A",
      "solution": "Tangent of slope 1 to $y^2 = x$ ($a = 1/4$) is $y = x + 1/4$. Distance $= \\frac{|1 - 1/4|}{\\sqrt{2}} = \\frac{3\\sqrt{2}}{8}$."
    },
    {
      "id": "pp6",
      "exam": "JEE Advanced",
      "year": "2019",
      "difficulty": "Advanced",
      "format": "Numerical",
      "stem": "Let $P$ be a point on $y^2 = 4x$ and $Q$ be a point on $x^2 + y^2 - 12x + 31 = 0$. Find the minimum value of $(PQ)^2$.",
      "answer": "5",
      "solution": "Centre is $(6,0)$, $r = \\sqrt{5}$. Nearest point on $y^2=4x$ is $(4, \\pm 4)$ at distance $2\\sqrt{5}$. Thus $PQ_{\\min} = \\sqrt{5} \\implies (PQ_{\\min})^2 = 5$."
    }
  ]
};
