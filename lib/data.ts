import type {
  Chapter,
  ExamQuestion,
  Flashcard,
  QuizSet,
  RecentActivity,
  Subject,
} from './types';

export const subjects: Subject[] = [
  {
    id: 'idd',
    name: 'Interface Design & Development',
    shortName: 'IDD',
    description:
      'Design principles, UI patterns, responsive layouts and modern front-end development.',
    color: 'blue',
    progress: 72,
  },
  {
    id: 'rdd',
    name: 'Rapid Development & Deployment',
    shortName: 'RDD',
    description:
      'Agile workflows, version control, CI/CD pipelines and shipping software fast.',
    color: 'emerald',
    progress: 54,
  },
  {
    id: 'se',
    name: 'Software Engineering',
    shortName: 'SE',
    description:
      'Requirements, modelling, testing and architecture for building reliable systems.',
    color: 'amber',
    progress: 41,
  },
  {
    id: 'sql',
    name: 'SQL / MySQL',
    shortName: 'SQL',
    description:
      'Relational databases, queries, joins, normalisation and database design.',
    color: 'rose',
    progress: 63,
  },
];

export const chapters: Chapter[] = [
  {
    id: 'idd-1',
    subjectId: 'idd',
    number: 1,
    title: 'Foundations of Good UI',
    summary:
      'Visual hierarchy, contrast, spacing systems and why consistency matters in interfaces.',
    progress: 100,
    materials: [
      { id: 'idd-1-m1', title: 'Lecture notes: visual hierarchy', kind: 'notes', duration: '15 min read' },
      { id: 'idd-1-m2', title: 'Slide deck: design systems intro', kind: 'slides', duration: '24 slides' },
      { id: 'idd-1-m3', title: 'Walkthrough: spacing with an 8px grid', kind: 'video', duration: '18 min' },
    ],
  },
  {
    id: 'idd-2',
    subjectId: 'idd',
    number: 2,
    title: 'Responsive Layout Techniques',
    summary:
      'Flexbox, grid, breakpoints and designing for every screen size from phone to desktop.',
    progress: 65,
    materials: [
      { id: 'idd-2-m1', title: 'Lecture notes: flexbox vs grid', kind: 'notes', duration: '20 min read' },
      { id: 'idd-2-m2', title: 'Exercise: build a responsive card grid', kind: 'exercise', duration: '45 min' },
      { id: 'idd-2-m3', title: 'Walkthrough: mobile-first workflow', kind: 'video', duration: '22 min' },
    ],
  },
  {
    id: 'idd-3',
    subjectId: 'idd',
    number: 3,
    title: 'Accessibility & Color',
    summary:
      'Color contrast ratios, semantic HTML, keyboard navigation and inclusive design basics.',
    progress: 30,
    materials: [
      { id: 'idd-3-m1', title: 'Lecture notes: WCAG essentials', kind: 'notes', duration: '25 min read' },
      { id: 'idd-3-m2', title: 'Slide deck: accessible color palettes', kind: 'slides', duration: '18 slides' },
    ],
  },
  {
    id: 'idd-4',
    subjectId: 'idd',
    number: 4,
    title: 'Component Thinking',
    summary:
      'Breaking interfaces into reusable components, props vs state, and composition patterns.',
    progress: 0,
    materials: [
      { id: 'idd-4-m1', title: 'Lecture notes: component design', kind: 'notes', duration: '18 min read' },
      { id: 'idd-4-m2', title: 'Exercise: build a button library', kind: 'exercise', duration: '40 min' },
    ],
  },
  {
    id: 'rdd-1',
    subjectId: 'rdd',
    number: 1,
    title: 'Git & Version Control',
    summary:
      'Commits, branches, merges and pull requests — how teams collaborate on code safely.',
    progress: 90,
    materials: [
      { id: 'rdd-1-m1', title: 'Lecture notes: git workflow', kind: 'notes', duration: '22 min read' },
      { id: 'rdd-1-m2', title: 'Exercise: branch & merge practice', kind: 'exercise', duration: '35 min' },
      { id: 'rdd-1-m3', title: 'Walkthrough: resolving conflicts', kind: 'video', duration: '14 min' },
    ],
  },
  {
    id: 'rdd-2',
    subjectId: 'rdd',
    number: 2,
    title: 'CI/CD Pipelines',
    summary:
      'Automated builds, tests on every push, and deploying confidently without fear.',
    progress: 55,
    materials: [
      { id: 'rdd-2-m1', title: 'Lecture notes: pipeline stages', kind: 'notes', duration: '17 min read' },
      { id: 'rdd-2-m2', title: 'Slide deck: deployment strategies', kind: 'slides', duration: '21 slides' },
    ],
  },
  {
    id: 'rdd-3',
    subjectId: 'rdd',
    number: 3,
    title: 'Agile & Scrum Basics',
    summary:
      'Sprints, standups, retrospectives and estimating work as a team.',
    progress: 20,
    materials: [
      { id: 'rdd-3-m1', title: 'Lecture notes: scrum ceremonies', kind: 'notes', duration: '16 min read' },
      { id: 'rdd-3-m2', title: 'Exercise: run a sprint planning session', kind: 'exercise', duration: '50 min' },
    ],
  },
  {
    id: 'se-1',
    subjectId: 'se',
    number: 1,
    title: 'Software Development Life Cycle',
    summary:
      'From requirements to maintenance: the phases every project passes through.',
    progress: 70,
    materials: [
      { id: 'se-1-m1', title: 'Lecture notes: SDLC models', kind: 'notes', duration: '24 min read' },
      { id: 'se-1-m2', title: 'Slide deck: waterfall vs agile', kind: 'slides', duration: '19 slides' },
      { id: 'se-1-m3', title: 'Walkthrough: case study walkthrough', kind: 'video', duration: '26 min' },
    ],
  },
  {
    id: 'se-2',
    subjectId: 'se',
    number: 2,
    title: 'UML & System Modelling',
    summary:
      'Use case diagrams, class diagrams and sequence diagrams for describing systems.',
    progress: 35,
    materials: [
      { id: 'se-2-m1', title: 'Lecture notes: UML reference', kind: 'notes', duration: '28 min read' },
      { id: 'se-2-m2', title: 'Exercise: model a library system', kind: 'exercise', duration: '60 min' },
    ],
  },
  {
    id: 'se-3',
    subjectId: 'se',
    number: 3,
    title: 'Testing Fundamentals',
    summary:
      'Unit vs integration vs end-to-end tests, edge cases and writing testable code.',
    progress: 10,
    materials: [
      { id: 'se-3-m1', title: 'Lecture notes: test pyramid', kind: 'notes', duration: '19 min read' },
      { id: 'se-3-m2', title: 'Exercise: write your first unit tests', kind: 'exercise', duration: '45 min' },
    ],
  },
  {
    id: 'sql-1',
    subjectId: 'sql',
    number: 1,
    title: 'Relational Basics & SELECT',
    summary:
      'Tables, rows, primary keys and writing your first queries with SELECT and WHERE.',
    progress: 100,
    materials: [
      { id: 'sql-1-m1', title: 'Lecture notes: SELECT fundamentals', kind: 'notes', duration: '20 min read' },
      { id: 'sql-1-m2', title: 'Exercise: query practice set A', kind: 'exercise', duration: '30 min' },
      { id: 'sql-1-m3', title: 'Walkthrough: filtering and sorting', kind: 'video', duration: '16 min' },
    ],
  },
  {
    id: 'sql-2',
    subjectId: 'sql',
    number: 2,
    title: 'Joins & Relationships',
    summary:
      'INNER, LEFT and RIGHT joins, foreign keys and thinking across multiple tables.',
    progress: 75,
    materials: [
      { id: 'sql-2-m1', title: 'Lecture notes: join types explained', kind: 'notes', duration: '23 min read' },
      { id: 'sql-2-m2', title: 'Exercise: join practice set B', kind: 'exercise', duration: '40 min' },
    ],
  },
  {
    id: 'sql-3',
    subjectId: 'sql',
    number: 3,
    title: 'Normalisation & Design',
    summary:
      '1NF to 3NF, avoiding data anomalies and designing clean schemas from scratch.',
    progress: 45,
    materials: [
      { id: 'sql-3-m1', title: 'Lecture notes: normal forms', kind: 'notes', duration: '26 min read' },
      { id: 'sql-3-m2', title: 'Slide deck: schema design pitfalls', kind: 'slides', duration: '17 slides' },
    ],
  },
  {
    id: 'sql-4',
    subjectId: 'sql',
    number: 4,
    title: 'Aggregates & Grouping',
    summary:
      'COUNT, SUM, AVG, GROUP BY and HAVING for summarising data like a pro.',
    progress: 0,
    materials: [
      { id: 'sql-4-m1', title: 'Lecture notes: aggregate functions', kind: 'notes', duration: '21 min read' },
      { id: 'sql-4-m2', title: 'Exercise: reporting queries', kind: 'exercise', duration: '35 min' },
    ],
  },
];

