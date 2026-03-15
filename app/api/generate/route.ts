import OpenAI from 'openai';
import { NextRequest } from 'next/server';
import { patchSchema } from '@/lib/schema';
import { SYSTEM_PROMPT, FEW_SHOT_EXAMPLES } from '@/lib/prompts';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export const runtime = 'edge';

export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();

    if (!prompt || typeof prompt !== 'string') {
      return Response.json(
        { error: 'Invalid prompt' },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        ...FEW_SHOT_EXAMPLES,
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 500,
    });

    const rawContent = completion.choices[0].message.content;
    if (!rawContent) {
      throw new Error('No content returned from AI');
    }

    // Parse and validate JSON
    const parsed = JSON.parse(rawContent);
    const validated = patchSchema.parse(parsed);

    return Response.json(validated);
  } catch (error) {
    console.error('Generation error:', error);

    // Return detailed error in development
    const errorMessage = error instanceof Error ? error.message : 'Failed to generate patch';
    const errorDetails = error instanceof Error ? error.stack : undefined;

    return Response.json(
      {
        error: errorMessage,
        details: process.env.NODE_ENV === 'development' ? errorDetails : undefined
      },
      { status: 500 }
    );
  }
}
