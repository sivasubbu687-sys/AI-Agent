import { createAgent } from 'langchain';
import { tool } from '@langchain/core/tools';
import { ChatGoogleGenerativeAI } from '@langchain/google-genai';

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

const geminiAgentModel = new ChatGoogleGenerativeAI({
  apiKey: apiKey || '',
  model: 'gemini-2.5-flash',
  temperature: 0.2,
});

const calculatorTool = tool(
  async (input: string) => {
    const expression = input.trim();
    if (!/^[0-9+\-*/^().\s]+$/.test(expression)) {
      return 'Calculator only supports numbers, whitespace, parentheses, and operators + - * / ^.';
    }

    const normalized = expression.replace(/\^/g, '**');

    try {
      // eslint-disable-next-line no-new-func
      const value = Function(`"use strict"; return (${normalized})`)();
      if (typeof value === 'number' && Number.isFinite(value)) {
        return String(value);
      }
      return 'Unable to calculate that expression.';
    } catch {
      return 'Invalid math expression. Please use a valid arithmetic formula.';
    }
  },
  {
    name: 'calculator',
    description:
      'Perform simple arithmetic and numeric calculations using +, -, *, /, ^, and parentheses.',
  }
);

const currentTimeTool = tool(
  async () => {
    return `Current local date and time: ${new Date().toLocaleString()}`;
  },
  {
    name: 'current_time',
    description: 'Get the current local date and time for the user.',
  }
);

const quickSearchTool = tool(
  async (input: string) => {
    const question = input.toLowerCase();

    if (question.includes('react')) {
      return 'React is a JavaScript library for building composable user interfaces with components, props, and state.';
    }

    if (question.includes('typescript')) {
      return 'TypeScript is a typed superset of JavaScript that adds compile-time type checking and modern syntax while compiling down to plain JavaScript.';
    }

    if (question.includes('vite')) {
      return 'Vite is a fast build tool that provides an optimized development experience with native ES modules and hot module replacement.';
    }

    if (question.includes('css')) {
      return 'CSS is the styling language for the web used to define layout, colors, spacing, and responsive design for HTML content.';
    }

    return 'I do not have live web access, but I can help answer general frontend development questions from my built-in knowledge.';
  },
  {
    name: 'quick_search',
    description:
      'Answer brief web development questions from an offline knowledge base when live web access is unavailable.',
  }
);

const agent = createAgent({
  name: 'GeminiAgent',
  description:
    'A LangChain-based AI agent for chat, math, quick knowledge lookup, and the current time.',
  model: geminiAgentModel,
  tools: [calculatorTool, currentTimeTool, quickSearchTool],
});

export async function runAgent(userInput: string): Promise<string> {
  if (!apiKey) {
    throw new Error(
      'API key not configured. Please set VITE_GOOGLE_API_KEY in .env.local.'
    );
  }

  const result = await agent.invoke({
    messages: [{ role: 'human', content: userInput }],
  });

  const maybeMessages = (result as any)?.messages ?? [];
  const lastMessage = Array.isArray(maybeMessages)
    ? maybeMessages[maybeMessages.length - 1]
    : undefined;

  if (lastMessage?.content) {
    return lastMessage.content;
  }

  if (typeof result === 'string') {
    return result;
  }

  return JSON.stringify(result, null, 2);
}
