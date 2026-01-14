/**
 * Chat API Route - RAG chat with Jabrod
 * 
 * POST /api/chat
 * Body: { message: string, kbId: string }
 * 
 * Docs: https://docs.jabrod.com/sdk/rag-chat
 */

import { NextRequest, NextResponse } from 'next/server';
import { jabrod } from '@/lib/jabrod';

export async function POST(req: NextRequest) {
    try {
        const { message, kbId } = await req.json();

        if (!message || !kbId) {
            return NextResponse.json(
                { error: 'Missing message or kbId' },
                { status: 400 }
            );
        }

        // RAG Chat with Jabrod
        // Docs: https://docs.jabrod.com/sdk/rag-chat
        const result = await jabrod.rag
            .chatBuilder()
            .withMessage(message)
            .withKnowledgeBase(kbId)
            // Uses Jabrod's free default model
            .withSystemPrompt('You are a helpful HR assistant. Answer questions about company policies based on the provided documents. Be concise and accurate.')
            .withTopK(5)
            .execute();

        return NextResponse.json({
            message: result.message,
            sources: result.sources.length,
            model: result.model
        });

    } catch (error) {
        console.error('Chat error:', error);
        return NextResponse.json(
            { error: 'Failed to process chat' },
            { status: 500 }
        );
    }
}
