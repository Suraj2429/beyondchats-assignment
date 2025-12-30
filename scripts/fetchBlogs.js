require("dotenv").config();
const axios = require("axios");

console.log("API_BASE_URL =", process.env.API_BASE_URL);

async function fetchBlogs() {
  try {
    const response = await axios.get(
      `${process.env.API_BASE_URL}/articles`
    );

    const blogs = response.data;

    console.log("Total blogs fetched:", blogs.length);

    blogs.forEach((blog, index) => {
      console.log(`\nBlog ${index + 1}`);
      console.log("ID:", blog._id);
      console.log("Title:", blog.title);
    });

    return blogs;
  } catch (error) {
  if (error.response) {
    console.log("Status:", error.response.status);
    console.log("Response:", error.response.data);
  } else {
    console.log("Error:", error.message);
  }
  return [];
}

}

fetchBlogs();
