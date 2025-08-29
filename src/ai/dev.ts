import { config } from 'dotenv';
config();

import '@/ai/flows/assess-warranty-claim-merit.ts';
import '@/ai/flows/summarize-e20-claims.ts';
import '@/ai/flows/check-vehicle-compatibility.ts';
import '@/ai/flows/check-plate-compatibility.ts';
