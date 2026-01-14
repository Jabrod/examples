/**
 * Ex1: AI Support Chatbot - Jabrod SDK Integration
 * 
 * This demo shows how to add AI-powered support to any website
 * with just ~40 lines of Jabrod code.
 * 
 * SDK Docs: https://docs.jabrod.com/sdk/installation
 */

import { JabrodClient } from 'jabrod';

// DOM Elements
const setupPanel = document.getElementById('setup-panel');
const chatPanel = document.getElementById('chat-panel');
const apiKeyInput = document.getElementById('api-key');
const initBtn = document.getElementById('init-btn');
const initStatus = document.getElementById('init-status');
const messagesDiv = document.getElementById('messages');
const userInput = document.getElementById('user-input');
const sendBtn = document.getElementById('send-btn');

// State
let jabrod = null;
let kbId = null;

// Sample FAQ content (in production, this would be your actual docs)
const FAQ_CONTENT = `
# TechCorp FAQ

## Refund Policy
We offer a 30-day money-back guarantee for all products. To request a refund, email support@techcorp.com with your order number.

## Shipping
Standard shipping takes 5-7 business days. Express shipping (2-3 days) is available for $9.99 extra.

## Technical Support
Our support team is available Monday-Friday, 9am-6pm EST. You can reach us via:
- Email: support@techcorp.com
- Phone: 1-800-TECHCORP
- Live chat on our website

## Account Issues
To reset your password, click "Forgot Password" on the login page. If you're having trouble accessing your account, contact support with your registered email.

## Product Warranty
All hardware products come with a 1-year manufacturer warranty. Extended warranties (up to 3 years) are available for purchase.

## Returns
Items can be returned within 30 days of purchase if unopened and in original packaging. Opened items may be subject to a 15% restocking fee.
`;

// Initialize Jabrod and create knowledge base
async function initialize() {
    const apiKey = apiKeyInput.value.trim();

    if (!apiKey) {
        showStatus('Please enter your API key', 'error');
        return;
    }

    if (!apiKey.startsWith('jb_')) {
        showStatus('Invalid API key format (should start with jb_)', 'error');
        return;
    }

    initBtn.disabled = true;
    showStatus('🔄 Initializing Jabrod...', 'loading');

    try {
        // Step 1: Initialize client
        // Docs: https://docs.jabrod.com/sdk/installation
        jabrod = new JabrodClient({ apiKey });

        showStatus('🔄 Creating knowledge base...', 'loading');

        // Step 2: Create knowledge base
        // Docs: https://docs.jabrod.com/sdk/knowledge-bases
        const kb = await jabrod.kb.create({
            name: 'Support FAQ',
            description: 'Customer support documentation'
        });
        kbId = kb.id;

        showStatus('🔄 Uploading FAQ content...', 'loading');

        // Step 3: Upload FAQ content
        // Docs: https://docs.jabrod.com/sdk/knowledge-bases
        await jabrod.kb.uploadText({
            kbId: kb.id,
            content: FAQ_CONTENT,
            name: 'faq.txt'
        });

        // Wait a moment for processing
        await new Promise(r => setTimeout(r, 2000));

        showStatus('✅ Ready! Switching to chat...', 'success');

        // Switch to chat view
        setTimeout(() => {
            setupPanel.classList.add('hidden');
            chatPanel.classList.remove('hidden');
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.focus();
        }, 1000);

    } catch (error) {
        console.error('Init error:', error);
        showStatus(`❌ Error: ${error.message}`, 'error');
        initBtn.disabled = false;
    }
}

// Send message and get AI response
async function sendMessage() {
    const message = userInput.value.trim();
    if (!message || !jabrod || !kbId) return;

    // Add user message
    addMessage(message, 'user');
    userInput.value = '';
    userInput.disabled = true;
    sendBtn.disabled = true;

    // Show typing indicator
    const typingDiv = addTypingIndicator();

    try {
        // RAG Chat with builder pattern
        // Docs: https://docs.jabrod.com/sdk/rag-chat
        const response = await jabrod.rag
            .chatBuilder()
            .withMessage(message)
            .withKnowledgeBase(kbId)
            // Uses Jabrod's free default model
            .withSystemPrompt('You are a helpful customer support agent for TechCorp. Answer questions based on the FAQ. Be concise and friendly.')
            .withTopK(3)
            .execute();

        // Remove typing indicator
        typingDiv.remove();

        // Add bot response with sources
        addMessage(response.message, 'bot', response.sources);

    } catch (error) {
        typingDiv.remove();
        addMessage(`Sorry, I encountered an error: ${error.message}`, 'bot');
    }

    userInput.disabled = false;
    sendBtn.disabled = false;
    userInput.focus();
}

// UI Helpers
function showStatus(message, type) {
    initStatus.textContent = message;
    initStatus.className = `status ${type}`;
}

function addMessage(content, type, sources = null) {
    const div = document.createElement('div');
    div.className = `message ${type}`;

    const avatar = type === 'user' ? '👤' : '🤖';

    let sourceHtml = '';
    if (sources && sources.length > 0) {
        sourceHtml = `<div class="sources"><strong>Sources:</strong> ${sources.length} document(s) referenced</div>`;
    }

    div.innerHTML = `
        <div class="avatar">${avatar}</div>
        <div class="content">
            <p>${content}</p>
            ${sourceHtml}
        </div>
    `;

    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;

    return div;
}

function addTypingIndicator() {
    const div = document.createElement('div');
    div.className = 'message bot';
    div.innerHTML = `
        <div class="avatar">🤖</div>
        <div class="content">
            <div class="typing">
                <span></span>
                <span></span>
                <span></span>
            </div>
        </div>
    `;
    messagesDiv.appendChild(div);
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
    return div;
}

// Event Listeners
initBtn.addEventListener('click', initialize);
sendBtn.addEventListener('click', sendMessage);
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        sendMessage();
    }
});

apiKeyInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        initialize();
    }
});
