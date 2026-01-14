/**
 * Ex2: Semantic Document Search - "RAG in 50 Lines"
 * 
 * Demonstrates how simple it is to add semantic search
 * to any application using Jabrod SDK.
 * 
 * SDK Docs: https://docs.jabrod.com/sdk/rag-query
 */

import { JabrodClient } from 'jabrod';

// DOM
const apiKeyInput = document.getElementById('api-key');
const initBtn = document.getElementById('init-btn');
const status = document.getElementById('status');
const setup = document.getElementById('setup');
const searchSection = document.getElementById('search-section');
const searchInput = document.getElementById('search-input');
const searchBtn = document.getElementById('search-btn');
const resultsDiv = document.getElementById('results');

// State
let jabrod = null;
let kbId = null;

// Sample documents (company policies)
const DOCS = {
    'Company Handbook': `
        Vacation Policy: All full-time employees receive 20 days of paid vacation per year.
        Unused days can roll over (max 5 days). Vacation requests require 2 weeks notice.
        
        Sick Leave: 10 days per year, no rollover. Doctor's note required for 3+ consecutive days.
        
        Remote Work: Employees may work remotely up to 3 days per week with manager approval.
        Core hours are 10am-3pm when you must be available.
    `,
    'Benefits Guide': `
        Health Insurance: Company covers 80% of premiums for employees and 50% for dependents.
        Plans include medical, dental, and vision. Open enrollment is in November.
        
        401(k): Company matches 100% of contributions up to 4% of salary.
        Vesting schedule: 25% per year, fully vested after 4 years.
        
        Learning Budget: $2,000 per year for courses, conferences, and books.
    `
};

// Initialize
async function init() {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey.startsWith('jb_')) {
        status.textContent = '❌ Invalid API key';
        status.className = 'error';
        return;
    }

    initBtn.disabled = true;
    status.textContent = '⏳ Setting up...';

    try {
        // Initialize Jabrod client
        jabrod = new JabrodClient({ apiKey });

        // Create knowledge base
        const kb = await jabrod.kb.create({ name: 'Company Docs' });
        kbId = kb.id;

        // Upload documents
        for (const [name, content] of Object.entries(DOCS)) {
            await jabrod.kb.uploadText({ kbId, content, name: `${name}.txt` });
        }

        // Wait for processing
        await new Promise(r => setTimeout(r, 2000));

        status.textContent = '✅ Ready!';
        status.className = 'success';

        setTimeout(() => {
            setup.classList.add('hidden');
            searchSection.classList.remove('hidden');
            searchInput.focus();
        }, 500);

    } catch (err) {
        status.textContent = `❌ ${err.message}`;
        status.className = 'error';
        initBtn.disabled = false;
    }
}

// Search
async function search() {
    const query = searchInput.value.trim();
    if (!query) return;

    searchBtn.disabled = true;
    resultsDiv.innerHTML = '<div class="loading"><div class="spinner"></div></div>';

    try {
        // Semantic search with Jabrod
        // Docs: https://docs.jabrod.com/sdk/rag-query
        const result = await jabrod.rag
            .queryBuilder()
            .withQuery(query)
            .withKnowledgeBase(kbId)
            .withTopK(5)
            .execute();

        // Display results
        if (result.chunks.length === 0) {
            resultsDiv.innerHTML = '<div class="no-results">No results found</div>';
        } else {
            resultsDiv.innerHTML = result.chunks.map((chunk, i) => `
                <div class="result-card">
                    <div class="result-header">
                        <span>Result ${i + 1}</span>
                        <span class="result-score">${(chunk.score * 100).toFixed(0)}% match</span>
                    </div>
                    <div class="result-content">${chunk.content}</div>
                </div>
            `).join('');
        }

    } catch (err) {
        resultsDiv.innerHTML = `<div class="no-results">Error: ${err.message}</div>`;
    }

    searchBtn.disabled = false;
}

// Events
initBtn.addEventListener('click', init);
searchBtn.addEventListener('click', search);
searchInput.addEventListener('keypress', e => e.key === 'Enter' && search());
apiKeyInput.addEventListener('keypress', e => e.key === 'Enter' && init());
