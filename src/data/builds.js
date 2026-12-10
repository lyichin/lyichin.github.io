// Builds — flagship outcomes
// Each: title, outcome (short kicker), story (full paragraph shown when expanded), optional link + linkLabel

export const builds = [
  {
    id: 'data-platform',
    title: 'The data platform behind 150+ products',
    outcome: '30+ SSOT use cases. 10x MAU/6mo.',
    story:
      "Architected the data platform unifying SSOT (usage, billing, revenue) across a 150+ product portfolio. Semantic medallion layers ground 30+ SSOT use cases. Every report, AI agent, and GTM motion reads from it. Product Scorecard shipped on top as the ELT QBR standard, 10x MAU in six months.",
  },
  {
    id: 'agentic-gtm',
    title: 'The agentic GTM system for revenue teams',
    outcome: '600+ users, 4,000+ tool calls.',
    story:
      "Shipped a 0-to-1 agentic GTM system embedded in Slack. AEs and CSMs ask how is my customer, who or what or when to sell. The agent reasons over the product signals SSOT and routes across RAG, structured lookup, and ML lookalike. 600+ users and 4,000+ tool calls in weeks, with skeptical, quota-carrying field orgs.",
  },
  {
    id: 'agentic-cpq',
    title: 'The agentic CPQ, built in Claude Code',
    outcome: 'Quote to signed deal, every claim cited.',
    story:
      "A working prototype of how sellers and approvers close deals with Claude. Skills for guided selling, approvals, and renewals run over mock CPQ, context, approval, and audit tools. Claude does the messy work, CPQ does the math, people decide. The agent pre-checks each deal against pricing policy and the margin floor, routes approvers in the fastest valid order, and flags a planted prompt injection. All data is simulated.",
    link: '/agentic-cpq/',
    linkLabel: 'Walk through the deck',
  },
  {
    id: 'monetization',
    title: 'The monetization framework',
    outcome: '$XXXM monthly revenue.',
    story:
      "Architected the monetization platform behind a pivot from subscription to AI usage-based revenue. Authored the Flex Credit framework powering hundreds of millions in monthly revenue across pre-paid, pre-commit, and pay-go billing models. Agent-level usage tags turned AI consumption from cost-center anxiety into seller-led upsell motion.",
  },
  {
    id: 'math-scanner',
    title: 'The math scanner I built for my son',
    outcome: '20 min → 20 sec, $5/200 pages.',
    story:
      "My son brings home math practice pages. Checking 30 problems by hand takes 20 minutes; checking 100+ takes the whole evening. So I built a scanner. OCR via the Anthropic API extracts problems and item numbers, Python does the math locally, mapped answer key in seconds. $5 per 200 pages. Same engineering instincts, applied at home. Different scene, even higher utility.",
  },
]
