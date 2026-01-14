/**
 * Ex3: Research Agent - Multi-document synthesis with citations
 * 
 * Demonstrates advanced RAG patterns:
 * - Multiple document upload to single KB
 * - Custom system prompts for research synthesis
 * - Source attribution from ChatResult.sources
 * 
 * SDK Docs: https://docs.jabrod.com/sdk/rag-chat
 */

import { JabrodClient } from 'jabrod';

// DOM Elements
const apiKeyInput = document.getElementById('api-key');
const initBtn = document.getElementById('init-btn');
const loadSamplesBtn = document.getElementById('load-samples');
const status = document.getElementById('status');
const papersList = document.getElementById('papers-list');
const messagesDiv = document.getElementById('messages');
const queryInput = document.getElementById('query');
const askBtn = document.getElementById('ask-btn');

// State
let jabrod = null;
let kbId = null;

// Sample research papers (excerpts)
const SAMPLE_PAPERS = {
    paper1: {
        name: 'AI in Healthcare',
        content: `
# Artificial Intelligence in Healthcare: A Comprehensive Review

## Abstract
This paper reviews the current applications of AI in healthcare, focusing on diagnostic imaging, 
drug discovery, and personalized medicine.

## Key Findings
1. AI diagnostic systems achieve 94% accuracy in detecting pneumonia from chest X-rays
2. Machine learning reduces drug discovery time by up to 60%
3. Personalized treatment plans show 40% better patient outcomes

## Methodology
We conducted a systematic review of 150 papers published between 2018-2023, focusing on 
clinical validation studies with sample sizes >1000 patients.

## Conclusion
AI integration in healthcare shows promising results, but regulatory frameworks need updating
to accommodate rapid technological advances.
        `
    },
    paper2: {
        name: 'ML for Diagnosis',
        content: `
# Machine Learning Approaches for Medical Diagnosis

## Abstract
This study compares traditional diagnostic methods with ML-based approaches across
cardiology, oncology, and radiology departments.

## Key Findings
1. Deep learning models outperform radiologists in detecting early-stage cancers by 11%
2. Ensemble methods reduce false positive rates by 35%
3. Real-time ML systems decrease diagnosis time from days to hours

## Methodology
Prospective study across 12 hospitals with 50,000 patients over 3 years.
Compared CNN, Random Forest, and XGBoost models against physician diagnoses.

## Limitations
- Limited to urban hospital settings
- Requires high-quality imaging equipment
- Training data bias towards certain demographics
        `
    },
    paper3: {
        name: 'Ethics in AI Medicine',
        content: `
# Ethical Considerations in AI-Driven Medical Decisions

## Abstract
Examines the ethical implications of deploying AI systems for medical decision-making,
including bias, accountability, and patient autonomy.

## Key Findings
1. 67% of AI healthcare datasets underrepresent minority populations
2. Lack of explainability in deep learning creates "black box" problems for informed consent
3. Liability frameworks remain unclear when AI recommendations lead to adverse outcomes

## Recommendations
1. Mandatory bias audits for all medical AI systems
2. Development of explainable AI (XAI) standards
3. Clear liability assignment between developers, hospitals, and practitioners

## Conclusion
While AI offers tremendous potential, ethical deployment requires proactive governance
and continuous monitoring for unintended consequences.
        `
    }
};

// Research-focused system prompt
const RESEARCH_PROMPT = `You are an expert research assistant helping synthesize information 
from multiple academic papers. When answering:

1. Draw insights from ALL available papers
2. Clearly cite which paper each finding comes from (e.g., "According to Paper 1...")
3. Identify common themes and contradictions between papers
4. Use academic language appropriate for research synthesis
5. If asked to compare, create a structured comparison

Be thorough but concise. Focus on key insights rather than exhaustive details.`;

