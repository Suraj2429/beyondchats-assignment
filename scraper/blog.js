require("dotenv").config();
const mongoose = require("mongoose");
const axios = require("axios");
const cheerio = require("cheerio");
const Blog = require("../models/database");

const headers = {
  "User-Agent":
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
};

async function connectDB() {
  await mongoose.connect(process.env.MONGO_URI);
  console.log("DB connected for scraper");
}

async function getBlogLinks(pageNo) {
  const url = `https://beyondchats.com/blogs/page/${pageNo}/`;
  console.log("Checking:", url);

  const res = await axios.get(url, { headers });
  const $ = cheerio.load(res.data);

  const links = [];

  $("a[href]").each((_, el) => {
    const href = $(el).attr("href");

    if (
      href &&
      href.startsWith("https://beyondchats.com/blogs/") &&
      !href.includes("/page/") &&
      !href.includes("/tag/") &&
      href.split("/").length > 5 &&
      !links.includes(href)
    ) {
      links.push(href);
    }
  });

  return links;
}

async function scrapeBlogs() {
  try {
    const finalLinks = [];

    const page15 = await getBlogLinks(15);
    if (page15.length) finalLinks.push(page15[0]);

    const page14 = await getBlogLinks(14);
    for (let link of page14) {
      if (finalLinks.length < 5) finalLinks.push(link);
    }

    for (let link of finalLinks) {
      const exists = await Blog.findOne({ url: link });
      if (exists) {
        console.log("Already exists:", link);
        continue;
      }

      const res = await axios.get(link, { headers });
      const $ = cheerio.load(res.data);

      const title = $("h1").first().text().trim();
      const content = $("article").text().trim();

      if (!title || !content) continue;

      await Blog.create({ title, content, url: link });
      console.log("Saved:", title);
    }

    console.log("Scraping completed");
    process.exit();
  } catch (err) {
    console.log("Scraping error:", err.message);
  }
}

(async () => {
  await connectDB();
  await scrapeBlogs();
})();
