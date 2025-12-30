require("dotenv").config();
const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY
});

async function rewriteArticle(original, ref1, ref2) {
  try {
    const prompt = `
You are a content editor.

Original article:
${original}

Reference article 1:
${ref1}

Reference article 2:
${ref2}

Task:
Rewrite the original article to improve clarity, structure, and formatting.
Use headings and subheadings.
Do NOT copy sentences from the reference articles.
Keep the topic same.
Make the article comparable in quality to the reference articles.
`;

    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
      temperature: 0.7
    });

    return response.choices[0].message.content;
  } catch (err) {
    console.log("Groq error:", err.message);
    return "";
  }
}

// 🔹 test
(async () => {
  const original = "Chatbots are programs that simulate conversation...";
  const ref1 = "Chatbots are AI-powered tools used by businesses...";
  const ref2 = "A chatbot is a software application designed to interact...";

  const updated = await rewriteArticle(original, ref1, ref2);
  console.log(updated.substring(0, 500));
})();
