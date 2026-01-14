/**
 * 05-chat-cli.ts - Terminal Chat with Jabrod
 * 
 * Interactive CLI chat using RAG.
 * 
 * Run: npx tsx scripts/05-chat-cli.ts
 * Docs: https://docs.jabrod.com/sdk/rag-chat
 */

import * as readline from 'readline';
import { JabrodClient } from 'jabrod';

const jabrod = new JabrodClient({
    apiKey: process.env.JABROD_API_KEY || 'jb_your_key_here'
});

let kbId: string;

async function setup() {
    console.log('🤖 Jabrod CLI Chat\n');
    console.log('Setting up knowledge base...');

    const kb = await jabrod.kb.create({
        name: 'CLI Chat Demo',
        description: 'For terminal chat'
    });
    kbId = kb.id;

    // Add some knowledge
    await jabrod.kb.uploadText({
        kbId,
        content: `
      Company FAQ:
      - We offer 24/7 support
      - Refunds within 30 days
      - Free tier includes 1000 API calls
      - Pro plan is $29/month
      - Enterprise: contact sales
    `,
        name: 'faq.txt'
    });

    await new Promise(r => setTimeout(r, 2000));
    console.log('✅ Ready! Type your questions (or "exit" to quit)\n');
}

async function chat(message: string): Promise<string> {
    const result = await jabrod.rag
        .chatBuilder()
        .withMessage(message)
        .withKnowledgeBase(kbId)
        // Uses Jabrod's free default model
        .withSystemPrompt('You are a helpful support agent. Be concise.')
        .execute();

    return result.message;
}

async function main() {
    await setup();

    const rl = readline.createInterface({
        input: process.stdin,
        output: process.stdout
    });

    const prompt = () => {
        rl.question('You: ', async (input) => {
            const msg = input.trim();

            if (msg.toLowerCase() === 'exit') {
                console.log('\n👋 Cleaning up...');
                await jabrod.kb.delete(kbId);
                console.log('Goodbye!');
                rl.close();
                return;
            }

            if (msg) {
                process.stdout.write('Bot: ');
                try {
                    const response = await chat(msg);
                    console.log(response);
                } catch (error) {
                    console.log('Error:', error);
                }
            }

            console.log('');
            prompt();
        });
    };

    prompt();
}

main().catch(console.error);
