/**
 * 03-bulk-upload.ts - Bulk Document Upload
 * 
 * Upload multiple documents to a knowledge base.
 * 
 * Run: npx tsx scripts/03-bulk-upload.ts
 * Docs: https://docs.jabrod.com/sdk/knowledge-bases
 */

import { JabrodClient } from 'jabrod';
import * as fs from 'fs';
import * as path from 'path';

const jabrod = new JabrodClient({
    apiKey: process.env.JABROD_API_KEY || 'jb_your_key_here'
});

// Sample documents to upload
const DOCUMENTS = [
    {
        name: 'Company Overview',
        content: 'We are a leading tech company focused on AI solutions...'
    },
    {
        name: 'Product Features',
        content: 'Our product includes: semantic search, AI chat, knowledge management...'
    },
    {
        name: 'Pricing Guide',
        content: 'Free tier: 1000 queries/month. Pro: $29/month for unlimited...'
    }
];

async function main() {
    console.log('📤 Bulk Upload Demo\n');

    // Create KB for uploads
    console.log('Creating knowledge base...');
    const kb = await jabrod.kb.create({
        name: 'Bulk Upload Demo',
        description: 'Testing bulk document upload'
    });
    console.log(`✅ Created KB: ${kb.id}\n`);

    // Upload each document
    console.log('Uploading documents...');
    for (const doc of DOCUMENTS) {
        process.stdout.write(`   📄 ${doc.name}... `);

        await jabrod.kb.uploadText({
            kbId: kb.id,
            content: doc.content,
            name: `${doc.name}.txt`
        });

        console.log('✅');
    }

    // Wait for processing
    console.log('\n⏳ Waiting for processing...');
    await new Promise(r => setTimeout(r, 3000));

    // Verify
    const docs = await jabrod.kb.listDocuments(kb.id);
    console.log(`\n✅ Uploaded ${docs.length} documents successfully!`);

    docs.forEach(doc => {
        console.log(`   - ${doc.name} (${doc.status})`);
    });

    // Cleanup
    console.log('\n🧹 Cleaning up...');
    await jabrod.kb.delete(kb.id);
    console.log('✅ Done!');
}

main().catch(console.error);
