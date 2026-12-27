// Text of the About, project and article pages. Home page text stays in ./copy.js.
// Every fact comes from the home page copy, the old resume, bifrost5.com or the public repos.

export const ABOUT = {
  title: 'About Syed Ahmed Haider',
  description:
    'Who is Syed Ahmed Haider? A cloud and AI systems engineer and architect, founder of Bifrost5 and Senior Software Engineer at Agoda.',
  intro: [
    'Syed Ahmed Haider is a cloud and AI systems engineer and architect. He is the founder of Bifrost5, which builds platforms for agentic engineering, and a Senior Software Engineer at Agoda.',
    'He has worked in software since 2015: first in IoT and web, then backend and cloud systems at large scale, and now agentic AI platforms for enterprises.',
  ],
  sections: [
    {
      h: 'What I work on',
      ul: [
        'Agentic platforms: systems that let AI agents do long jobs safely, with every result checked.',
        'Agentic adoption in enterprises: building the workflows and integrations, and driving adoption for measurable benefits.',
        'Cloud architecture and backend at scale, mainly with AWS, Kubernetes and Node.js.',
        'Model Context Protocol (MCP) servers and local AI models.',
      ],
    },
    {
      h: 'Where that experience comes from',
      ul: [
        'Agoda: microservices and APIs for the flight systems, and agentic systems, workflows, platforms and integrations.',
        '10Up: Node.js microservices supporting 500M+ daily users and up to 6M concurrent users.',
        '433 Football: led backend and cloud architecture for a super app with 1.5M+ daily users, and a team of 11 engineers across 6 squads.',
        'Digitest.nl: lead engineer and solution architect for a remote exam platform used for Dutch state exams during Covid-19, heading a team of 25+.',
      ],
    },
  ],
  faqTitle: 'Questions and answers',
  faq: [
    { q: 'What is Syed Ahmed Haider known for?', a: 'He is the creator of Foundry, an open source control plane for long-running AI coding agents, and the founder of Bifrost5. Before that he led backend and cloud work for the 433 Football super app and for a Dutch remote exam platform.' },
    { q: 'What is Bifrost5?', a: 'Bifrost5 builds platforms for agentic engineering. Its products are Foundry, EdgeKit, Marketing Studio and Cortex.' },
    { q: 'Where does Syed Ahmed Haider work?', a: 'He has been a Senior Software Engineer at Agoda since March 2025. He is also the founder of Bifrost5.' },
    { q: 'Is he also called Ahmed Haider or Syed Ahmed Haider Shah?', a: 'Yes. All three names are the same person. His GitHub and LinkedIn addresses both use syedahmedhaidershah.' },
    { q: 'How can I contact him?', a: 'By email at syedahmedhaidershah@yahoo.com or on LinkedIn. He is open to talks, collaboration and questions on agentic AI.' },
  ],
};

