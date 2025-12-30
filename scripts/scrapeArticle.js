require("dotenv").config();
const axios = require("axios");
const cheerio = require("cheerio");

async function scrapeArticleContent(url) {
const https = require("https");
    try {
const response = await axios.get(url, {
    headers: {
        "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    },
    httpsAgent: new https.Agent({
        rejectUnauthorized: false
    })
 });


    const $ = cheerio.load(response.data);
    let content = "";

    if ($("article").length) {
      content = $("article").text();
    } else if ($("main").length) {
      content = $("main").text();
    } else {
      content = $("div").text();
    }

    content = content
      .replace(/\s+/g, " ")
      .trim();

    return content;
  } catch (error) {
    console.log("Scraping error:", error.message);
    return "";
  }
}

// 🔹 Test with your real reference links
(async () => {
  const links = [
    "https://chatbotsmagazine.com/the-complete-beginner-s-guide-to-chatbots-8280b7b906ca",
    "https://www.gcc-marketing.com/chatbot-development-a-comprehensive-guide-for-beginners/"
  ];

  for (let link of links) {
    console.log("\nScraping:", link);
    const content = await scrapeArticleContent(link);
    console.log("Content length:", content.length);
    console.log(content.substring(0, 300), "...\n");
  }
})();
