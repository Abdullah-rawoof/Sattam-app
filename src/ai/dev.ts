'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/form-filling-assistant.ts';
import '@/ai/flows/interactive-qa-flow.ts';
import '@/ai/flows/law-explainer-flow.ts';
import '@/ai/flows/legal-guide-flow.ts';
import '@/ai/flows/advocate-signup-flow.ts';
