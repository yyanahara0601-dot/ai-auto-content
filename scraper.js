const puppeteer = require('puppeteer');

async function scrapeTrendingTools() {
    console.log("Starting scraper...");
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    // We'll scrape a popular AI directory as a target
    try {
        await page.goto('https://theresanaiforthat.com/trending/', { waitUntil: 'networkidle2' });
        
        const tools = await page.evaluate(() => {
            const items = Array.from(document.querySelectorAll('.ai_link'));
            return items.slice(0, 10).map(item => {
                const name = item.querySelector('.ai_name')?.innerText || 'Unknown';
                const description = item.querySelector('.ai_description')?.innerText || '';
                const link = item.href;
                return { name, description, link, source: 'theresanaiforthat' };
            });
        });
        
        await browser.close();
        return tools;
    } catch (error) {
        console.error("Scraping failed:", error);
        await browser.close();
        return [];
    }
}

module.exports = { scrapeTrendingTools };
