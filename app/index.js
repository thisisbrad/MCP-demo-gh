import express from "express";
import axios from "axios";
import routeHandler from "./routes/index.js";

const app = express();
app.use(express.json());

// Your GitHub token (use OAuth/App in real world)
const GITHUB_TOKEN = process.env.GITHUB_TOKEN;
const GH_API = "https://api.github.com";

// Basic middleware for auth
const gh = axios.create({
  baseURL: GH_API,
  headers: { Authorization: `Bearer ${GITHUB_TOKEN}` },
});

export default app;
