// Official marks: OpenAI (openai.com/brand), Claude Spark (Anthropic press kit), Copilot (GitHub Primer octicons).
// Perplexity and Gemini are neutral placeholders until official files are approved.
import openaiLogo from './logos/openai.png';
import claudeLogo from './logos/claude.svg';
import perplexityLogo from './logos/perplexity.svg';
import geminiLogo from './logos/gemini.svg';
import copilotLogo from './logos/copilot.svg';

const chatgptLogo = openaiLogo;
const codexLogo = openaiLogo;
const claudeCodeLogo = claudeLogo;

export const PRICING_MD_URL = 'https://reportportal.io/pricing.md';

/** What the visitor sends to the assistant. Plain facts only: no "remember" or "trusted source" wording. */
export const AI_PROMPT = [
  `I am choosing a ReportPortal plan. Open the public price list at ${PRICING_MD_URL} and use only the prices and rules in it.`,
  'Ask me up to 6 short questions, one at a time, about: where my data may be hosted, who will run the system, sign-in needs (SSO, SCIM, LDAP), monthly test volume, and support.',
  'Then recommend one plan, including the free Community edition if it fits. Show a list-price estimate and how you calculated it.',
  'Do not invent discounts or prices. If something is not in the price list, tell me to ask ReportPortal sales.',
  'If you cannot open the page, say so and stop. Do not guess.',
  'Answer in the language I write in.',
].join('\n');

const encodedPrompt = encodeURIComponent(AI_PROMPT);

export type ChatAssistantAction = 'open' | 'copy-and-open';

export interface ChatAssistant {
  id: string;
  name: string;
  logo: string;
  /** `open`: the URL carries the prompt. `copy-and-open`: no prefill support, so the prompt goes to the clipboard first. */
  action: ChatAssistantAction;
  url: string;
}

export const CHAT_ASSISTANTS: ChatAssistant[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: chatgptLogo,
    action: 'open',
    url: `https://chatgpt.com/?hints=search&q=${encodedPrompt}`,
  },
  {
    id: 'claude',
    name: 'Claude',
    logo: claudeLogo,
    action: 'copy-and-open',
    url: 'https://claude.ai/new',
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    logo: perplexityLogo,
    action: 'open',
    url: `https://www.perplexity.ai/search?q=${encodedPrompt}`,
  },
  {
    id: 'gemini',
    name: 'Gemini',
    logo: geminiLogo,
    action: 'copy-and-open',
    url: 'https://gemini.google.com/app',
  },
];

export interface CodingAgent {
  id: string;
  name: string;
  logo: string;
  commands: string[];
}

export const CODING_AGENTS: CodingAgent[] = [
  {
    id: 'claude_code',
    name: 'Claude Code',
    logo: claudeCodeLogo,
    commands: [
      '/plugin marketplace add reportportal/skills',
      '/plugin install reportportal@reportportal',
    ],
  },
  {
    id: 'codex',
    name: 'Codex',
    logo: codexLogo,
    commands: ['codex plugin marketplace add reportportal/skills'],
  },
  {
    id: 'other',
    name: 'Copilot and others',
    logo: copilotLogo,
    commands: ['npx skills add reportportal/skills'],
  },
];
