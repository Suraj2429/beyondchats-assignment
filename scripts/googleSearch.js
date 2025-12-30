require("dotenv").config();
const axios = require("axios");

async function searchGoogle(title) {
  try {
    const response = await axios.get("https://serpapi.com/search", {
      params: {
        engine: "google",
        q: title,
        api_key: process.env.SERP_API_KEY,
        num: 10
      }
    });

    const results = response.data.organic_results || [];
    const links = [];

    for (let result of results) {
      const link = result.link;

      if (
      link &&
      !link.includes("beyondchats.com") &&
      !link.includes("youtube.com") &&
      !link.includes("reddit.com") &&
      !link.includes("quora.com") &&
      !link.includes("amazon.") &&
      !link.includes("pinterest.") &&
      !link.includes("facebook.") &&
      !link.includes("instagram.") &&
      !link.includes("linkedin.")
    ){
        links.push(link);
      }

      if (links.length === 2) break;
    }

    return links;
  } catch (error) {
    console.log("Google search error:", error.message);
    return [];
  }
}

(async () => {
  const title = "Chatbots Magic: Beginner’s Guidebook";
  const links = await searchGoogle(title);

  console.log("Reference links:");
  console.log(links);
})();
