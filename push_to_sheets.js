const { scrapeTrendingTools } = require('./scraper');

async function sendToMake() {
    const webhookUrl = process.env.MAKE_WEBHOOK_URL;

    if (!webhookUrl) {
        console.error("Error: MAKE_WEBHOOK_URL environment variable is not set.");
        process.exit(1);
    }

    console.log("Scraping latest trends...");
    const tools = await scrapeTrendingTools();

    if (!tools || tools.length === 0) {
        console.log("No tools found today.");
        return;
    }

    // 今日のトップ1つだけを送信する（毎日1記事作成するため）
    const topTool = tools[0];

    console.log(`Sending top tool [${topTool.name}] to Make.com...`);

    try {
        const response = await fetch(webhookUrl, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                name: topTool.name,
                description: topTool.description,
                link: topTool.link,
                source: topTool.source,
                timestamp: new Date().toISOString()
            })
        });

        if (response.ok) {
            console.log("Successfully sent data to Make.com webhook!");
        } else {
            console.error(`Failed to send data. Status: ${response.status}`);
        }
    } catch (error) {
        console.error("Error occurred while sending to webhook:", error);
        process.exit(1);
    }
}

// 実行
sendToMake();