export const quizSets: QuizSet[] = [
  {
    id: 'quiz-idd-1',
    subjectId: 'idd',
    chapterId: 'idd-1',
    title: 'Chapter 1: Foundations of Good UI',
    mcqs: [
      {
        id: 'q1',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: 'What does "visual hierarchy" mean in UI design?',
        options: [
          'Arranging elements to show their order of importance',
          'Using every color in the palette evenly',
          'Placing all text at the same size',
          'Making the logo as large as possible',
        ],
        correctIndex: 0,
        explanation:
          'Visual hierarchy guides the eye to what matters first — size, weight, color and spacing all signal importance.',
      },
      {
        id: 'q2',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: 'Why is an 8px spacing grid commonly used?',
        options: [
          'It is the only grid browsers support',
          'It keeps spacing consistent and scales cleanly across screen densities',
          'It makes text larger automatically',
          'It is required by accessibility laws',
        ],
        correctIndex: 1,
        explanation:
          'A consistent base unit (like 8px) keeps layouts harmonious and scales predictably on different displays.',
      },
      {
        id: 'q3',
        subjectId: 'idd',
        chapterId: 'idd-1',
        question: 'Which choice best improves readability of body text?',
        options: [
          'Center-aligning every paragraph',
          'Using very wide lines of text (120+ characters)',
          'Comfortable line height around 150% and 45–75 character lines',
          'Putting all text in italics',
        ],
        correctIndex: 2,
        explanation:
          'Readable body text uses generous line height and moderate line length so the eye can track lines easily.',
      },
    ],
    essays: [
      {
        id: 'e1',
        subjectId: 'idd',
        chapterId: 'idd-1',
        prompt:
          'Explain how contrast and spacing work together to create clear visual hierarchy. Give one example.',
        keyPoints: [
          'Contrast highlights the most important element',
          'Spacing separates and groups related content',
          'Together they guide reading order',
        ],
        modelAnswer:
          'Contrast (in size, weight or color) makes the key element stand out, while spacing isolates it from noise and groups related items together. For example, a dashboard headline in large bold text with generous whitespace above it reads as the page title, while tighter spacing groups its supporting stats beneath it.',
      },
    ],
  },
  {
    id: 'quiz-sql-2',
    subjectId: 'sql',
    chapterId: 'sql-2',
    title: 'Chapter 2: Joins & Relationships',
    mcqs: [
      {
        id: 'q1',
        subjectId: 'sql',
        chapterId: 'sql-2',
        question: 'Which join returns all rows from the left table, with matches from the right?',
        options: ['INNER JOIN', 'LEFT JOIN', 'RIGHT JOIN', 'CROSS JOIN'],
        correctIndex: 1,
        explanation:
          'A LEFT JOIN keeps every row from the left table; missing matches on the right come back as NULL.',
      },
      {
        id: 'q2',
        subjectId: 'sql',
        chapterId: 'sql-2',
        question: 'A foreign key is used to…',
        options: [
          'Encrypt a column',
          'Link a column to the primary key of another table',
          'Sort results automatically',
          'Rename a table',
        ],
        correctIndex: 1,
        explanation:
          'Foreign keys enforce relationships: values in one table must reference valid rows (usually primary keys) in another.',
      },
      {
        id: 'q3',
        subjectId: 'sql',
        chapterId: 'sql-2',
        question: 'INNER JOIN returns…',
        options: [
          'Only rows with matches in both tables',
          'All rows from both tables always',
          'Only NULL rows',
          'One random row per table',
        ],
        correctIndex: 0,
        explanation:
          'INNER JOIN keeps only the rows where the join condition matches in both tables.',
      },
    ],
    essays: [
      {
        id: 'e1',
        subjectId: 'sql',
        chapterId: 'sql-2',
        prompt:
          'A "customers" table and an "orders" table exist. Write the query shape you would use to list all customers and their order totals, including customers with no orders, and explain your join choice.',
        keyPoints: [
          'LEFT JOIN from customers to orders',
          'Aggregate with SUM on order amount',
          'GROUP BY customer',
          'Explains why LEFT JOIN keeps customers without orders',
        ],
        modelAnswer:
          'SELECT c.name, SUM(o.amount) FROM customers c LEFT JOIN orders o ON o.customer_id = c.id GROUP BY c.name. A LEFT JOIN is needed because an INNER JOIN would drop customers who have never ordered, and the requirement says to include them; their total would show as NULL (or 0 with COALESCE).',
      },
    ],
  },
  {
    id: 'quiz-se-1',
    subjectId: 'se',
    chapterId: 'se-1',
    title: 'Chapter 1: Software Development Life Cycle',
    mcqs: [
      {
        id: 'q1',
        subjectId: 'se',
        chapterId: 'se-1',
        question: 'Which SDLC model requires each phase to be fully completed before the next begins?',
        options: ['Agile', 'Waterfall', 'Scrum', 'Kanban'],
        correctIndex: 1,
        explanation:
          'Waterfall is sequential: requirements, design, implementation, testing and deployment happen in strict order.',
      },
      {
        id: 'q2',
        subjectId: 'se',
        chapterId: 'se-1',
        question: 'The main benefit of iterative models like Agile is…',
        options: [
          'No documentation is ever needed',
          'Frequent delivery of working software and fast feedback',
          'Testing happens only at the very end',
          'Requirements can never change',
        ],
        correctIndex: 1,
        explanation:
          'Agile ships small increments often, so feedback arrives early and requirements can evolve.',
      },
    ],
    essays: [
      {
        id: 'e1',
        subjectId: 'se',
        chapterId: 'se-1',
        prompt:
          'Compare Waterfall and Agile. Describe one project type where Waterfall is actually the better choice and justify it.',
        keyPoints: [
          'Waterfall is sequential and document-driven',
          'Agile is iterative and feedback-driven',
          'Waterfall suits fixed, well-understood, regulated projects',
        ],
        modelAnswer:
          'Waterfall fixes requirements up front and completes phases in order; Agile delivers in short iterations and embraces change. Waterfall fits projects with stable, contractual requirements — e.g. a safety-critical embedded system with regulator-approved specifications — because the low change rate removes Agile’s main advantage while its rigor and documentation become strengths.',
      },
    ],
  },
  {
    id: 'quiz-rdd-1',
    subjectId: 'rdd',
    chapterId: 'rdd-1',
    title: 'Chapter 1: Git & Version Control',
    mcqs: [
      {
        id: 'q1',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: 'What does `git branch` create?',
        options: [
          'A copy of the repository on GitHub',
          'An independent line of development',
          'A new remote',
          'A backup of deleted files',
        ],
        correctIndex: 1,
        explanation:
          'Branches let you develop features or fixes in isolation, then merge them back when ready.',
      },
      {
        id: 'q2',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        question: 'A merge conflict happens when…',
        options: [
          'Two branches change the same lines and Git cannot auto-merge',
          'The internet disconnects',
          'You commit too often',
          'A file is too large',
        ],
        correctIndex: 0,
        explanation:
          'Git asks you to resolve conflicts manually when competing changes overlap on the same lines.',
      },
    ],
    essays: [
      {
        id: 'e1',
        subjectId: 'rdd',
        chapterId: 'rdd-1',
        prompt:
          'Describe the feature-branch workflow from creating a branch to getting code into main. Mention pull requests.',
        keyPoints: [
          'Create a branch per feature',
          'Commit and push to that branch',
          'Open a pull request for review',
          'Merge after approval, delete the branch',
        ],
        modelAnswer:
          'You create a branch like feature/login, commit your work there and push it. A pull request proposes merging it into main, teammates review and comment, and once approved (and CI passes) the PR is merged and the feature branch deleted. This keeps main always shippable and gives every change a review trail.',
      },
    ],
  },
];

