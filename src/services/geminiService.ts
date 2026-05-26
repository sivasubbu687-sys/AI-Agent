import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = import.meta.env.VITE_GOOGLE_API_KEY;

if (!apiKey) {
  console.warn(
    'Warning: VITE_GOOGLE_API_KEY is not set in .env.local. Chat functionality will not work. Please add your Google Gemini API key.'
  );
}

const client = new GoogleGenerativeAI(apiKey || '');

export interface GeminiMessage {
  role: 'user' | 'model';
  content: string;
}

export class GeminiService {
  private model = client.getGenerativeModel({ model: 'gemini-2.5-flash' });
  private conversationHistory: GeminiMessage[] = [];

  async sendMessage(userMessage: string): Promise<string> {
    try {
      if (!apiKey) {
        throw new Error(
          'API key not configured. Please set VITE_GOOGLE_API_KEY in .env.local'
        );
      }

      // Add user message to history
      this.conversationHistory.push({
        role: 'user',
        content: userMessage,
      });

      // Create chat with history
      const chat = this.model.startChat({
        history: this.conversationHistory.map((msg) => ({
          role: msg.role,
          parts: [{ text: msg.content }],
        })),
      });

      // Send message and get response
      const result = await chat.sendMessage(userMessage);
      const response = await result.response;
      const assistantMessage = response.text();

      // Add assistant response to history
      this.conversationHistory.push({
        role: 'model',
        content: assistantMessage,
      });

      return assistantMessage;
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : 'Unknown error occurred';
      console.error('Gemini API Error:', errorMessage);
      throw new Error(`Failed to get response from Gemini: ${errorMessage}`);
    }
  }

  clearHistory(): void {
    this.conversationHistory = [];
  }

  getHistory(): GeminiMessage[] {
    return [...this.conversationHistory];
  }
}

export const geminiService = new GeminiService();
