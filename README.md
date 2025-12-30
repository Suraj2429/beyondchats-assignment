# BeyondChats Assignment

This project is my submission for the **BeyondChats Full Stack Web Developer Intern Assignment**.

The goal of the task was to scrape blog articles, improve them using Google search and AI, and provide APIs and a simple frontend to manage them.

---

## What This Project Does

- Scrapes the **oldest blog articles** from the BeyondChats website  
- Stores the articles in **MongoDB**  
- Provides **APIs** to fetch and update articles  
- Improves articles by:
  - Searching Google for top-ranking related blogs  
  - Scraping reference article content  
  - Using an LLM to rewrite and improve the article  
  - Adding reference links at the bottom  
- Provides a **React frontend** to view and edit articles  

---

## Tech Used

### Backend
- Node.js  
- Express.js  
- MongoDB  
- Axios  
- Cheerio  

### Frontend
- React.js  
- Axios  

### External APIs
- SerpAPI (Google Search)  
- Groq LLM API  

---

## Project Structure
BeyondChats/
├── models/ # Database schema
├── routes/ # API routes
├── scraper/ # Blog scraping (Phase 1)
├── scripts/ # Google search, AI, publishing (Phase 2)
├── frontend/ # React app (Phase 3)
├── server.js
└── README.md


---

## Phases Overview

### Phase 1 – Backend & Scraping
- Scraped 5 oldest BeyondChats articles  
- Stored them in MongoDB  
- Created APIs to fetch and update articles  

### Phase 2 – Google + AI Improvement
- Fetch articles using API  
- Search article titles on Google  
- Scrape top reference blogs  
- Improve article content using AI  
- Update articles using API  

### Phase 3 – React Frontend
- Display articles  
- Edit article content  
- Update articles using backend API  

---

## How to Run the Project

### Backend
```bash
npm install
npm start


