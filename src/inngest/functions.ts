// src/inngest/functions.ts
import { inngest } from "./client";
import { createOpenRouter } from '@openrouter/ai-sdk-provider';
import { generateText } from 'ai';
import { createGoogle } from '@ai-sdk/google';
import { createOpenAI } from '@ai-sdk/openai';
import { createAnthropic } from '@ai-sdk/anthropic';

const openrouter = createOpenRouter();
const openai = createOpenAI();
const anthropic = createAnthropic();
const google = createGoogle();

export const execute = inngest.createFunction(
  { id: "execute-ai", triggers: { event: "execute/ai" } },
  async ({ event, step }) => {
    const { steps: openrouterSteps } = await step.ai.wrap(
      "openrouter-generate-text",
      generateText, 
      {
        model: openrouter.chat('nvidia/nemotron-3-ultra-550b-a55b:free'),
        system: "You are a helpful assistant",
        prompt: 'What are IITs?',
      }
    );

    const { steps: openaiSteps } = await step.ai.wrap(
      "openai-generate-text",
      generateText, 
      {
        model: openai("gpt-6.2-astra"),
        system: "You are a helpful assistant",
        prompt: 'What are IITs?',
      }
    );

    const { steps: anthropicSteps } = await step.ai.wrap(
      "anthropic-generate-text",
      generateText, 
      {
        model: anthropic("claude-fable-5"),
        system: "You are a helpful assistant",
        prompt: 'What are IITs?',
      }
    );

    const { steps: googleSteps } = await step.ai.wrap(
      "google-generate-text",
      generateText, 
      {
        model: google("gemini-4-neon"),
        system: "You are a helpful assistant",
        prompt: 'What are IITs?',
      }
    );

    return {
      openrouterSteps,
      openaiSteps,
      anthropicSteps,
      googleSteps,
    };
  },
);