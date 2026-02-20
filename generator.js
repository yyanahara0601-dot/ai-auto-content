const fetch = require('node-fetch');

async function generateContent(toolData) {
    console.log(`Generating content for: ${toolData.name}`);

    // In a real scenario, we'd use process.env.OPENAI_API_KEY
    // For this prototype, we'll demonstrate the prompt logic and return a mock response
    // if the API key is missing.

    const prompt = `
    You are an expert affiliate marketer. Create a Japanese blog post and X (Twitter) thread for the following AI tool:
    Name: ${toolData.name}
    Description: ${toolData.description}
    Link: ${toolData.link}
    
    Structure:
    1. Catchy Blog Title
    2. Blog Post (intro, 3 key features, who it's for, conclusion with affiliate link)
    3. 3 X (Twitter) Posts with hooks and emojis.
    
    Language: Japanese (Polite/Informative)
    `;

    // Simulated AI response for the prototype (this can be replaced with real API call)
    const mockResponse = {
        blogTitle: `【時短】最新AIツール「${toolData.name}」の使い方とメリットを徹底解説`,
        blogContent: `
# ${toolData.name}で業務効率を劇的に改善

最近話題のAIツール「${toolData.name}」をご存知でしょうか？
${toolData.description}という強力な機能を備えたツールです。

## 主な特徴
1. 圧倒的な処理スピード
2. 初心者でも使いやすいUI
3. 高いカスタマイズ性

## こんな人におすすめ
- 業務の自動化を進めたい担当者
- 最新のAI技術をいち早く取り入れたいクリエイター

## まとめ
今すぐ[こちら](${toolData.link})からチェックしてみてください！
        `,
        snsPosts: [
            `【注目】新しいAIツール「${toolData.name}」が凄い！🚀\n\n${toolData.description.substring(0, 50)}...\n\n詳しくはこちら👇\n[URL] #AI #業務効率化`,
            `仕事が10倍速くなる！？「${toolData.name}」を試してみました。✨\n\n特に特徴的なのが〜〜の部分。これ、全人類使うべきです。\n\n詳細ブログはプロフから！ #最新ツール`,
            `AIツール戦国時代、生き残るのはどれ？「${toolData.name}」のポテンシャルが凄まじい。🔥\n\n今のうちにチェックしておかないと損しますよ！👇\n${toolData.link}`
        ]
    };

    return mockResponse;
}

module.exports = { generateContent };