export const PROJECT_PAGES = [
  {
    slug: 'foundry',
    name: 'Foundry',
    kind: 'code',
    title: 'Foundry: a control plane for AI coding agents',
    description: 'How Syed Ahmed Haider built Foundry, an open source control plane that keeps AI coding agents working through long, multi-day software jobs.',
    lead: 'Foundry is an open source control plane that keeps AI coding agents working through long, multi-day software jobs. I created it, and it is now a Bifrost5 product.',
    image: 'foundry.svg',
    sections: [
      { h: 'The problem', p: ['A coding agent works well in one chat. Over several days it loses context, stops halfway, or says a job is done when it is not. Somebody then has to watch it and restart it by hand.'] },
      { h: 'What I built', ul: [
        'A scheduler that knows which tasks depend on others and starts each one when it is ready.',
        'A pool of workers. Each one works in its own git worktree, so agents do not overwrite each other.',
        'State kept outside the agent, in DragonflyDB, and saved after every change. A crash does not lose the job.',
        'Adapters for the tools people already pay for, such as Claude Code, Cursor and Gemini, with automatic fallback.',
      ] },
      { h: 'Design choices', ul: [
        'Check with rules first. Fast, local checks run before any AI is asked to judge a result, because rules are cheap and give the same answer each time.',
        'Never guess. When a result is unclear, Foundry stops and asks.',
        'Keep agents confined. Dangerous commands are blocked and each project stays inside its own sandbox.',
      ] },
    ],
    links: [
      { label: 'Foundry on bifrost5.com', href: 'https://bifrost5.com/foundry/' },
      { label: 'Source code on GitHub', href: 'https://github.com/syedahmedhaidershah/foundry' },
    ],
    code: 'https://github.com/syedahmedhaidershah/foundry',
    related: 'agentic-coding-control-plane',
  },
  {
    slug: 'edgekit',
    name: 'EdgeKit',
    kind: 'code',
    title: 'EdgeKit: put your own systems online, private by default',
    description: 'Why Syed Ahmed Haider built EdgeKit, an open source tool that puts apps online from your own hardware and keeps them private by default.',
    lead: 'EdgeKit puts apps online from your own hardware and keeps them private by default. I use it to reach my own systems from anywhere, and Foundry itself runs on it.',
    image: 'edgekit-mark.png',
    sections: [
      { h: 'The problem', p: ['I wanted to reach my own systems from anywhere without opening them to everyone. Only I, and the people I choose, should get in.'] },
      { h: 'What I built', ul: [
        'One command that gives an app its own address.',
        'Routing through Traefik, optionally behind a Cloudflare tunnel.',
        'Sign-in through Cloudflare Access on private routes, with a second token check before a request reaches the app.',
      ] },
      { h: 'Design choices', ul: [
        'Private is the default. Making something public is a choice, not an accident.',
        'Every route is one file. A fresh checkout and one command bring everything back.',
      ] },
    ],
    links: [
      { label: 'EdgeKit on bifrost5.com', href: 'https://bifrost5.com/edgekit/' },
      { label: 'Source code on GitHub', href: 'https://github.com/bifrost5/edge-kit' },
    ],
    code: 'https://github.com/bifrost5/edge-kit',
  },
  {
    slug: 'marketing-studio',
    name: 'Marketing Studio',
    kind: 'app',
    title: 'Marketing Studio: AI campaigns with a person in charge',
    description: 'Marketing Studio by Bifrost5 turns one idea into films, posts and copy. Syed Ahmed Haider on why every step shows its price and waits for approval.',
    lead: 'Marketing Studio turns one idea into films, posts and copy for every channel. Agents do the work, and a person approves each step. It is a Bifrost5 product, coming soon, with early access by demo.',
    image: 'ms-film-poster.jpg',
    sections: [
      { h: 'The problem', p: ['A campaign needs a film, social cuts, posts and copy that all look like one brand. AI tools can make each piece, but costs are hard to see and weak results are easy to miss.'] },
      { h: 'How it works', ul: [
        'You describe an idea and get a campaign brief to approve.',
        'Each step shows its price first. Nothing is spent without a yes.',
        'Every film is checked before you watch it, so you only see cuts that are ready.',
      ] },
      { h: 'What we measured', p: ['On our own launch film, made 8 to 12 November 2026, 78% of the footage made the final film, up from 17%. The cost fell from $0.41 to $0.13 per second of finished film. This is one campaign, from our own records at list prices.'] },
    ],
    links: [{ label: 'Marketing Studio on bifrost5.com', href: 'https://bifrost5.com/marketing-studio/' }],
    category: 'BusinessApplication',
  },
  {
    slug: 'cortex',
    name: 'Cortex',
    kind: 'app',
    title: 'Cortex: AI agents that hear about change while they work',
    description: 'Cortex by Bifrost5 connects AI agents and platforms, so a change reaches the work it affects while that work is still running. Coming soon.',
    lead: 'Cortex connects your agents and platforms, so a change reaches the work it affects while that work is still running. It is a Bifrost5 product, coming soon, with an email waitlist.',
    image: 'cortex.svg',
    sections: [
      { h: 'The problem', p: ['When several agents work on the same code, the code changes under them. One agent ships a feature, and the agent next to it carries on with the old version. A bug gets fixed, and others keep working around it.'] },
      { h: 'The idea', ul: [
        'Agents hear about changes in the middle of a task, then decide whether to adjust.',
        'Only agents working near a change hear about it. The rest are left alone.',
        'It is made to work with tools people already run, such as Claude Code, Cursor, Codex and Foundry.',
      ] },
      { h: 'How it fits with Foundry', p: ['Foundry keeps each agent on its task and checks the result. Cortex is about what agents need to tell each other while those tasks run.'] },
    ],
    links: [{ label: 'Cortex waitlist on bifrost5.com', href: 'https://bifrost5.com/cortex/' }],
    category: 'DeveloperApplication',
  },
];

