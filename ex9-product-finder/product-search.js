import { JabrodClient } from 'jabrod';

const PRODUCTS = `
Product: Ergonomic Office Chair Pro
Price: $299
Description: Lumbar support, adjustable armrests, breathable mesh back. Perfect for long work sessions.

Product: Standing Desk Converter
Price: $199
Description: Convert any desk to standing desk. Holds 2 monitors. Smooth height adjustment.

Product: Wireless Noise-Canceling Headphones
Price: $179
Description: 30-hour battery, active noise cancellation, comfortable over-ear design.

Product: Mechanical Keyboard RGB
Price: $129
Description: Cherry MX switches, customizable RGB lighting, aluminum frame.

Product: Ultrawide Monitor 34"
Price: $449
Description: 3440x1440 resolution, 144Hz refresh rate, curved display for immersive experience.

Product: Hiking Boots Waterproof
Price: $145
Description: Gore-Tex waterproof, ankle support, vibram sole. Great for trails.

Product: Laptop Stand Aluminum
Price: $49
Description: Elevates laptop to eye level, reduces neck strain, fits all laptops.
`;

let jabrod, kbId;

async function init() {
    const apiKey = document.getElementById('api-key').value.trim();
    if (!apiKey.startsWith('jb_')) return;

    jabrod = new JabrodClient({ apiKey });
    const kb = await jabrod.kb.create({ name: 'Products' });
    kbId = kb.id;
    await jabrod.kb.uploadText({ kbId, content: PRODUCTS, name: 'catalog.txt' });
    await new Promise(r => setTimeout(r, 2000));

    document.querySelector('.setup').style.display = 'none';
    document.getElementById('search-area').classList.remove('hidden');
}

async function search() {
    const query = document.getElementById('search').value.trim();
    if (!query || !jabrod) return;

    const result = await jabrod.rag.queryBuilder()
        .withQuery(query)
        .withKnowledgeBase(kbId)
        .withTopK(5)
        .execute();

    const html = result.chunks.map(c => {
        const lines = c.content.split('\n').filter(l => l.trim());
        const name = lines[0]?.replace('Product:', '').trim() || 'Product';
        const desc = lines.slice(1).join(' ').substring(0, 100);
        return `<div class="product">
            <div class="product-info"><h3>${name}</h3><p>${desc}...</p></div>
            <span class="product-score">${(c.score * 100).toFixed(0)}% match</span>
        </div>`;
    }).join('');

    document.getElementById('results').innerHTML = html || '<p>No products found</p>';
}

document.getElementById('init-btn').addEventListener('click', init);
document.getElementById('search-btn').addEventListener('click', search);
document.getElementById('search').addEventListener('keypress', e => e.key === 'Enter' && search());
