/**
 * 02-kb-crud.ts - Knowledge Base CRUD Operations
 * 
 * Demonstrates all KB management operations.
 * 
 * Run: npx tsx scripts/02-kb-crud.ts
 * Docs: https://docs.jabrod.com/sdk/knowledge-bases
 */

import { JabrodClient, KnowledgeBase } from 'jabrod';

const jabrod = new JabrodClient({
    apiKey: process.env.JABROD_API_KEY || 'jb_your_key_here'
});

async function main() {
    console.log('📚 Knowledge Base CRUD Demo\n');

    // CREATE
    console.log('1️⃣ Creating knowledge base...');
    const kb: KnowledgeBase = await jabrod.kb.create({
        name: 'Demo KB',
        description: 'Created by Node.js script'
    });
    console.log(`   ✅ Created: ${kb.name} (ID: ${kb.id})\n`);

    // READ (single)
    console.log('2️⃣ Fetching knowledge base...');
    const fetched = await jabrod.kb.get(kb.id);
    console.log(`   ✅ Status: ${fetched.status}\n`);

    // LIST all
    console.log('3️⃣ Listing all knowledge bases...');
    const all = await jabrod.kb.list();
    console.log(`   ✅ Total: ${all.length} KB(s)\n`);

    // DELETE
    console.log('4️⃣ Deleting knowledge base...');
    await jabrod.kb.delete(kb.id);
    console.log('   ✅ Deleted successfully\n');

    console.log('🎉 CRUD operations complete!');
}

main().catch(console.error);
