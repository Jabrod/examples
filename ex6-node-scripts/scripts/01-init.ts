/**
 * 01-init.ts - Initialize Jabrod Client
 * 
 * This is the starting point for any Jabrod integration.
 * 
 * Run: npx tsx scripts/01-init.ts
 * Docs: https://docs.jabrod.com/sdk/installation
 */

import { JabrodClient } from 'jabrod';

// Get API key from environment or replace with your key
const API_KEY = process.env.JABROD_API_KEY || 'jb_your_key_here';

async function main() {
    console.log('🚀 Initializing Jabrod Client...\n');

    // Initialize - just 2 lines!
    const jabrod = new JabrodClient({
        apiKey: API_KEY
    });

    console.log('✅ Client initialized successfully!');
    console.log('\nAvailable resources:');
    console.log('  - jabrod.kb      → Knowledge Base operations');
    console.log('  - jabrod.rag     → Query & Chat (RAG)');
    console.log('  - jabrod.usage   → Usage statistics');

    // Quick test - list knowledge bases
    try {
        const kbs = await jabrod.kb.list();
        console.log(`\n📚 You have ${kbs.length} knowledge base(s)`);
        kbs.forEach(kb => {
            console.log(`   - ${kb.name} (${kb.documentCount} docs)`);
        });
    } catch (error) {
        if (API_KEY === 'jb_your_key_here') {
            console.log('\n⚠️  Replace API_KEY with your actual key');
            console.log('   Get one at: https://agent.jabrod.com/user');
        } else {
            console.error('\n❌ Error:', error);
        }
    }
}

main();
