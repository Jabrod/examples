/**
 * KB API Route - Create knowledge base and upload sample docs
 * 
 * POST /api/kb - Creates a KB and uploads sample content
 * 
 * Docs: https://docs.jabrod.com/sdk/knowledge-bases
 */

import { NextResponse } from 'next/server';
import { jabrod } from '@/lib/jabrod';

// Sample content
const SAMPLE_DOCS = `
# Company Policies

## Remote Work Policy
Employees may work remotely up to 3 days per week. Core hours are 10am-3pm.
Full remote requires manager and HR approval.

## PTO Policy  
- Full-time: 20 days per year
- Part-time: Prorated based on hours
- Unused days roll over (max 5)
- Request 2 weeks in advance

## Expense Policy
- Meals during travel: $75/day max
- Equipment: Pre-approval required over $200
- Software: Must use approved vendors
- Submit expenses within 30 days
`;

export async function POST() {
    try {
        if (!process.env.JABROD_API_KEY) {
            return NextResponse.json(
                { error: 'JABROD_API_KEY not configured' },
                { status: 500 }
            );
        }

        // Create KB
        const kb = await jabrod.kb.create({
            name: 'Company Policies',
            description: 'Internal policy documents'
        });

        // Upload sample content
        await jabrod.kb.uploadText({
            kbId: kb.id,
            content: SAMPLE_DOCS,
            name: 'policies.txt'
        });

        // Wait for processing
        await new Promise(r => setTimeout(r, 2000));

        return NextResponse.json({ kbId: kb.id, status: 'ready' });

    } catch (error) {
        console.error('KB creation error:', error);
        return NextResponse.json(
            { error: 'Failed to create knowledge base' },
            { status: 500 }
        );
    }
}
