/* =========================================================
   Junior Cadet Academy — Master Syllabus & Blueprint Data
   Structured cleanly for future localization if needed
   ========================================================= */
window.AISSEE_SYLLABUS = {
  exam: {
    name: "AISSEE Class 6",
    fullName: "All India Sainik Schools Entrance Examination (Class 6)",
    totalQuestions: 125,
    totalMarks: 300,
    durationMinutes: 150,
    negativeMarking: false,
    mode: "Pen-and-Paper (OMR MCQs)"
  },
  subjects: [
    {
      id: "math",
      name: "Mathematics",
      icon: "📐",
      color: "sky",
      questions: 50,
      marksEach: 3,
      totalMarks: 150,
      weightPercent: 50,
      description: "Half of the total score! Master numbers, fractions, shapes, and smart word-problem tricks.",
      chapters: [
        { id: "math-lcm-hcf", title: "LCM & HCF", slug: "math/lcm-hcf.html", status: "live", badge: "Factor Master", badgeIcon: "🏅", summary: "Common multiples, factor bubbles, division ladder, bell & tile word problems." },
        { id: "math-numbers", title: "Natural, Whole & Prime Numbers", status: "planned", badge: "Prime Scout", badgeIcon: "🔢" },
        { id: "math-roman", title: "Roman Numerals", status: "planned", badge: "Roman Decoder", badgeIcon: "🏛️" },
        { id: "math-fractions-decimals", title: "Fractions & Decimals", status: "planned", badge: "Slice Hero", badgeIcon: "🍕" },
        { id: "math-bodmas", title: "Simplification (BODMAS)", status: "planned", badge: "Order Ace", badgeIcon: "🧩" },
        { id: "math-squares-cubes", title: "Squares, Cubes & Exponents", status: "planned", badge: "Power Cadet", badgeIcon: "⚡" },
        { id: "math-unitary", title: "Unitary Method", status: "planned", badge: "One-Unit Pro", badgeIcon: "⚖️" },
        { id: "math-ratio", title: "Ratio & Proportion", status: "planned", badge: "Mix Master", badgeIcon: "🧪" },
        { id: "math-percentage", title: "Percentage", status: "planned", badge: "Percent Star", badgeIcon: "💯" },
        { id: "math-profit-loss", title: "Profit & Loss", status: "planned", badge: "Canteen Boss", badgeIcon: "🏪" },
        { id: "math-si", title: "Simple Interest", status: "planned", badge: "Saver Champ", badgeIcon: "🏦" },
        { id: "math-average", title: "Average", status: "planned", badge: "Balance Pro", badgeIcon: "📊" },
        { id: "math-sdt", title: "Speed, Distance & Time", status: "planned", badge: "Speed Captain", badgeIcon: "🏃" },
        { id: "math-time-work", title: "Time & Work", status: "planned", badge: "Team Builder", badgeIcon: "🛠️" },
        { id: "math-area-volume", title: "Area, Perimeter & Volume", status: "planned", badge: "Shape Architect", badgeIcon: "📦" },
        { id: "math-geometry", title: "Lines, Angles & Circles", status: "planned", badge: "Angle Ranger", badgeIcon: "📏" },
        { id: "math-temp-units", title: "Temperature & Unit Conversion", status: "planned", badge: "Metric Pilot", badgeIcon: "🌡️" }
      ]
    },
    {
      id: "intelligence",
      name: "Intelligence (Reasoning)",
      icon: "🧠",
      color: "purple",
      questions: 25,
      marksEach: 2,
      totalMarks: 50,
      weightPercent: 16.7,
      description: "Fun puzzles! Patterns, mirror images, directions, coding-decoding, and Venn diagrams.",
      chapters: [
        { id: "int-series", title: "Number & Alphabet Series", status: "planned" },
        { id: "int-analogy", title: "Analogies (Verbal & Non-Verbal)", status: "planned" },
        { id: "int-odd-one", title: "Classification (Odd One Out)", status: "planned" },
        { id: "int-coding", title: "Coding & Decoding", status: "planned" },
        { id: "int-direction", title: "Direction Sense Test", status: "planned" },
        { id: "int-blood", title: "Blood Relations", status: "planned" },
        { id: "int-venn", title: "Logical Venn Diagrams", status: "planned" },
        { id: "int-alpha", title: "Alphabet & Alpha-Numeric Tests", status: "planned" },
        { id: "int-mirror", title: "Mirror & Water Images", status: "planned" },
        { id: "int-embedded", title: "Embedded Figures & Patterns", status: "planned" }
      ]
    },
    {
      id: "english",
      name: "Language (English)",
      icon: "📚",
      color: "green",
      questions: 25,
      marksEach: 2,
      totalMarks: 50,
      weightPercent: 16.7,
      description: "Grammar playgrounds, vocabulary flip-cards, spelling games, and short story reading.",
      chapters: [
        { id: "eng-nouns-articles", title: "Nouns, Pronouns & Articles", status: "planned" },
        { id: "eng-verbs-adj", title: "Verbs, Adjectives & Adverbs", status: "planned" },
        { id: "eng-tenses", title: "Tenses & Forms", status: "planned" },
        { id: "eng-prep-conj", title: "Prepositions & Conjunctions", status: "planned" },
        { id: "eng-sentences", title: "Sentence Structure & Types", status: "planned" },
        { id: "eng-ordering", title: "Ordering of Words & Sentences", status: "planned" },
        { id: "eng-vocab", title: "Synonyms, Antonyms & One-Word", status: "planned" },
        { id: "eng-idioms", title: "Idioms & Phrases", status: "planned" },
        { id: "eng-spelling", title: "Spelling Check", status: "planned" },
        { id: "eng-reading", title: "Reading Comprehension", status: "planned" }
      ]
    },
    {
      id: "gk",
      name: "General Knowledge",
      icon: "🌍",
      color: "gold",
      questions: 25,
      marksEach: 2,
      totalMarks: 50,
      weightPercent: 16.7,
      description: "Explore India, Science, History, National Symbols, Sports, and Culture interactively.",
      chapters: [
        { id: "gk-states", title: "India: States, UTs & Capitals", status: "planned" },
        { id: "gk-geo", title: "Continents, Rivers & Mountains", status: "planned" },
        { id: "gk-history", title: "History & Freedom Fighters", status: "planned" },
        { id: "gk-civics", title: "Constitution & National Symbols", status: "planned" },
        { id: "gk-body", title: "Human Body, Food & Nutrition", status: "planned" },
        { id: "gk-nature", title: "Plants, Animals & Living World", status: "planned" },
        { id: "gk-science", title: "Air, Water, Soil & Matter", status: "planned" },
        { id: "gk-sports", title: "Sports, Awards, Dances & Festivals", status: "planned" }
      ]
    }
  ]
};