export const flashcards: Flashcard[] = [
  { id: 'fc-1', subjectId: 'idd', front: 'What is a design system?', back: 'A reusable collection of components, styles and rules that keeps a product’s UI consistent across every screen and team.' },
  { id: 'fc-2', subjectId: 'idd', front: 'Name the 4 core principles of visual hierarchy.', back: 'Size, color/contrast, spacing, and alignment — bigger, bolder, closer and aligned elements read as more important.' },
  { id: 'fc-3', subjectId: 'idd', front: 'Mobile-first means…', back: 'Designing the small-screen layout first, then enhancing upward with breakpoints — not shrinking a desktop design.' },
  { id: 'fc-4', subjectId: 'idd', front: 'Minimum WCAG AA contrast ratio for normal text?', back: '4.5:1 against the background (3:1 for large text).' },
  { id: 'fc-5', subjectId: 'rdd', front: 'What is CI?', back: 'Continuous Integration — every push is automatically built and tested so problems surface within minutes.' },
  { id: 'fc-6', subjectId: 'rdd', front: 'Difference between git merge and git rebase?', back: 'Merge combines branch histories preserving both lines; rebase replays your commits on top of another branch for a linear history.' },
  { id: 'fc-7', subjectId: 'rdd', front: 'What happens in a sprint retrospective?', back: 'The team reflects on the sprint: what went well, what didn’t, and one or two concrete process improvements to try next.' },
  { id: 'fc-8', subjectId: 'rdd', front: 'Blue-green deployment is…', back: 'Running two identical environments and switching traffic from the old (blue) to the new (green) version for instant, low-risk rollback.' },
  { id: 'fc-9', subjectId: 'se', front: 'What does a use case diagram show?', back: 'The system’s functions (use cases) and the actors that interact with them — the who and the what, not the how.' },
  { id: 'fc-10', subjectId: 'se', front: 'Unit test vs integration test?', back: 'A unit test checks one piece in isolation; an integration test verifies that several pieces work together correctly.' },
  { id: 'fc-11', subjectId: 'se', front: 'What is technical debt?', back: 'The future cost caused by choosing a quick, messy solution now instead of a clean one — it accumulates like interest.' },
  { id: 'fc-12', subjectId: 'se', front: 'Coupling vs cohesion?', back: 'Coupling is how dependent modules are on each other (want low); cohesion is how focused one module’s responsibility is (want high).' },
  { id: 'fc-13', subjectId: 'sql', front: 'What makes a key a primary key?', back: 'It uniquely identifies each row, is never NULL, and should never change.' },
  { id: 'fc-14', subjectId: 'sql', front: 'INNER JOIN vs LEFT JOIN in one line', back: 'INNER keeps only matched rows; LEFT keeps all left-table rows with NULLs where the right side has no match.' },
  { id: 'fc-15', subjectId: 'sql', front: 'A table is in 2NF when…', back: 'It is in 1NF and every non-key column depends on the whole primary key, not just part of it.' },
  { id: 'fc-16', subjectId: 'sql', front: 'HAVING vs WHERE?', back: 'WHERE filters rows before grouping; HAVING filters groups after aggregation.' },
  { id: 'fc-17', subjectId: 'sql', front: 'What is a composite key?', back: 'A primary key made of two or more columns that together uniquely identify a row.' },
  { id: 'fc-18', subjectId: 'idd', front: 'What is a breakpoint?', back: 'A screen width at which the layout adapts (e.g. stacking columns on mobile) via media queries.' },
];

