/* =========================================================
   AISSEE Class 6 — Mathematics: LCM & HCF Question Bank
   KaTeX-formatted math expressions ($...$)
   4 Warm-Up Quick Checks + 15 Verified Chapter MCQs
   ========================================================= */
window.LCM_HCF_DATA = {
  chapterId: "math-lcm-hcf",
  chapterTitle: "LCM & HCF",
  badgeTitle: "Factor Master",
  badgeIcon: "🏅",

  quickCheck: [
    {
      id: "lcm-qc-1",
      question: "What does <strong>HCF</strong> stand for?",
      options: ["Highest Common Factor", "Huge Common Fraction", "Half Counting Factor", "Hidden Common Figure"],
      answer: 0,
      explanation: "<strong>HCF = Highest Common Factor.</strong> It is the <em>biggest</em> number that divides two or more numbers evenly with remainder $0$."
    },
    {
      id: "lcm-qc-2",
      question: "Which of these is a <strong>multiple</strong> of $6$?",
      options: ["$3$", "$14$", "$18$", "$20$"],
      answer: 2,
      explanation: "Multiples are the times-table answers of $6$: $6, 12, \\mathbf{18}, 24, 30\\ldots$ because $6 \\times 3 = 18$."
    },
    {
      id: "lcm-qc-3",
      question: "A word problem asks: <em>\"When will two bells ring <strong>together again</strong>?\"</em> Should you find $\\text{LCM}$ or $\\text{HCF}$?",
      options: ["$\\text{HCF}$", "$\\text{LCM}$", "Average", "Difference"],
      answer: 1,
      explanation: "Words like <strong>together again</strong>, <strong>next time</strong>, or <strong>smallest number</strong> are clues for $\\mathbf{LCM}$!"
    },
    {
      id: "lcm-qc-4",
      question: "A tailor wants the <strong>longest equal piece</strong> from two ropes of $10\\text{ m}$ and $15\\text{ m}$. Should you find $\\text{LCM}$ or $\\text{HCF}$?",
      options: ["$\\text{LCM}$", "$\\text{HCF}$", "Percentage", "Simple Interest"],
      answer: 1,
      explanation: "Words like <strong>longest</strong>, <strong>greatest</strong>, <strong>biggest</strong>, or <strong>cut equally</strong> are clues for $\\mathbf{HCF}$! Here, $\\text{HCF}(10, 15) = 5\\text{ m}$."
    }
  ],

  quiz: [
    {
      id: "lcm-q1",
      difficulty: "Easy",
      question: "Find $\\text{LCM}(6, 8)$.",
      options: ["$12$", "$24$", "$48$", "$14$"],
      answer: 1,
      hint: "Write the tables of $6$ and $8$ and spot the very first number that appears in both lists!",
      explanation: "Multiples of $6$: $6, 12, 18, \\mathbf{24}, 30\\ldots$<br>Multiples of $8$: $8, 16, \\mathbf{24}, 32\\ldots$<br>The first common multiple is $\\mathbf{24}$."
    },
    {
      id: "lcm-q2",
      difficulty: "Easy",
      question: "Find $\\text{HCF}(12, 18)$.",
      options: ["$2$", "$3$", "$6$", "$36$"],
      answer: 2,
      hint: "List all factors of $12$ and $18$, then pick the biggest one that appears in both.",
      explanation: "Factors of $12$: $1, 2, 3, 4, \\mathbf{6}, 12$.<br>Factors of $18$: $1, 2, 3, \\mathbf{6}, 9, 18$.<br>Therefore, $\\text{HCF}(12, 18) = \\mathbf{6}$."
    },
    {
      id: "lcm-q3",
      difficulty: "Easy",
      question: "Find $\\text{LCM}(12, 15, 20)$.",
      options: ["$45$", "$60$", "$90$", "$120$"],
      answer: 1,
      hint: "Start counting by $20$s ($20, 40, 60\\ldots$) and check the first one divisible by both $12$ and $15$!",
      explanation: "Multiples of $20$: $20, 40, \\mathbf{60}$.<br>Check: $60 \\div 12 = 5$ and $60 \\div 15 = 4$ (both exact!).<br>So $\\text{LCM}(12, 15, 20) = \\mathbf{60}$."
    },
    {
      id: "lcm-q4",
      difficulty: "Medium",
      question: "Find $\\text{HCF}(24, 36, 60)$.",
      options: ["$12$", "$6$", "$18$", "$24$"],
      answer: 0,
      hint: "Write each number using prime factors: $24 = 2^3 \\times 3$, $36 = 2^2 \\times 3^2$, $60 = 2^2 \\times 3 \\times 5$.",
      explanation: "Common prime factors with lowest powers: $2^2 \\times 3^1 = 4 \\times 3 = \\mathbf{12}$."
    },
    {
      id: "lcm-q5",
      difficulty: "Easy",
      question: "What is the $\\text{HCF}$ of any two consecutive counting numbers (like $7$ and $8$, or $14$ and $15$)?",
      options: ["$1$", "$2$", "$0$", "Their product"],
      answer: 0,
      hint: "Can any number bigger than $1$ divide both $7$ and $8$ evenly?",
      explanation: "Two consecutive numbers share <strong>no factor other than $1$</strong> (they are co-prime). So their $\\text{HCF}$ is always $\\mathbf{1}$!"
    },
    {
      id: "lcm-q6",
      difficulty: "Medium",
      question: "The product of two numbers is $240$ and their $\\text{HCF}$ is $4$. What is their $\\text{LCM}$?",
      options: ["$40$", "$48$", "$60$", "$80$"],
      answer: 2,
      hint: "Use the Golden Rule: $\\text{HCF} \\times \\text{LCM} = A \\times B$.",
      explanation: "$$\\text{LCM} = \\frac{240}{4} = \\mathbf{60}$$"
    },
    {
      id: "lcm-q7",
      difficulty: "Medium",
      question: "The $\\text{HCF}$ and $\\text{LCM}$ of two numbers are $8$ and $96$. If one number is $24$, find the other number.",
      options: ["$16$", "$32$", "$48$", "$36$"],
      answer: 1,
      hint: "Use: $\\text{Other Number} = \\dfrac{\\text{HCF} \\times \\text{LCM}}{\\text{First Number}}$.",
      explanation: "$$\\text{Other Number} = \\frac{8 \\times 96}{24} = 8 \\times 4 = \\mathbf{32}$$"
    },
    {
      id: "lcm-q8",
      difficulty: "Medium",
      question: "Two school bells ring every $6\\text{ min}$ and $9\\text{ min}$. They ring together at $8{:}00\\text{ AM}$. When will they ring together next?",
      options: ["$8{:}12\\text{ AM}$", "$8{:}15\\text{ AM}$", "$8{:}18\\text{ AM}$", "$8{:}24\\text{ AM}$"],
      answer: 2,
      hint: "\"Ring together next\" means find $\\text{LCM}(6, 9)$, then add those minutes to $8{:}00\\text{ AM}$.",
      explanation: "$\\text{LCM}(6, 9) = 18\\text{ min}$.<br>$8{:}00\\text{ AM} + 18\\text{ min} = \\mathbf{8{:}18\\text{ AM}}$."
    },
    {
      id: "lcm-q9",
      difficulty: "Challenge",
      question: "Three traffic lights change every $12\\text{ s}$, $18\\text{ s}$, and $24\\text{ s}$. If they change together at $9{:}00{:}00\\text{ AM}$, when will they change together next?",
      options: ["$9{:}00{:}48\\text{ AM}$", "$9{:}01{:}00\\text{ AM}$", "$9{:}01{:}06\\text{ AM}$", "$9{:}01{:}12\\text{ AM}$"],
      answer: 3,
      hint: "Find $\\text{LCM}(12, 18, 24)$ in seconds, then convert seconds into minutes and seconds!",
      explanation: "$\\text{LCM}(12, 18, 24) = 72\\text{ s} = 1\\text{ min } 12\\text{ s}$.<br>$9{:}00{:}00\\text{ AM} + 1\\text{ min } 12\\text{ s} = \\mathbf{9{:}01{:}12\\text{ AM}}$."
    },
    {
      id: "lcm-q10",
      difficulty: "Medium",
      question: "Find the <strong>greatest length</strong> of a measuring tape that can measure $20\\text{ m}$, $30\\text{ m}$, and $45\\text{ m}$ exactly.",
      options: ["$2\\text{ m}$", "$5\\text{ m}$", "$10\\text{ m}$", "$15\\text{ m}$"],
      answer: 1,
      hint: "\"Greatest length\" that divides all three exactly $\\rightarrow$ find $\\text{HCF}(20, 30, 45)$.",
      explanation: "Factors of $20$: $1, 2, 4, \\mathbf{5}, 10, 20$.<br>Factors of $30$: $1, 2, 3, \\mathbf{5}, 6, 10, 15, 30$.<br>Factors of $45$: $1, 3, \\mathbf{5}, 9, 15, 45$.<br>$\\text{HCF}(20, 30, 45) = \\mathbf{5\\text{ m}}$."
    },
    {
      id: "lcm-q11",
      difficulty: "Easy",
      question: "Two ribbons of lengths $16\\text{ cm}$ and $24\\text{ cm}$ are cut into equal pieces of the <strong>greatest possible length</strong>. How long is each piece?",
      options: ["$4\\text{ cm}$", "$6\\text{ cm}$", "$8\\text{ cm}$", "$12\\text{ cm}$"],
      answer: 2,
      hint: "Cut equally into the biggest pieces $\\rightarrow$ find $\\text{HCF}(16, 24)$.",
      explanation: "$16 = 2^4$ and $24 = 2^3 \\times 3$.<br>$\\text{HCF}(16, 24) = 2^3 = \\mathbf{8\\text{ cm}}$."
    },
    {
      id: "lcm-q12",
      difficulty: "Easy",
      question: "What is the <strong>smallest number</strong> that is exactly divisible by $8, 12,$ and $16$?",
      options: ["$48$", "$32$", "$64$", "$96$"],
      answer: 0,
      hint: "\"Smallest number divisible by…\" always means $\\text{LCM}$!",
      explanation: "Multiples of $16$: $16, 32, \\mathbf{48}$.<br>$48 \\div 8 = 6$, $48 \\div 12 = 4$, $48 \\div 16 = 3$.<br>So $\\text{LCM}(8, 12, 16) = \\mathbf{48}$."
    },
    {
      id: "lcm-q13",
      difficulty: "Challenge",
      question: "Find the <strong>greatest number</strong> that divides $38$ and $53$ leaving a remainder of $2$ in each case.",
      options: ["$2$", "$3$", "$6$", "$17$"],
      answer: 1,
      hint: "First subtract the remainder $2$ from both numbers ($38 - 2$ and $53 - 2$), then find their $\\text{HCF}$!",
      explanation: "$38 - 2 = 36$ and $53 - 2 = 51$.<br>$36 = 2^2 \\times 3^2$, $51 = 3 \\times 17$.<br>$\\text{HCF}(36, 51) = \\mathbf{3}$. (Check: $38 \\div 3 = 12\\text{ R }2$, $53 \\div 3 = 17\\text{ R }2$!)"
    },
    {
      id: "lcm-q14",
      difficulty: "Challenge",
      question: "Find the <strong>smallest number</strong> which when divided by $6, 8,$ and $12$ leaves a remainder of $5$ in each case.",
      options: ["$19$", "$24$", "$27$", "$29$"],
      answer: 3,
      hint: "First find $\\text{LCM}(6, 8, 12)$, then <strong>ADD</strong> the remainder $5$!",
      explanation: "$\\text{LCM}(6, 8, 12) = 24$.<br>$$\\text{Required Number} = 24 + 5 = \\mathbf{29}$$(Check: $29 \\div 6 = 4\\text{ R }5$, $29 \\div 8 = 3\\text{ R }5$, $29 \\div 12 = 2\\text{ R }5$!)"
    },
    {
      id: "lcm-q15",
      difficulty: "Challenge",
      question: "What is the $\\text{LCM}$ of the fractions $\\dfrac{2}{3}$ and $\\dfrac{4}{9}$?",
      options: ["$\\dfrac{2}{9}$", "$\\dfrac{4}{3}$", "$\\dfrac{8}{27}$", "$\\dfrac{4}{9}$"],
      answer: 1,
      hint: "Use: $\\text{LCM of fractions} = \\dfrac{\\text{LCM of numerators}}{\\text{HCF of denominators}}$.",
      explanation: "$$\\text{LCM}\\!\\left(\\frac{2}{3}, \\frac{4}{9}\\right) = \\frac{\\text{LCM}(2, 4)}{\\text{HCF}(3, 9)} = \\mathbf{\\frac{4}{3}}$$"
    }
  ]
};
