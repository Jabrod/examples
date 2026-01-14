/**
 * 04-search-api.ts - Express API with Jabrod Search
 * 
 * Create a simple REST API for semantic search.
 * 
 * Run: npx tsx scripts/04-search-api.ts
 * Test: curl "http://localhost:3000/search?q=pricing"
 * 
 * Docs: https://docs.jabrod.com/sdk/rag-query
 */

import express from 'express';
import { JabrodClient } from 'jabrod';

const app = express();
const PORT = 3000;

// Initialize Jabrod
const jabrod = new JabrodClient({
    apiKey: process.env.JABROD_API_KEY || 'jb_your_key_here'
});

// Store KB ID (in production, use a proper store)
let kbId: string | null = null;

// Search endpoint
app.get('/search', async (req, res) => {
    const query = req.query.q as string;

    if (!query) {
        return res.status(400).json({ error: 'Query parameter "q" required' });
    }

    if (!kbId) {
        return res.status(503).json({ error: 'KB not initialized. POST /init first' });
    }

    try {
        // Semantic search with Jabrod
        const result = await jabrod.rag
            .queryBuilder()
            .withQuery(query)
            .withKnowledgeBase(kbId)
            .withTopK(5)
            .execute();

        res.json({
            query,
            results: result.chunks.map(chunk => ({
                content: chunk.content,
                score: chunk.score
            })),
            latencyMs: result.latencyMs
        });
    } catch (error) {
        res.status(500).json({ error: 'Search failed' });
    }
});

// Initialize KB with sample data
app.post('/init', async (req, res) => {
    try {
        const kb = await jabrod.kb.create({ name: 'API Demo' });
        kbId = kb.id;

        // Add sample data
        await jabrod.kb.uploadText({
            kbId,
            content: 'Our pricing starts at $29/month for the Pro plan...',
            name: 'pricing.txt'
        });

        await new Promise(r => setTimeout(r, 2000));

        res.json({ message: 'Initialized', kbId });
    } catch (error) {
        res.status(500).json({ error: 'Init failed' });
    }
});

app.listen(PORT, () => {
    console.log(`
🚀 Jabrod Search API running on http://localhost:${PORT}

Endpoints:
  POST /init         - Initialize KB with sample data
  GET  /search?q=... - Search documents

Example:
  curl -X POST http://localhost:${PORT}/init
  curl "http://localhost:${PORT}/search?q=pricing"
  `);
});
