import { llmsFull, textResponse } from '@/lib/seo/llms';

export const dynamic = 'force-static';

export const GET = () => textResponse(llmsFull());
