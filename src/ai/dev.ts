'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/form-filling-assistant.ts';
import '@/ai/flows/interactive-qa-flow.ts';
import '@/ai/flows/legal-ai-assistant-flow.ts';
import '@/ai/flows/advocate-signup-flow.ts';