// Initialize
async function init() {
    const apiKey = apiKeyInput.value.trim();
    if (!apiKey.startsWith('jb_')) {
        showStatus('Invalid API key format', 'error');
        return;
    }

    initBtn.disabled = true;
    showStatus('Connecting to Jabrod...');

    try {
        jabrod = new JabrodClient({ apiKey });

        // Create research KB
        const kb = await jabrod.kb.create({
            name: 'Research Papers',
            description: 'Multi-document research synthesis'
        });
        kbId = kb.id;

        showStatus('✓ Connected! Load sample papers or upload your own.', 'success');
        loadSamplesBtn.disabled = false;

    } catch (err) {
        showStatus(`Error: ${err.message}`, 'error');
        initBtn.disabled = false;
    }
}

// Load sample papers
async function loadSamples() {
    if (!jabrod || !kbId) {
        showStatus('Connect first', 'error');
        return;
    }

    loadSamplesBtn.disabled = true;
    showStatus('Uploading papers...');

    try {
        for (const [id, paper] of Object.entries(SAMPLE_PAPERS)) {
            showStatus(`Uploading: ${paper.name}...`);

            await jabrod.kb.uploadText({
                kbId,
                content: paper.content,
                name: `${paper.name}.txt`
            });

            // Mark as loaded in UI
            const item = document.querySelector(`[data-id="${id}"]`);
            if (item) item.classList.add('loaded');
        }

        // Wait for processing
        await new Promise(r => setTimeout(r, 2000));

        showStatus('✓ All papers loaded! Start asking questions.', 'success');
        queryInput.disabled = false;
        askBtn.disabled = false;
        queryInput.focus();

    } catch (err) {
        showStatus(`Error: ${err.message}`, 'error');
        loadSamplesBtn.disabled = false;
    }
}

// Ask research question
async function ask() {
    const query = queryInput.value.trim();
    if (!query || !jabrod || !kbId) return;

    addMessage(query, 'user');
    queryInput.value = '';
    queryInput.disabled = true;
    askBtn.disabled = true;

    const loadingMsg = addMessage('', 'assistant', true);

    try {
        // Research synthesis with high topK and custom prompt
        // Docs: https://docs.jabrod.com/sdk/rag-chat
        const result = await jabrod.rag
            .chatBuilder()
            .withMessage(query)
            .withKnowledgeBase(kbId)
            .withSystemPrompt(RESEARCH_PROMPT)
            // Uses Jabrod's free default model
            .withTopK(10)  // More context for synthesis
            .execute();

        loadingMsg.remove();
        addMessage(result.message, 'assistant', false, result.sources);

    } catch (err) {
        loadingMsg.remove();
        addMessage(`Error: ${err.message}`, 'assistant');
    }

    queryInput.disabled = false;
    askBtn.disabled = false;
    queryInput.focus();
}

// UI Helpers
function showStatus(msg, type = '') {
    status.textContent = msg;
    status.className = 'status ' + type;
}

function addMessage(content, type, loading = false, sources = null) {
    const div = document.createElement('div');
    div.className = `message ${type}`;

    if (loading) {
        div.innerHTML = `<div class="typing"><span></span><span></span><span></span></div>`;
    } else if (type === 'assistant') {
        let sourcesHtml = '';
        if (sources && sources.length > 0) {
            sourcesHtml = `<div class="sources"><strong>📚 Sources:</strong> ${sources.length} document sections referenced</div>`;
        }
        div.innerHTML = `<div class="content">${content}</div>${sourcesHtml}`;
    } else {
        div.innerHTML = `<p>${content}</p>`;
    }

    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return div;
}

// Event Listeners
initBtn.addEventListener('click', init);
loadSamplesBtn.addEventListener('click', loadSamples);
askBtn.addEventListener('click', ask);
queryInput.addEventListener('keypress', e => e.key === 'Enter' && ask());

// Suggestion buttons
document.querySelectorAll('.suggestion').forEach(btn => {
    btn.addEventListener('click', () => {
        queryInput.value = btn.dataset.q;
        ask();
    });
});