export const examBank: ExamQuestion[] = [
  {
    id: 'ex1',
    subjectId: 'idd',
    question: 'Which spacing scale follows the 8px grid system?',
    options: ['5, 15, 25, 35', '8, 16, 24, 40', '10, 30, 50, 70', '1, 2, 3, 4'],
    correctIndex: 1,
    explanation: 'The 8px grid uses multiples of 8 for spacing and sizing.',
  },
  {
    id: 'ex2',
    subjectId: 'idd',
    question: 'Which HTML element is most semantic for page navigation?',
    options: ['<div class="nav">', '<nav>', '<span>', '<section>'],
    correctIndex: 1,
    explanation: '<nav> conveys meaning to browsers and assistive technology.',
  },
  {
    id: 'ex3',
    subjectId: 'idd',
    question: 'Reusing a tested button across all screens is an example of…',
    options: ['Duplication', 'Component reuse', 'Dead code', 'Hardcoding'],
    correctIndex: 1,
    explanation: 'Reusable components guarantee consistency and reduce bugs.',
  },
  {
    id: 'ex4',
    subjectId: 'rdd',
    question: 'In Scrum, who prioritises the product backlog?',
    options: ['The Scrum Master', 'The Product Owner', 'The QA lead', 'Anyone on the team'],
    correctIndex: 1,
    explanation: 'The Product Owner owns and orders the backlog by value.',
  },
  {
    id: 'ex5',
    subjectId: 'rdd',
    question: 'A pull request is primarily used to…',
    options: [
      'Deploy straight to production',
      'Propose and review code before merging',
      'Delete old branches',
      'Rename the repository',
    ],
    correctIndex: 1,
    explanation: 'PRs give teams a review and approval step before code lands on main.',
  },
  {
    id: 'ex6',
    subjectId: 'rdd',
    question: 'Which is a core CI/CD principle?',
    options: [
      'Test only before major releases',
      'Integrate small changes frequently with automated checks',
      'Keep one giant release per year',
      'Manual deployments only',
    ],
    correctIndex: 1,
    explanation: 'Small, frequent, automatically verified integrations catch issues early.',
  },
  {
    id: 'ex7',
    subjectId: 'se',
    question: 'Requirements gathering belongs to which SDLC phase?',
    options: ['Design', 'Analysis', 'Deployment', 'Maintenance'],
    correctIndex: 1,
    explanation: 'Analysis is where stakeholder needs are captured as requirements.',
  },
  {
    id: 'ex8',
    subjectId: 'se',
    question: 'A class diagram shows…',
    options: [
      'The order of user actions over time',
      'Classes, their attributes, methods and relationships',
      'Hardware topology',
      'Database rows',
    ],
    correctIndex: 1,
    explanation: 'Class diagrams are structural: classes, members and associations.',
  },
  {
    id: 'ex9',
    subjectId: 'se',
    question: 'Testing a single function in isolation is called…',
    options: ['End-to-end testing', 'Unit testing', 'Smoke testing', 'UAT'],
    correctIndex: 1,
    explanation: 'Unit tests verify one unit of behaviour independently of the rest.',
  },
  {
    id: 'ex10',
    subjectId: 'sql',
    question: 'Which statement removes all rows but keeps the table structure?',
    options: ['DROP TABLE', 'DELETE FROM table (no WHERE)', 'ALTER TABLE', 'TRUNCATE TABLE'],
    correctIndex: 3,
    explanation: 'TRUNCATE empties the table quickly while preserving its schema.',
  },
  {
    id: 'ex11',
    subjectId: 'sql',
    question: 'Which clause filters groups after aggregation?',
    options: ['WHERE', 'HAVING', 'ORDER BY', 'LIMIT'],
    correctIndex: 1,
    explanation: 'HAVING filters aggregated groups; WHERE filters raw rows first.',
  },
  {
    id: 'ex12',
    subjectId: 'sql',
    question: 'A foreign key must reference…',
    options: [
      'Any random column',
      'A unique key in the referenced table (usually its primary key)',
      'Only text columns',
      'The first row of a table',
    ],
    correctIndex: 1,
    explanation: 'FKs point at a unique/primary key so every reference is valid.',
  },
];

