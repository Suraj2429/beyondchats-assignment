require("dotenv").config();
const axios = require("axios");

async function publishArticle(articleId, updatedContent, references) {
  try {
    const finalContent = `
${updatedContent}

References:
1. ${references[0]}
2. ${references[1]}
`;

    const response = await axios.put(
      `${process.env.API_BASE_URL}/articles/${articleId}`,
      {
        content: finalContent,
        isUpdated: true
      }
    );

    console.log("Article updated successfully:", response.data._id);
  } catch (error) {
    console.log("Publish error:", error.message);
  }
}

// 🔹 TEST WITH ONE ARTICLE
(async () => {
  const articleId = "6952835eda22b0f72dfa02da";

  const updatedContent = `
Understanding Chatbots: The Future of Conversational Technology

Chatbots are intelligent software systems designed to simulate human conversations...
`;

  const references = [
    "https://chatbotsmagazine.com/the-complete-beginner-s-guide-to-chatbots-8280b7b906ca",
    "https://www.gcc-marketing.com/chatbot-development-a-comprehensive-guide-for-beginners/"
  ];

  await publishArticle(articleId, updatedContent, references);
})();
