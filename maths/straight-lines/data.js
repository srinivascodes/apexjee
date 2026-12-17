window.TOPIC_DATA = {
  "id": "straight-lines",
  "slug": "straight-lines",
  "unit": "Coordinate Geometry",
  "title": "Straight Lines",
  "subtitle": "Forms of lines, triangle centres, family of lines, angle bisectors & locus problems.",
  "theory": [
    {
      "title": "Forms & Distance Formulas",
      "points": [
        "Slope-intercept: $y = mx + c$; Intercept form: $\\frac{x}{a} + \\frac{y}{b} = 1$; Normal form: $x\\cos\\alpha + y\\sin\\alpha = p$.",
        "Perpendicular distance from $(x_1, y_1)$ to $ax + by + c = 0$: $d = \\frac{|ax_1 + by_1 + c|}{\\sqrt{a^2 + b^2}}$.",
        "Distance between parallel lines $ax + by + c_1 = 0$ and $ax + by + c_2 = 0$: $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$."
      ]
    },
    {
      "title": "Family of Lines & Angle Bisectors",
      "points": [
        "Any line through intersection of $L_1 = 0$ and $L_2 = 0$ is $L_1 + \\lambda L_2 = 0$.",
        "Angle bisectors: $\\frac{a_1x+b_1y+c_1}{\\sqrt{a_1^2+b_1^2}} = \\pm \\frac{a_2x+b_2y+c_2}{\\sqrt{a_2^2+b_2^2}}$.",
        "With $c_1, c_2 > 0$, if $a_1a_2 + b_1b_2 > 0$, the $+$ sign gives the obtuse angle bisector."
      ]
    },
    {
      "title": "Centres of a Triangle",
      "points": [
        "Euler Line: Orthocentre ($H$), Centroid ($G$), and Circumcentre ($O$) are collinear with $HG : GO = 2 : 1$.",
        "For a right-angled triangle, $H$ is the right-angled vertex and $O$ is the midpoint of the hypotenuse."
      ]
    }
  ],
  "traps": [
    "Always normalize parallel line equations so $a$ and $b$ match before applying $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$.",
    "In angle bisector sign rules, ensure $c_1 > 0$ and $c_2 > 0$ first."
  ],
  "practice": [
    {
      "id": "sl1",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Distance Formula",
      "stem": "The distance between the parallel lines $3x - 4y + 7 = 0$ and $6x - 8y + 4 = 0$ is:",
      "options": [
        "$1$",
        "$2$",
        "$3/5$",
        "$11/5$"
      ],
      "answer": "A",
      "solution": "Divide second by 2: $3x - 4y + 2 = 0$. Distance $= \\frac{|7-2|}{\\sqrt{3^2+4^2}} = \\frac{5}{5} = 1$.",
      "traps": {
        "C": "Did not normalize the coefficients of $x$ and $y$ before subtracting $c_1 - c_2$."
      }
    },
    {
      "id": "sl2",
      "difficulty": "Easy",
      "format": "SCQ",
      "subtopic": "Angle Between Lines",
      "stem": "The acute angle between the lines $y = \\sqrt{3}x + 5$ and $y = \\frac{1}{\\sqrt{3}}x - 2$ is:",
      "options": [
        "$15^\\circ$",
        "$30^\\circ$",
        "$45^\\circ$",
        "$60^\\circ$"
      ],
      "answer": "B",
      "solution": "Slopes correspond to $60^\\circ$ and $30^\\circ$, so angle $= 60^\\circ - 30^\\circ = 30^\\circ$."
    },
    {
      "id": "sl3",
      "difficulty": "Easy",
      "format": "Numerical",
      "subtopic": "Triangle Centres",
      "stem": "Find the distance between the orthocentre and circumcentre of the triangle with vertices $(0,0)$, $(6,0)$, and $(0,8)$.",
      "answer": "5",
      "solution": "Right triangle: $H = (0,0)$, $O = (3,4)$. Distance $= \\sqrt{3^2 + 4^2} = 5$."
    },
    {
      "id": "sl4",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Family of Lines",
      "stem": "If $2a + 3b + 4c = 0$, then the family of lines $ax + by + c = 0$ always passes through:",
      "options": [
        "$(1/2, 3/4)$",
        "$(2, 3)$",
        "$(-1/2, -3/4)$",
        "$(1/4, 3/4)$"
      ],
      "answer": "A",
      "solution": "Divide by 4: $a(1/2) + b(3/4) + c = 0$, so every line passes through $(1/2, 3/4)$."
    },
    {
      "id": "sl5",
      "difficulty": "Medium",
      "format": "SCQ",
      "subtopic": "Image of a Point",
      "stem": "The image of the point $(2, 1)$ with respect to the line $x + y - 5 = 0$ is:",
      "options": [
        "$(4, 3)$",
        "$(3, 4)$",
        "$(1, 2)$",
        "$(5, 4)$"
      ],
      "answer": "A",
      "solution": "$\\frac{x-2}{1} = \\frac{y-1}{1} = -2\\frac{2+1-5}{1+1} = 2 \\implies (4, 3)$."
    },
    {
      "id": "sl6",
      "difficulty": "Medium",
      "format": "Numerical",
      "subtopic": "Concurrency",
      "stem": "If the lines $x + 2y - 3 = 0$, $2x - y - 1 = 0$, and $kx + y - 2 = 0$ are concurrent, find $k$.",
      "answer": "1",
      "solution": "Intersection of first two is $(1,1)$. Plugging into third: $k + 1 - 2 = 0 \\implies k = 1$."
    },
    {
      "id": "sl7",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Angle Bisectors",
      "stem": "For the lines $3x + 4y - 7 = 0$ and $12x + 5y + 17 = 0$, which statements are true?",
      "options": [
        "The bisectors are perpendicular",
        "Origin lies in the acute angle",
        "One bisector has slope $-7/9$",
        "Product of slopes of bisectors is $-1$"
      ],
      "answer": "A,B,D",
      "solution": "Angle bisectors of any two intersecting lines are always perpendicular (A, D). Rewriting with positive constant terms: $-3x - 4y + 7 = 0$ and $12x + 5y + 17 = 0$. Since $a_1a_2 + b_1b_2 = (-3)(12) + (-4)(5) = -56 < 0$, the origin lies in the acute angle (B). The bisector slopes are $7/9$ and $-9/7$, so C is false."
    },
    {
      "id": "sl8",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Locus",
      "stem": "A rod of length $2l$ slides with its ends on the coordinate axes. The locus of its midpoint is:",
      "options": [
        "$x^2 + y^2 = l^2$",
        "$x^2 + y^2 = 4l^2$",
        "$x^2 - y^2 = l^2$",
        "$x + y = l$"
      ],
      "answer": "A",
      "solution": "Midpoint $(h,k)$ means intercepts are $(2h, 0)$ and $(0, 2k)$. $(2h)^2 + (2k)^2 = (2l)^2 \\implies x^2 + y^2 = l^2$."
    },
    {
      "id": "sl9",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Area of Rhombus",
      "stem": "Find the area of the region bounded by $|x| + |y| = 3$.",
      "answer": "18",
      "solution": "Square with diagonals of length $6$: Area $= \\frac{1}{2} \\times 6 \\times 6 = 18$."
    },
    {
      "id": "sl10",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Reflection",
      "stem": "A ray of light along $x - 2y + 5 = 0$ strikes the mirror $3x - 2y + 7 = 0$. The reflected ray passes through the intersection of the two lines and the image of $(-5,0)$. The intersection point is:",
      "options": [
        "$(-1, 2)$",
        "$(1, 3)$",
        "$(-3, 1)$",
        "$(0, 2.5)$"
      ],
      "answer": "A",
      "solution": "Subtracting equations gives $2x + 2 = 0 \\implies x = -1, y = 2$."
    },
    {
      "id": "sl11",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Orthocentre",
      "stem": "Find the x-coordinate of the orthocentre of the triangle with vertices $(0,0)$, $(3,0)$, and $(3,4)$.",
      "answer": "3",
      "solution": "Right-angled at $(3,0)$, so the orthocentre is $(3,0)$ and its x-coordinate is $3$."
    },
    {
      "id": "sl12",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Shift of Origin",
      "stem": "To remove the first-degree terms from $x^2 + y^2 - 4x + 6y - 3 = 0$, the origin must be shifted to:",
      "options": [
        "$(2, -3)$",
        "$(-2, 3)$",
        "$(4, -6)$",
        "$(2, 3)$"
      ],
      "answer": "A",
      "solution": "Complete the square: $(x-2)^2 + (y+3)^2 = 16$, so shift origin to $(2, -3)$."
    },
    {
      "id": "sl13",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Area Optimization",
      "stem": "A variable line passes through $(3, 2)$ and meets the positive x- and y-axes at $A$ and $B$ respectively. Find the minimum possible area of $\\triangle OAB$.",
      "answer": "12",
      "solution": "For $\\frac{x}{a} + \\frac{y}{b} = 1$, $\\frac{3}{a} + \\frac{2}{b} = 1$. By AM-GM, $1 = \\frac{3}{a} + \\frac{2}{b} \\ge 2\\sqrt{\\frac{6}{ab}} \\implies ab \\ge 24$. Thus Area $= \\frac{1}{2}ab \\ge 12$."
    },
    {
      "id": "sl14",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Homogenization",
      "stem": "If the pair of straight lines joining the origin to the points of intersection of $x^2 + y^2 = 9$ and $x + y = k$ are perpendicular, find $|k|$.",
      "answer": "3",
      "solution": "Homogenizing gives $x^2 + y^2 - 9\\left(\\frac{x+y}{k}\\right)^2 = 0$. For perpendicularity, $\\text{coeff}(x^2) + \\text{coeff}(y^2) = 0 \\implies 2 - \\frac{18}{k^2} = 0 \\implies |k| = 3$."
    },
    {
      "id": "sl15",
      "difficulty": "Advanced",
      "format": "MCQ",
      "subtopic": "Triangle Geometry",
      "stem": "For any acute-angled triangle $ABC$ with orthocentre $H$, centroid $G$, and circumcentre $O$, which of the following statements are always true?",
      "options": [
        "The image of $H$ across any side of $\\triangle ABC$ lies on the circumcircle",
        "$H, G, O$ are collinear with $HG = 2GO$",
        "The circumradius of $\\triangle HBC$ equals the circumradius of $\\triangle ABC$",
        "$H$ lies outside $\\triangle ABC$"
      ],
      "answer": "A,B,C",
      "solution": "A, B, and C are fundamental JEE Advanced triangle-centre theorems. For an acute triangle, $H$ lies strictly inside $\\triangle ABC$, so D is false."
    },
    {
      "id": "sl16",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Pair of Straight Lines",
      "stem": "If $2x^2 + 5xy + 2y^2 + 4x + 5y + k = 0$ represents a pair of straight lines, find the value of $k$.",
      "answer": "2",
      "solution": "Factor the homogeneous part: $(2x + y)(x + 2y)$. Match $(2x + y + c_1)(x + 2y + c_2)$: $c_1 + 2c_2 = 4$ and $2c_1 + c_2 = 5 \\implies c_1 = 2, c_2 = 1 \\implies k = c_1 c_2 = 2$."
    },
    {
      "id": "sl17",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Foot of Perpendicular",
      "stem": "If $(h, k)$ is the foot of the perpendicular from $(2, 3)$ to the line $x + y - 7 = 0$, find $\\sqrt{h^2 + k^2}$.",
      "answer": "5",
      "solution": "$\\frac{h - 2}{1} = \\frac{k - 3}{1} = -\\frac{2 + 3 - 7}{1^2 + 1^2} = 1 \\implies (h, k) = (3, 4)$. Distance from origin $= \\sqrt{3^2 + 4^2} = 5$."
    },
    {
      "id": "sl18",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Family of Lines",
      "stem": "Find the maximum perpendicular distance from the point $(4, 5)$ to any line of the family $(2 + 3\\lambda)x + (3 + 2\\lambda)y - (5 + 5\\lambda) = 0$ ($\\lambda \\in \\mathbb{R}$).",
      "answer": "5",
      "solution": "Rewrite as $(2x + 3y - 5) + \\lambda(3x + 2y - 5) = 0$. Every line passes through the fixed point $P(1, 1)$. The maximum distance from $Q(4, 5)$ to a line through $P$ is $PQ = \\sqrt{(4-1)^2 + (5-1)^2} = 5$."
    },
    {
      "id": "sl19",
      "difficulty": "Advanced",
      "format": "SCQ",
      "subtopic": "Orthocentre Locus",
      "stem": "The vertices of a variable triangle are $(0, 5)$, $(5\\cos\\theta, 5\\sin\\theta)$, and $(5\\sin\\theta, -5\\cos\\theta)$ where $\\theta \\in \\mathbb{R}$. The locus of its orthocentre is:",
      "options": [
        "$x^2 + (y - 5)^2 = 50$",
        "$x^2 + (y - 5)^2 = 25$",
        "$(x - 5)^2 + y^2 = 50$",
        "$x^2 + (y + 5)^2 = 50$"
      ],
      "answer": "A",
      "solution": "All three vertices lie at distance $5$ from the origin, so the circumcentre is $O(0, 0)$. Hence the orthocentre is $H = A + B + C = (5(\\cos\\theta + \\sin\\theta),\\ 5 + 5(\\sin\\theta - \\cos\\theta))$. Eliminating $\\theta$: $x^2 + (y - 5)^2 = 25(\\cos\\theta + \\sin\\theta)^2 + 25(\\sin\\theta - \\cos\\theta)^2 = 50$.",
      "traps": {
        "B": "Forgot the factor of $2$ in $(\\cos\\theta + \\sin\\theta)^2 + (\\sin\\theta - \\cos\\theta)^2 = 2$."
      }
    },
    {
      "id": "sl20",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Homogenization Optimization",
      "stem": "If the segment of the line $ax + by - 1 = 0$ intercepted between the lines $2ax + y + 1 = 0$ and $x + by = 0$ subtends a right angle at the origin ($a, b \\in \\mathbb{R}$), find the maximum possible value of $36a$.",
      "answer": "3",
      "solution": "Combined equation of the two lines is $(2ax + y + 1)(x + by) = 0$. Homogenizing using $ax + by = 1$ gives $(2ax + y)(x + by) + (ax + by)(x + by) = 0 \\implies (3ax + (1 + b)y)(x + by) = 0$. For perpendicularity, $\\text{coeff}(x^2) + \\text{coeff}(y^2) = 0 \\implies 3a + b(1 + b) = 0 \\implies 3a = -b^2 - b = \\frac{1}{4} - \\left(b + \\frac{1}{2}\\right)^2 \\le \\frac{1}{4}$. Thus $36a = 12(3a) \\le 3$."
    },
    {
      "id": "sl21",
      "difficulty": "Hard",
      "format": "Numerical",
      "subtopic": "Double Reflection",
      "stem": "A light ray leaves $A(1, 2)$, reflects off the x-axis at $P$, then reflects off the line $x = 5$ at $Q$, and arrives at $B(3, 6)$. Find the total path length $AP + PQ + QB$.",
      "answer": "10",
      "solution": "Reflect $A(1, 2)$ across the x-axis to $A'(1, -2)$ and reflect $B(3, 6)$ across $x = 5$ to $B'(7, 6)$. By the law of reflection, the shortest path equals $A'B' = \\sqrt{(7 - 1)^2 + (6 - (-2))^2} = \\sqrt{36 + 64} = 10$."
    },
    {
      "id": "sl22",
      "difficulty": "Hard",
      "format": "SCQ",
      "subtopic": "Incentre & Circumcentre",
      "stem": "For the triangle bounded by $x = 0$, $y = 0$, and $3x + 4y = 24$, the distance between its incentre and circumcentre is:",
      "options": [
        "$\\sqrt{5}$",
        "$\\sqrt{10}$",
        "$2$",
        "$3$"
      ],
      "answer": "A",
      "solution": "Vertices are $(0,0), (8,0), (0,6)$, a right triangle with sides $6, 8, 10$. Circumcentre $O = (4, 3)$ ($R = 5$) and inradius $r = \\frac{6+8-10}{2} = 2 \\implies I = (2, 2)$. Distance $OI = \\sqrt{(4-2)^2 + (3-2)^2} = \\sqrt{5}$ (also matches Euler's formula $\\sqrt{R^2 - 2Rr} = \\sqrt{25 - 20} = \\sqrt{5}$)."
    },
    {
      "id": "sl23",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Orthocentre",
      "stem": "If $H$ is the orthocentre of the triangle with vertices $A(0, 0)$, $B(4, 0)$, and $C(2, 4)$, find the square of the distance of $H$ from the origin.",
      "answer": "5",
      "solution": "The altitude from $C(2, 4)$ to $AB$ ($y = 0$) is $x = 2$. Slope of $AC$ is $2$, so the altitude from $B(4, 0)$ has slope $-1/2$: $y = -\\frac{1}{2}(x - 4)$. Intersecting with $x = 2$ gives $H(2, 1)$, so $OH^2 = 2^2 + 1^2 = 5$."
    },
    {
      "id": "sl24",
      "difficulty": "Hard",
      "format": "MCQ",
      "subtopic": "Pair of Straight Lines",
      "stem": "Consider the triangle formed by the pair of lines $x^2 - 4xy + y^2 = 0$ and the line $x + y = 3$. Which of the following statements are true?",
      "options": [
        "The triangle is equilateral",
        "The angle between the lines $x^2 - 4xy + y^2 = 0$ is $60^\\circ$",
        "The area of the triangle is $\\frac{3\\sqrt{3}}{2}$",
        "The altitude from the origin has length $3$"
      ],
      "answer": "A,B,C",
      "solution": "$\\tan\\theta = \\frac{2\\sqrt{h^2 - ab}}{a + b} = \\frac{2\\sqrt{4 - 1}}{2} = \\sqrt{3} \\implies \\theta = 60^\\circ$ (B). Since $x^2 - 4xy + y^2 = 0$ is symmetric about $y = x$ and $x + y = 3$ is perpendicular to $y = x$, the triangle is equilateral (A). Altitude from $(0,0)$ is $h = \\frac{3}{\\sqrt{2}}$ (D is false), so Area $= \\frac{h^2}{\\sqrt{3}} = \\frac{9/2}{\\sqrt{3}} = \\frac{3\\sqrt{3}}{2}$ (C)."
    },
    {
      "id": "sl25",
      "difficulty": "Advanced",
      "format": "Numerical",
      "subtopic": "Modulus Region Area",
      "stem": "Find the area of the region in the xy-plane defined by $|2x + y| + |x - 2y| \\le 10$.",
      "answer": "40",
      "solution": "Substitute $u = 2x + y$ and $v = x - 2y$. The region $|u| + |v| \\le 10$ has area $2(10)^2 = 200$ in the $uv$-plane. The Jacobian determinant is $|2(-2) - 1(1)| = 5$, so the area in the $xy$-plane is $\\frac{200}{5} = 40$."
    }
  ],
  "pyqs": [
    {
      "id": "slp1",
      "exam": "JEE Main",
      "year": "2022",
      "difficulty": "Easy",
      "format": "SCQ",
      "stem": "The distance of the origin from the centroid of the triangle whose two sides have equations $x - 2y + 1 = 0$ and $2x - y - 1 = 0$ and whose orthocentre is $(7/3, 7/3)$ is:",
      "options": [
        "$\\sqrt{2}$",
        "$2$",
        "$2\\sqrt{2}$",
        "$4$"
      ],
      "answer": "C",
      "solution": "Intersection is $(1,1)$; using symmetry about $y=x$, centroid is $(2,2)$, distance $= 2\\sqrt{2}$."
    },
    {
      "id": "slp2",
      "exam": "JEE Main",
      "year": "2020",
      "difficulty": "Medium",
      "format": "Numerical",
      "stem": "A ray of light coming from $(2, 2\\sqrt{3})$ is incident at $30^\\circ$ on the line $x = 1$ at point $A$. The reflected ray meets the x-axis at $B$. Find the x-coordinate of $B$.",
      "answer": "3",
      "solution": "Using $30^\\circ$ reflection geometry on $x=1$ gives $x_B = 3$."
    },
    {
      "id": "slp3",
      "exam": "IIT-JEE",
      "year": "2009",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "The locus of the orthocentre of the triangle formed by $(1+p)x - py + p(1+p) = 0$, $(1+q)x - qy + q(1+q) = 0$, and $y = 0$ ($p \\neq q$) is:",
      "options": [
        "A hyperbola",
        "A parabola",
        "An ellipse",
        "A straight line"
      ],
      "answer": "D",
      "solution": "Vertices are $(-p,0), (-q,0), (pq, (1+p)(1+q))$. Orthocentre has $x = pq$ and $y = -pq$, so locus is $x + y = 0$ (straight line)."
    },
    {
      "id": "slp4",
      "exam": "JEE Advanced",
      "year": "2014",
      "difficulty": "Hard",
      "format": "SCQ",
      "stem": "For a point $P$ in the plane, let $d_1(P)$ and $d_2(P)$ be distances from $x - y = 0$ and $x + y = 0$. The area of the region $R$ of points in the first quadrant with $2 \\le d_1(P) + d_2(P) \\le 4$ is:",
      "options": [
        "$4$",
        "$6$",
        "$8$",
        "$12$"
      ],
      "answer": "B",
      "solution": "In the first quadrant, $d_1(P) + d_2(P) = \\sqrt{2}\\max(x, y)$. The inequality $2 \\le \\sqrt{2}\\max(x, y) \\le 4$ defines the region between squares of side $\\sqrt{2}$ and $2\\sqrt{2}$ in Q1, whose area is $(2\\sqrt{2})^2 - (\\sqrt{2})^2 = 8 - 2 = 6$."
    },
    {
      "id": "slp5",
      "exam": "AIEEE",
      "year": "2011",
      "difficulty": "Medium",
      "format": "SCQ",
      "stem": "The lines $x + y = |a|$ and $ax - y = 1$ intersect in the first quadrant. The set of all possible values of $a$ is:",
      "options": [
        "$(0, \\infty)$",
        "$[1, \\infty)$",
        "$(-1, \\infty)$",
        "$(1, \\infty)$"
      ],
      "answer": "D",
      "solution": "Solving gives $x = \\frac{|a|+1}{a+1} > 0$ and $y = \\frac{a|a|-1}{a+1} > 0 \\implies a > 1$."
    },
    {
      "id": "slp6",
      "exam": "RMO",
      "year": "2018",
      "difficulty": "Advanced",
      "format": "Numerical",
      "stem": "Find the number of lattice points $(x, y)$ strictly inside the triangle with vertices $(0,0)$, $(6,0)$, and $(0,6)$.",
      "answer": "10",
      "solution": "By Pick's Theorem: $A = 18$, boundary points $B = 18$. $18 = I + 9 - 1 \\implies I = 10$."
    }
  ]
};
