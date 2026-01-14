/**
 * Jabrod Client - Server-side singleton
 * 
 * IMPORTANT: Only import this in server components or API routes.
 * Never expose your API key to the client.
 * 
 * Docs: https://docs.jabrod.com/sdk/installation
 */

import { JabrodClient } from 'jabrod';

// Singleton pattern for serverless environments
const globalForJabrod = globalThis as unknown as {
    jabrod: JabrodClient | undefined;
};

export const jabrod =
    globalForJabrod.jabrod ??
    new JabrodClient({
        apiKey: process.env.JABROD_API_KEY!,
    });

if (process.env.NODE_ENV !== 'production') {
    globalForJabrod.jabrod = jabrod;
}
