# 🌿 CropCare AI Deployment Guide

This project is a high-performance Full-Stack Agricultural Platform using **Express**, **React**, and **Gemini 3 Flash**.

## 🚀 Local Development

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Environment Setup**:
    Create a `.env` file in the root and add:
    ```env
    GEMINI_API_KEY=your_key_here
    MONGODB_URI=your_mongodb_uri_here (optional)
    ```

3.  **Run the App**:
    ```bash
    npm run dev
    ```
    The app will be available at `http://localhost:3000`.

## ☁️ Deployment (Full-Stack)

Since this app uses a Node.js backend to serve the Vite frontend, you cannot use GitHub Pages (which only supports static sites).

### Option 1: Render (Recommended Free Tier)
1.  Sign up at [render.com](https://render.com).
2.  Create a new **Web Service**.
3.  Connect your GitHub Repo.
4.  Set **Build Command**: `npm install && npm run build`
5.  Set **Start Command**: `npm start`
6.  Add your `GEMINI_API_KEY` in the **Environment Variables** section.

### Option 2: Cloud Run (Integrated with AI Studio)
If you are using Google AI Studio, you can deploy directly to Cloud Run using the **Deploy** button in the top right.

## 🛠 Project Structure
- `/src`: React Frontend with Frosted Glass UI.
- `/server.ts`: Unified entry point (Express + Vite).
- `/backend`: API Routes for Users and AI logic.
- `/.github/workflows`: Automated build and lint checks.

## 🗄️ Database
The project is currently configured with **Mongoose (MongoDB)**. 
- If you don't provide a `MONGODB_URI`, the app will use **Mock Services** for User Authentication so the UI remains functional for testing.
- For a real database, simply add your MongoDB connection string to the environment variables.
