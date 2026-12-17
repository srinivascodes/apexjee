window.TOPIC_DATA = {
  "id": "circles",
  "slug": "circles",
  "unit": "Coordinate Geometry",
  "title": "Circles",
  "subtitle": "Standard & parametric forms, tangents, normals, radical axis & family of circles.",
  "theory": [
    {
      "title": "Equations & Power of a Point",
      "points": [
        "General form: $x^2 + y^2 + 2gx + 2fy + c = 0$, centre $(-g, -f)$, radius $r = \\sqrt{g^2 + f^2 - c}$.",
        "Length of tangent from $(x_1, y_1)$: $L = \\sqrt{S_1}$.",
        "Director circle of $x^2 + y^2 = r^2$ is $x^2 + y^2 = 2r^2$."
      ]
    },
    {
      "title": "Tangents & Orthogonality",
      "points": [
        "Line $y = mx + c$ is tangent to $x^2 + y^2 = r^2 \\iff c = \\pm r\\sqrt{1 + m^2}$.",
        "Two circles cut orthogonally $\\iff 2g_1g_2 + 2f_1f_2 = c_1 + c_2$."
      ]
    },
    {
      "title": "Family of Circles & Radical Axis",
      "points": [
        "Radical axis of $S_1 = 0$ and $S_2 = 0$ is $S_1 - S_2 = 0$ (make $x^2, y^2$ coeffs equal to 1 first).",
        "Circle through intersection of circle $S=0$ and line $L=0$: $S + \\lambda L = 0$."
      ]
    }
  ],
  "traps": [
    "Always divide by the coefficient of $x^2$ before computing $S_1 - S_2 = 0$ for the radical axis.",
    "Check $g^2 + f^2 - c > 0$ to ensure a real circle."
  ],
  "practice": [
    {
      "id": "c1",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Centre & Radius",
      "stem": "The radius of the circle $2x^2 + 2y^2 - 4x + 8y - 14 = 0$ is:",
      "options": [
        "$2\\sqrt{3}$",
        "$2\\sqrt{2}$",
        "$4$",
        "$\\sqrt{14}$"
      ],
      "answer": "A",
      "solution": "Divide by 2: $x^2+y^2-2x+4y-7=0$. $r = \\sqrt{1 + 4 + 7} = \\sqrt{12} = 2\\sqrt{3}$."
    },
    {
      "id": "c2",
      "difficulty": "Easy",
      "format": "Numerical",
      "subtopic": "Length of Tangent",
      "stem": "Find the length of the tangent from $(5, 1)$ to the circle $x^2 + y^2 + 6x - 4y - 3 = 0$.",
      "answer": "7",
      "solution": "$L = \\sqrt{25 + 1 + 30 - 4 - 3} = \\sqrt{49} = 7$."
    },
    {
      "id": "c3",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Tangency",
      "stem": "If $y = 2x + c$ is tangent to $x^2 + y^2 = 5$, then $|c|$ equals:",
      "options": [
        "$5$",
        "$\\sqrt{5}$",
        "$10$",
        "$2\\sqrt{5}$"
      ],
      "answer": "A",
      "solution": "$|c| = r\\sqrt{1+m^2} = \\sqrt{5}\\sqrt{1+4} = 5$."
    },
    {
      "id": "c4",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Orthogonality",
      "stem": "The circles $x^2 + y^2 + 2x + 4y + k = 0$ and $x^2 + y^2 - 4x + 2y + 2 = 0$ cut orthogonally if $k$ equals:",
      "options": [
        "$-2$",
        "$0$",
        "$2$",
        "$4$"
      ],
      "answer": "A",
      "solution": "$2(1)(-2) + 2(2)(1) = k + 2 \\implies 0 = k + 2 \\implies k = -2$."
    },
    {
      "id": "c5",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Common Tangents",
      "stem": "Find the number of common tangents to $x^2 + y^2 = 4$ and $(x - 5)^2 + y^2 = 9$.",
      "answer": "3",
      "solution": "$C_1C_2 = 5$ and $r_1 + r_2 = 2 + 3 = 5$. Circles touch externally $\\implies 3$ common tangents."
    },
    {
      "id": "c6",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Director Circle",
      "stem": "The locus of the point of intersection of perpendicular tangents to $(x - 1)^2 + (y + 2)^2 = 9$ is:",
      "options": [
        "$(x-1)^2 + (y+2)^2 = 18$",
        "$(x-1)^2 + (y+2)^2 = 12$",
        "$(x-1)^2 + (y+2)^2 = 36$",
        "$x^2 + y^2 = 18$"
      ],
      "answer": "A",
      "solution": "Director circle has same centre and radius $r\\sqrt{2}$, so $R^2 = 2(9) = 18$."
    },
    {
      "id": "c7",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Chord of Contact",
      "stem": "From $(4, 0)$, tangents are drawn to $x^2 + y^2 = 4$. Which are true?",
      "options": [
        "Chord of contact is $x = 1$",
        "Angle between tangents is $60^\\circ$",
        "Length of each tangent is $2\\sqrt{3}$",
        "Area of $\\triangle PAB$ is $3\\sqrt{3}$"
      ],
      "answer": "A,B,C,D",
      "solution": "$T=0 \\implies 4x=4 \\implies x=1$. $\\sin(\\theta/2) = 2/4 = 1/2 \\implies \\theta=60^\\circ$. $L=\\sqrt{12}=2\\sqrt{3}$. Area $= \\frac{1}{2}(2\\sqrt{3})^2\\sin 60^\\circ = 3\\sqrt{3}$."
    },
    {
      "id": "c8",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Shortest Distance",
      "stem": "Find the shortest distance from $(6, 8)$ to the circle $x^2 + y^2 = 9$.",
      "answer": "7",
      "solution": "Distance from centre $(0,0)$ is $10$; shortest distance $= 10 - 3 = 7$."
    },
    {
      "id": "c9",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Radical Axis",
      "stem": "The radical axis of $x^2 + y^2 - 4x = 0$ and $x^2 + y^2 - 6y + 2 = 0$ is:",
      "options": [
        "$2x - 3y + 1 = 0$",
        "$2x + 3y - 1 = 0$",
        "$4x - 6y - 2 = 0$",
        "$2x - 3y - 1 = 0$"
      ],
      "answer": "A",
      "solution": "$S_1 - S_2 = -4x + 6y - 2 = 0 \\implies 2x - 3y + 1 = 0$."
    },
    {
      "id": "c10",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Family of Circles",
      "stem": "A circle passes through $(1, 1)$ and touches $x + y = 0$ at $(0, 0)$. Find the square of its radius.",
      "answer": "0.5",
      "solution": "Family: $x^2+y^2+\\lambda(x+y)=0$. Passes through $(1,1) \\implies \\lambda = -1 \\implies r^2 = \\frac{1}{4}+\\frac{1}{4} = 0.5$."
    },
    {
      "id": "c11",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Locus of Midpoint",
      "stem": "The locus of the midpoint of chords of $x^2 + y^2 = 16$ that subtend a right angle at the origin is:",
      "options": [
        "$x^2 + y^2 = 8$",
        "$x^2 + y^2 = 4$",
        "$x^2 + y^2 = 12$",
        "$x^2 + y^2 = 2$"
      ],
      "answer": "A",
      "solution": "Distance of midpoint from origin is $r\\cos 45^\\circ = 4/\\sqrt{2} = 2\\sqrt{2} \\implies x^2 + y^2 = 8$."
    },
    {
      "id": "c12",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Touch Both Axes",
      "stem": "Find the radius of the smaller circle touching both coordinate axes and passing through $(2, 1)$.",
      "answer": "1",
      "solution": "$(2-r)^2 + (1-r)^2 = r^2 \\implies r^2 - 6r + 5 = 0 \\implies r = 1, 5$. Smaller radius is $1$."
    },
    {
      "id": "c13",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Radical Centre & Orthogonality",
      "stem": "Find the radius of the circle that cuts each of the three circles $x^2 + y^2 = 1$, $x^2 + y^2 - 2x - 3 = 0$, and $x^2 + y^2 - 2y - 5 = 0$ orthogonally.",
      "answer": "2",
      "solution": "The centre is the radical centre: $S_1 - S_2 = 0 \\implies 2x + 2 = 0 \\implies x = -1$; $S_1 - S_3 = 0 \\implies 2y + 4 = 0 \\implies y = -2$. Radius is the tangent length from $(-1, -2)$ to $S_1$: $r = \\sqrt{(-1)^2 + (-2)^2 - 1} = 2$."
    },
    {
      "id": "c14",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Angle of Intersection",
      "stem": "Find the angle of intersection (in degrees) between the circles $x^2 + y^2 = 4$ and $(x - 2)^2 + (y - 2)^2 = 4$.",
      "answer": "90",
      "solution": "Centres are $(0,0)$ and $(2,2)$, so $d = 2\\sqrt{2}$. Since $r_1^2 + r_2^2 = 4 + 4 = 8 = d^2$, the circles intersect orthogonally at $90^\\circ$."
    },
    {
      "id": "c15",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Intersecting Circles",
      "stem": "Find the number of integral values of $r > 0$ for which the circles $x^2 + y^2 = r^2$ and $(x - 1)^2 + (y - 3)^2 = 16$ intersect at two distinct points.",
      "answer": "7",
      "solution": "Distance between centres is $d = \\sqrt{1 + 9} = \\sqrt{10} \\approx 3.16$. For two distinct intersection points, $|r - 4| < \\sqrt{10} < r + 4 \\implies 4 - \\sqrt{10} < r < 4 + \\sqrt{10}$, i.e., $0.84 < r < 7.16$. Integers: $1, 2, 3, 4, 5, 6, 7$ (7 values)."
    },
    {
      "id": "c16",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Pair of Tangents Locus",
      "stem": "The locus of a point $P$ from which the two tangents drawn to $x^2 + y^2 = a^2$ are inclined at $60^\\circ$ to each other is:",
      "options": [
        "$x^2 + y^2 = 4a^2$",
        "$x^2 + y^2 = 2a^2$",
        "$3(x^2 + y^2) = 4a^2$",
        "$x^2 + y^2 = 3a^2$"
      ],
      "answer": "A",
      "solution": "Since $\\sin(30^\\circ) = \\frac{a}{OP} \\implies OP = 2a$, the locus is $x^2 + y^2 = 4a^2$.",
      "traps": {
        "C": "Used $\\sin 60^\\circ$ instead of half-angle $\\sin 30^\\circ$."
      }
    },
    {
      "id": "c17",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Minimum Radius Circle",
      "stem": "Find the square of the radius of the smallest circle passing through the points $(1, 0)$ and $(0, 1)$.",
      "answer": "0.5",
      "solution": "The smallest circle through two points has the segment joining them as its diameter. Diameter $= \\sqrt{2} \\implies r = \\frac{1}{\\sqrt{2}} \\implies r^2 = 0.5$."
    },
    {
      "id": "c18",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Extremal Distance",
      "stem": "Find the maximum distance from the point $(10, 7)$ to any point on the circle $x^2 + y^2 - 4x - 2y - 20 = 0$.",
      "answer": "15",
      "solution": "Centre is $(2, 1)$ and radius $r = \\sqrt{4 + 1 + 20} = 5$. Distance from $(10, 7)$ to $(2, 1)$ is $\\sqrt{8^2 + 6^2} = 10$. Maximum distance $= d + r = 10 + 5 = 15$."
    },
    {
      "id": "c19",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Coaxial System & Limiting Points",
      "stem": "Find the distance between the two limiting points of the coaxial system of circles $x^2 + y^2 + 2\\lambda x + 16 = 0$ ($\\lambda \\in \\mathbb{R}$).",
      "answer": "8",
      "solution": "Limiting points are point-circles ($r = 0$) of the coaxial system: $\\lambda^2 - 16 = 0 \\implies \\lambda = \\pm 4$. The centres are $(-4, 0)$ and $(4, 0)$, so the distance between them is $8$."
    },
    {
      "id": "c20",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Common Chord",
      "stem": "Find the square of the length of the common chord of the circles $x^2 + y^2 - 4x - 4y = 0$ and $x^2 + y^2 = 16$.",
      "answer": "32",
      "solution": "Subtracting gives the common chord $4x + 4y = 16 \\implies x + y = 4$. Perpendicular distance from $(0, 0)$ to $x + y - 4 = 0$ is $p = \\frac{4}{\\sqrt{2}} = 2\\sqrt{2}$. With $r = 4$, $L = 2\\sqrt{r^2 - p^2} = 2\\sqrt{16 - 8} = 4\\sqrt{2} \\implies L^2 = 32$."
    },
    {
      "id": "c21",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Circumcircle of Tangent Triangle",
      "stem": "Tangents $PA$ and $PB$ are drawn from $P(5, 12)$ to the circle $x^2 + y^2 = 25$. If $R$ is the circumradius of $\\triangle PAB$, find $4R^2$.",
      "answer": "169",
      "solution": "Since $\\angle OAP = \\angle OBP = 90^\\circ$, the points $O, A, P, B$ are concyclic with $OP$ as diameter. Thus $2R = OP = \\sqrt{5^2 + 12^2} = 13 \\implies 4R^2 = 169$."
    },
    {
      "id": "c22",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Chord of Contact Locus",
      "stem": "If the chord of contact of tangents drawn from a variable point $P$ to $x^2 + y^2 = 4$ always touches the circle $x^2 + y^2 = 1$, then the locus of $P$ is:",
      "options": [
        "$x^2 + y^2 = 16$",
        "$x^2 + y^2 = 8$",
        "$x^2 + y^2 = 4$",
        "$x^2 + y^2 = 2$"
      ],
      "answer": "A",
      "solution": "For $P(h, k)$, the chord of contact is $hx + ky = 4$. Tangency to $x^2 + y^2 = 1$ requires $\\frac{4}{\\sqrt{h^2 + k^2}} = 1 \\implies h^2 + k^2 = 16$."
    },
    {
      "id": "c23",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Mutually Tangent Circles",
      "stem": "Two circles of radii $4$ and $9$ touch each other externally and both touch a common straight line $L$. A third smaller circle of radius $r$ touches both circles externally and also touches $L$. Find $25r$.",
      "answer": "36",
      "solution": "The direct common tangent segments satisfy $2\\sqrt{r_1 r_2} = 2\\sqrt{r_1 r} + 2\\sqrt{r_2 r}$, giving $\\frac{1}{\\sqrt{r}} = \\frac{1}{\\sqrt{r_1}} + \\frac{1}{\\sqrt{r_2}} = \\frac{1}{2} + \\frac{1}{3} = \\frac{5}{6}$. Thus $r = \\frac{36}{25} \\implies 25r = 36$."
    },
    {
      "id": "c24",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Family of Circles",
      "stem": "A circle $S$ of radius $3\\sqrt{2}$ touches the line $x - y = 0$ at the point $(2, 2)$. Which of the following can be the centre of $S$?",
      "options": [
        "$(5, -1)$",
        "$(-1, 5)$",
        "$(5, 5)$",
        "$(-1, -1)$"
      ],
      "answer": "A,B",
      "solution": "The unit normal to $x - y = 0$ is $\\pm\\left(\\frac{1}{\\sqrt{2}}, -\\frac{1}{\\sqrt{2}}\\right)$. Moving a distance $3\\sqrt{2}$ from $(2, 2)$ along the normal yields $(2 + 3, 2 - 3) = (5, -1)$ and $(2 - 3, 2 + 3) = (-1, 5)$."
    },
    {
      "id": "c25",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Parametric Optimization",
      "stem": "If real numbers $x, y$ satisfy $x^2 + y^2 - 6x - 8y + 21 = 0$, find the maximum possible value of $3x + 4y$.",
      "answer": "35",
      "solution": "Completing the square gives $(x - 3)^2 + (y - 4)^2 = 4$, so $x = 3 + 2\\cos\\theta$ and $y = 4 + 2\\sin\\theta$. Then $3x + 4y = 25 + 2(3\\cos\\theta + 4\\sin\\theta) \\le 25 + 2\\sqrt{3^2 + 4^2} = 35$."
    }
  ],
  "pyqs": [
    {
      "id": "cp1",
      "exam": "JEE Main",
      "year": "2023",
      "difficulty": "Easy",
      "format": "SCQ",
      "stem": "If the circle $x^2 + y^2 - 2gx + 6y - 19c = 0$ ($g, c \\in \\mathbb{R}$) passes through $(6, 1)$ and its centre lies on $x - 2cy = 8$, then $g + c$ is:",
      "options": [
        "$1$",
        "$2$",
        "$3$",
        "$5$"
      ],
      "answer": "C",
      "solution": "Centre $(g, -3)$ on line $\\implies g + 6c = 8$; passing through $(6,1) \\implies 12g + 19c = 43$. Solving gives $g = 2, c = 1 \\implies g + c = 3$."
    },
    {
      "id": "cp2",
      "exam": "JEE Main",
      "year": "2021",
      "difficulty": "Medium",
      "format": "Numerical",
      "stem": "Let $C$ be the circle of minimum area enclosing the ellipse $E: \\frac{x^2}{9} + \\frac{y^2}{4} = 1$. Find the radius of $C$.",
      "answer": "3",
      "solution": "Minimum enclosing circle is the auxiliary circle of radius $a = 3$."
    },
    {
      "id": "cp3",
      "exam": "IIT-JEE",
      "year": "2012",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "The locus of the mid-point of the chord of contact of tangents drawn from points lying on $4x - 5y = 20$ to the circle $x^2 + y^2 = 9$ is:",
      "options": [
        "$20(x^2+y^2) - 36x + 45y = 0$",
        "$20(x^2+y^2) + 36x - 45y = 0$",
        "$36(x^2+y^2) - 20x + 45y = 0$",
        "$36(x^2+y^2) + 20x - 45y = 0$"
      ],
      "answer": "A",
      "solution": "Comparing $T=S_1$ with $T=0$ gives $x_1 = \\frac{9h}{h^2+k^2}, y_1 = \\frac{9k}{h^2+k^2}$. Plugging into $4x_1 - 5y_1 = 20$ yields A."
    },
    {
      "id": "cp4",
      "exam": "JEE Advanced",
      "year": "2018",
      "difficulty": "Hard",
      "format": "Numerical",
      "stem": "Let $T$ be the line passing through $(-2, 7)$ and $(2, -5)$. If $S_1$ and $S_2$ are circles touching $T$ at $(-2, 7)$ and $(2, -5)$ respectively and touching each other externally at $M$, find the square of the radius of the locus of $M$.",
      "answer": "40",
      "solution": "The common tangent at $M$ bisects the segment joining $(-2,7)$ and $(2,-5)$, so $M$ lies on the circle with this segment as diameter: $r^2 = \\frac{4^2 + 12^2}{4} = 40$."
    },
    {
      "id": "cp5",
      "exam": "AIEEE",
      "year": "2010",
      "difficulty": "Medium",
      "format": "SCQ",
      "stem": "The circle $x^2 + y^2 = 4x + 8y + 5$ intersects the line $3x - 4y = m$ at two distinct points if:",
      "options": [
        "$-35 < m < 15$",
        "$15 < m < 65$",
        "$35 < m < 85$",
        "$-85 < m < -35$"
      ],
      "answer": "A",
      "solution": "Centre $(2,4)$, $r = 5$. $|6 - 16 - m|/5 < 5 \\implies |m + 10| < 25 \\implies -35 < m < 15$."
    },
    {
      "id": "cp6",
      "exam": "IOQM",
      "year": "2021",
      "difficulty": "Advanced",
      "format": "Numerical",
      "stem": "Two circles of radii $3$ and $9$ have centres $10$ units apart. Find the length of their direct common tangent.",
      "answer": "8",
      "solution": "$L_{DCT} = \\sqrt{d^2 - (r_1 - r_2)^2} = \\sqrt{10^2 - 6^2} = 8$."
    }
  ]
};
