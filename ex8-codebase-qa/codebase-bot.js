import { JabrodClient } from 'jabrod';

const SAMPLE_DOCS = `
# Jabrod API Documentation

## Authentication
All API requests require an API key. Include it in the Authorization header:
\`\`\`
Authorization: Bearer jb_your_api_key
\`\`\`

## Create Knowledge Base
POST /v1/kb
\`\`\`json
{
  "name": "My KB",
  "description": "Optional description"
}
\`\`\`

## Upload Document
POST /v1/kb/:kbId/documents
Content-Type: multipart/form-data
- file: The document file (PDF, TXT, MD)

## Query (Semantic Search)
POST /v1/query
\`\`\`json
{
  "kbId": "kb_123",
  "query": "search term",
  "topK": 5
}
\`\`\`

## Chat (RAG)
POST /v1/chat
\`\`\`json
{
  "kbId": "kb_123",
  "message": "user question",
  "model": "gpt-4o-mini",
  "systemPrompt": "optional"
}
\`\`\`

## Error Codes
- 401: Invalid API key
- 404: KB or document not found
- 429: Rate limit exceeded
`;

const DEV_PROMPT = `You are a developer advocate assistant.
Format code examples in markdown code blocks.
Be concise but include working examples.
Mention relevant API endpoints.`;

let jabrod, kbId;
const output = document.getElementById('output');
const input = document.getElementById('input');

function log(text, className = '') {
    const p = document.createElement('p');
    p.className = className;
    p.innerHTML = text;
    output.appendChild(p);
    output.scrollTop = output.scrollHeight;
}

async function init(apiKey) {
    log('Initializing...', 'prompt');
    try {
        jabrod = new JabrodClient({ apiKey });
        const kb = await jabrod.kb.create({ name: 'API Docs' });
        kbId = kb.id;
        await jabrod.kb.uploadText({ kbId, content: SAMPLE_DOCS, name: 'docs.md' });
        await new Promise(r => setTimeout(r, 2000));
        log('✓ Docs loaded! Ask me anything about the API.', 'response');
    } catch (e) {
        log('Error: ' + e.message, 'error');
    }
}

async function query(q) {
    log(`$ ${q}`, 'prompt');
    try {
        const result = await jabrod.rag.chatBuilder()
            .withMessage(q)
            .withKnowledgeBase(kbId)
            .withSystemPrompt(DEV_PROMPT)
            .execute();
        log(result.message.replace(/```(\w*)\n([\s\S]*?)```/g, '<div class="code">$2</div>'), 'response');
    } catch (e) {
        log('Error: ' + e.message, 'error');
    }
}

input.addEventListener('keypress', async (e) => {
    if (e.key !== 'Enter') return;
    const val = input.value.trim();
    input.value = '';

    if (val.startsWith('jb_')) {
        await init(val);
    } else if (jabrod && val) {
        await query(val);
    }
});