export const recentActivity: RecentActivity[] = [
  { id: 'a1', type: 'quiz', label: 'Quiz completed', subjectId: 'sql', detail: 'Chapter 2: Joins & Relationships — 83%', when: '2 hours ago' },
  { id: 'a2', type: 'flashcards', label: 'Flashcards reviewed', subjectId: 'se', detail: '12 cards — 10 marked as known', when: 'Yesterday' },
  { id: 'a3', type: 'exam', label: 'Exam simulation', subjectId: 'idd', detail: 'Full mock exam — 78% (24:36)', when: '2 days ago' },
  { id: 'a4', type: 'lesson', label: 'Materials studied', subjectId: 'rdd', detail: 'CI/CD Pipelines — lecture notes', when: '3 days ago' },
  { id: 'a5', type: 'quiz', label: 'Quiz completed', subjectId: 'idd', detail: 'Chapter 1: Foundations of Good UI — 92%', when: '4 days ago' },
];

export const weeklyStudyMinutes = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 30 },
  { day: 'Wed', minutes: 65 },
  { day: 'Thu', minutes: 50 },
  { day: 'Fri', minutes: 80 },
  { day: 'Sat', minutes: 25 },
  { day: 'Sun', minutes: 55 },
];

export const scoresByWeek = [
  { week: 'W1', score: 64 },
  { week: 'W2', score: 70 },
  { week: 'W3', score: 68 },
  { week: 'W4', score: 75 },
  { week: 'W5', score: 81 },
  { week: 'W6', score: 84 },
];

export function getSubject(id: string) {
  return subjects.find((s) => s.id === id);
}

export function getChaptersForSubject(id: string) {
  return chapters.filter((c) => c.subjectId === id);
}

export function getChapter(id: string) {
  return chapters.find((c) => c.id === id);
}
