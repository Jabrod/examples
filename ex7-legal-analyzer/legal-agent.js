import { JabrodClient } from 'jabrod';

const SAMPLE_CONTRACT = `
SERVICE AGREEMENT

1. PARTIES
This Agreement is between TechCorp Inc. ("Provider") and Client ("Client").

2. SERVICES
Provider agrees to deliver software development services as outlined in Exhibit A.

3. PAYMENT TERMS
- Monthly retainer: $10,000 due on the 1st of each month
- Late payment: 1.5% interest per month
- Expenses: Reimbursed within 30 days with receipts

4. TERMINATION
Either party may terminate with 30 days written notice. Upon termination:
- All outstanding payments become due immediately
- Provider will deliver all work completed to date
- Client retains ownership of delivered work

5. LIABILITY LIMITATIONS
- Provider's total liability shall not exceed fees paid in last 12 months
- Neither party liable for indirect, incidental, or consequential damages
- Force majeure events excuse performance

6. CONFIDENTIALITY
Both parties agree to protect confidential information for 5 years after termination.

7. GOVERNING LAW
This agreement governed by laws of Delaware, USA. Disputes resolved by binding arbitration.

8. INTELLECTUAL PROPERTY
- Work product owned by Client upon full payment
- Provider retains rights to pre-existing tools and frameworks
`;

const LEGAL_PROMPT = `You are a legal document analyst helping review contracts.
When answering:
- Extract precise information from the contract
- Cite specific sections (e.g., "Section 4 states...")
- Use professional legal terminology
- Note any unusual or concerning clauses
- IMPORTANT: Always include disclaimer that this is not legal advice`;

let jabrod, kbId;

async function init() {
    const apiKey = document.getElementById('api-key').value.trim();
    const status = document.getElementById('status');

    if (!apiKey.startsWith('jb_')) {
        status.textContent = '❌ Invalid API key';
        return;
    }

    status.textContent = '⏳ Setting up...';

    try {
        jabrod = new JabrodClient({ apiKey });
        const kb = await jabrod.kb.create({ name: 'Contract Analysis' });
        kbId = kb.id;

        await jabrod.kb.uploadText({ kbId, content: SAMPLE_CONTRACT, name: 'contract.txt' });
        await new Promise(r => setTimeout(r, 2000));

        status.textContent = '✅ Contract loaded!';
        document.querySelector('.setup').style.display = 'none';
        document.getElementById('chat').classList.remove('hidden');
    } catch (e) {
        status.textContent = '❌ ' + e.message;
    }
}

async function ask(query) {
    if (!query || !jabrod) return;

    const msgs = document.getElementById('messages');
    msgs.innerHTML += `<div class="message user">${query}</div>`;

    const result = await jabrod.rag
        .chatBuilder()
        .withMessage(query)
        .withKnowledgeBase(kbId)
        .withSystemPrompt(LEGAL_PROMPT)
        .withTopK(8)
        .execute();

    msgs.innerHTML += `<div class="message assistant">${result.message}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
}

document.getElementById('init-btn').addEventListener('click', init);
document.getElementById('ask-btn').addEventListener('click', () => {
    const input = document.getElementById('query');
    ask(input.value);
    input.value = '';
});
document.querySelectorAll('.suggestions button').forEach(btn => {
    btn.addEventListener('click', () => ask(btn.dataset.q));
});
