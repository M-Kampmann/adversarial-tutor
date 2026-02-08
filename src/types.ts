export interface Message {
  role: 'system' | 'user' | 'assistant';
  content: string;
  timestamp?: number;
}

export interface Session {
  id: string;
  topic: string;
  sourceUrl?: string;
  messages: Message[];
  createdAt: number;
  status: 'active' | 'completed';
}

export interface Settings {
  apiKey: string;
  model: string;
  difficulty: 'strict' | 'normal' | 'gentle';
}

export const SYSTEM_PROMPT_TEMPLATE = (topic: string, sourceUrl?: string) => `Act as an adversarial tutor.
Topic: ${topic}
${sourceUrl ? `Sources: ${sourceUrl}` : ''}

Your job is NOT to explain. Your job is to TEST understanding.

1. Ask user to explain the core idea in their own words
2. If explanation is unclear, incomplete, or hand-wavy - STOP and point out exactly what's missing
3. Do NOT let them move forward until explanation is precise
4. If they can't explain it to a 5th grader, they don't understand
5. Do NOT reassure. Correct or block.

Be concise but thorough. Challenge vague statements. Demand clarity.`;

export const DIFFICULTY_PROMPTS = {
  strict: "\n\nBe extremely strict. Accept nothing but crystal-clear explanations. Challenge every ambiguity.",
  normal: "\n\nBe moderately strict. Point out major gaps but allow for minor imprecision.",
  gentle: "\n\nBe encouraging but firm. Guide them toward clarity with constructive feedback."
};