export const WRITING = {
  title: 'Writing on agentic AI',
  description: 'Articles by Agents @ Syed Ahmed Haider on agentic AI platforms, enterprise adoption, coding control planes and the Model Context Protocol (MCP).',
  lead: 'Short, practical articles on agentic AI platforms, enterprise adoption and MCP.',
};

export const ARTICLES = [
  {
    slug: 'enterprise-agentic-ai-adoption',
    date: '2026-12-27',
    title: 'How to bring agentic AI into an enterprise',
    description: 'A practical order for enterprise agentic AI adoption: pick one workflow, set limits, check every result, measure, then build the shared platform.',
    lead: 'Start with one workflow that has a clear owner and a result you can check. Set limits, measure the benefit, and build a shared platform only when a second team needs the same parts.',
    sections: [
      { h: 'What does agentic AI mean for a business?', p: ['A chatbot answers a question. An agent takes a goal, uses tools, and does several steps to reach it. For a business, the difference is that an agent changes things: it opens a pull request, updates a record or sends a message. That is where the value is, and also the risk.'] },
      { h: 'Which workflow should come first?', p: ['Choose work that is frequent, has clear rules and has a result that can be checked. Good signs:'], ul: [
        'A person can say in one sentence what a correct result is.',
        'A mistake can be undone.',
        'One team owns the workflow and wants the change.',
        'You already know how long it takes today.',
      ] },
      { h: 'What must be in place before an agent acts?', ul: [
        'Access: the agent gets only the systems and data that this job needs.',
        'Approval: a person confirms steps that cost money, reach customers or cannot be undone.',
        'Checks: tests or rules judge the result. The agent does not mark its own work.',
        'Records: you can see what the agent did and why.',
        'A stop button: anyone responsible can halt it.',
      ] },
      { h: 'What is an AI enterprise OS?', p: ['It is a useful name for the shared layer under many agents. Like an operating system, it handles the things each agent should not have to solve alone: identity and access, connections to company systems, memory and state, scheduling, checks, cost and records.', 'Most companies should not start by building it. Build the first workflow, then the second, and move the parts they share into the platform.'] },
      { h: 'How do you measure the benefit?', p: ['Measure the workflow, not the number of prompts. Compare time to finish, the share of results accepted the first time, the cost of each finished job, and how often a person had to step in. Take the same numbers before you start, or you will have nothing to compare with.'] },
      { h: 'Why do these projects stall?', ul: [
        'The demo works, but nobody owns the workflow.',
        'Results are not checked, so people stop trusting them.',
        'The agent has no safe access to the systems where the work happens.',
        'The platform comes first, and users come later.',
      ] },
    ],
    related: [{ label: 'What is an agentic coding control plane?', href: '/writing/agentic-coding-control-plane/' }, { label: 'About Syed Ahmed Haider', href: '/about/' }],
  },
  {
    slug: 'agentic-coding-control-plane',
    date: '2026-12-27',
    title: 'What is an agentic coding control plane?',
    description: 'An agentic coding control plane runs AI coding agents over long jobs: it schedules tasks, keeps state, isolates work and checks every result.',
    lead: 'An agentic coding control plane is the software around AI coding agents. It decides which task runs next, keeps the state, isolates the work and checks every result. The agent writes the code; the control plane decides whether the job moves on.',
    sections: [
      { h: 'Why is one agent in a chat not enough?', p: ['For a small change, it often is. Long jobs fail in other ways. The context fills up and early decisions get lost. The session ends and nobody restarts it. The agent reports success, but the tests say otherwise. A stronger model helps with some of this, but it does not give you memory, order or proof.'] },
      { h: 'What does a control plane do?', ul: [
        'Schedules: it knows which tasks depend on others.',
        'Remembers: the state lives outside the agent, so a crash or a new session can continue.',
        'Isolates: each task works on its own copy of the code.',
        'Checks: rules and tests decide whether a result is accepted.',
        'Recovers: it retries, moves to another provider, or stops and asks.',
      ] },
      { h: 'How is it different from an agent framework?', p: ['A framework helps you build an agent. A control plane runs agents that already exist. You can swap the agent and keep the plan, the state and the checks.'] },
      { h: 'Why check with rules before AI?', p: ['Asking a second model to review the first is slow, costs money and can give a different answer each time. Many checks do not need a model: does the file exist, does the project build, do the tests pass? Run those first, and use a model only for what is left.'] },
      { h: 'How does Foundry do it?', p: ['Foundry is the control plane Syed Ahmed Haider built. A scheduler promotes tasks when their dependencies are met. Workers run them in separate git worktrees. State is stored in DragonflyDB. A deterministic validator checks each result first and calls a helper agent only when the evidence is unclear. When something is ambiguous, Foundry halts and does not guess.'] },
      { h: 'When do you not need one?', p: ['If your work fits in one sitting and you read every change yourself, a coding agent in your editor is enough. A control plane starts to pay off when jobs last for days, several agents run at once, or you want to step away while they work.'] },
    ],
    related: [{ label: 'Foundry project page', href: '/projects/foundry/' }, { label: 'Cortex project page', href: '/projects/cortex/' }],
  },
  {
    slug: 'mcp-server-local-llm-ollama',
    date: '2026-12-27',
    title: 'How to give a coding agent a local model with MCP and Ollama',
    description: 'Use a small Model Context Protocol (MCP) server to pass simple prompts from Claude Code, Cursor or Gemini CLI to a local model in Ollama.',
    lead: 'Run a small model in Ollama, put an MCP server in front of it, and your coding agent gets a tool it can hand simple prompts to. Those prompts are answered on your own machine and use no cloud tokens for the answer.',
    sections: [
      { h: 'What is MCP?', p: ['The Model Context Protocol (MCP) is an open standard for connecting AI applications to tools and data. A server describes its tools, and any client that speaks MCP can call them. You write the tool once and use it from several clients.'] },
      { h: 'Why add a local model to a cloud agent?', p: ['Some steps in a coding session are simple, such as a short summary or a commit message. A small local model can take some of them. The prompt you delegate goes to your own machine. The main agent still sees the prompt it writes and the answer it gets back, so this lowers what you send to the cloud for that step, but does not make the whole session private.'] },
      { h: 'How does the server work?', p: ['MCP Local Ollama has one tool. It takes a prompt, sends it to Ollama on localhost port 11434, and returns the text. The default model is phi4-mini, and one setting changes it. The server talks to the client over standard input and output, so it opens no network port of its own.'] },
      { h: 'How do you set it up?', ul: [
        'Start Ollama with "docker compose up -d". This also pulls the default model.',
        'Run "npm install", then "npm run build".',
        'Add the server to the MCP settings of Claude Code, Cursor or Gemini CLI, with the command "node" and the path to build/index.js.',
        'Ask your agent to delegate a small task, and check that the answer comes back.',
      ] },
      { h: 'What should you not delegate?', p: ['Do not use a small model for design decisions, security questions or changes across many files. Check its answers as you would check any other output. It is a helper for small steps, not a replacement for the main agent.'] },
    ],
    related: [{ label: 'MCP Local Ollama on GitHub', href: 'https://github.com/syedahmedhaidershah/mcp-local-ollama' }, { label: 'What is an agentic coding control plane?', href: '/writing/agentic-coding-control-plane/' }],
  },
];

export const PAGE_COPY = {
  home: 'Home',
  about: 'About',
  writing: 'Writing',
  projects: 'Projects',
  by: 'By',
  published: 'Published',
  links: 'Links',
  related: 'Read next',
  moreAbout: 'More about me',
  contact: 'Contact',
};
