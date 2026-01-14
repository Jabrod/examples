import { JabrodClient } from 'jabrod';

const TEXTBOOK = `
# Biology 101 - Chapter 1: Cells

## Cell Structure
All living things are made of cells. There are two main types:
- Prokaryotic cells: Simple, no nucleus (bacteria)
- Eukaryotic cells: Complex, have nucleus (plants, animals)

Key organelles:
- Nucleus: Contains DNA, controls cell
- Mitochondria: Produces energy (ATP) - "powerhouse of the cell"
- Ribosomes: Makes proteins
- Cell membrane: Controls what enters/exits

## Photosynthesis
Plants convert sunlight into food. The equation:
6CO2 + 6H2O + light → C6H12O6 + 6O2

Steps:
1. Light reactions: Capture sunlight in chloroplasts
2. Calvin cycle: Use energy to make glucose

## Cell Division
Mitosis: Creates identical copies (growth, repair)
- Phases: Prophase → Metaphase → Anaphase → Telophase

Meiosis: Creates reproductive cells (half the DNA)
- Results in 4 unique cells (genetic diversity)
`;

const TUTOR_PROMPT = `You are a friendly, patient biology tutor helping a student study.
- Explain concepts simply using everyday analogies
- Break down complex topics step by step
- Encourage the student and praise their curiosity
- Offer to quiz them or provide examples
- If they seem confused, try explaining differently`;

let jabrod, kbId;
const msgs = document.getElementById('messages');

async function init() {
    const apiKey = document.getElementById('api-key').value.trim();
    const status = document.getElementById('status');

    if (!apiKey.startsWith('jb_')) {
        status.textContent = '❌ Invalid key';
        return;
    }

    status.textContent = '📖 Loading textbook...';

    try {
        jabrod = new JabrodClient({ apiKey });
        const kb = await jabrod.kb.create({ name: 'Biology Textbook' });
        kbId = kb.id;
        await jabrod.kb.uploadText({ kbId, content: TEXTBOOK, name: 'chapter1.txt' });
        await new Promise(r => setTimeout(r, 2000));

        document.querySelector('.setup').style.display = 'none';
        document.getElementById('chat').classList.remove('hidden');
    } catch (e) {
        status.textContent = '❌ ' + e.message;
    }
}

async function ask() {
    const query = document.getElementById('query').value.trim();
    if (!query || !jabrod) return;

    msgs.innerHTML += `<div class="message user">${query}</div>`;
    document.getElementById('query').value = '';

    const result = await jabrod.rag.chatBuilder()
        .withMessage(query)
        .withKnowledgeBase(kbId)
        .withSystemPrompt(TUTOR_PROMPT)
        .execute();

    msgs.innerHTML += `<div class="message assistant">${result.message}</div>`;
    msgs.scrollTop = msgs.scrollHeight;
}

document.getElementById('init-btn').addEventListener('click', init);
document.getElementById('ask-btn').addEventListener('click', ask);
document.getElementById('query').addEventListener('keypress', e => e.key === 'Enter' && ask());
