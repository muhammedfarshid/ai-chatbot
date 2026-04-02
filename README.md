# 🤖 AI Chatbot (Powered by Google Gemini)

A simple AI chatbot web app built with **Node.js**, **Express**, and the **Google Gemini API** (Free!).

---

## ✨ Features

- 💬 Real-time chat with an AI assistant
- 🧠 Remembers conversation history during the session
- 🗑️ Clear chat button to start fresh
- 🌐 Clean and responsive web UI
- ⚡ Simple Node.js + Express backend
- 🆓 Uses Google Gemini — **free API key available!**

---

## 📁 Project Structure

```
ai-chatbot/
├── public/
│   └── index.html      # Frontend UI (HTML, CSS, JS)
├── server.js           # Node.js backend
├── package.json        # Project dependencies
├── .env.example        # Example environment variables
├── .gitignore          # Files to ignore in Git
└── README.md           # You are here!
```

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/YOUR_USERNAME/ai-chatbot.git
cd ai-chatbot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up your API key

```bash
cp .env.example .env
```

Open `.env` and replace `your_gemini_api_key_here` with your real key:

```
GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXX
```

### 4. Run the app

```bash
node server.js
```

Open your browser and go to: **http://localhost:3000**

---

## 🔑 How to Get a FREE Gemini API Key

1. Go to [https://aistudio.google.com/app/apikey](https://aistudio.google.com/app/apikey)
2. Sign in with your Google account
3. Click **"Create API Key"**
4. Copy the key and paste it in your `.env` file

> ✅ No credit card required!

---

## 🛠️ Technologies Used

| Tech | Purpose |
|------|---------|
| Node.js | JavaScript runtime |
| Express | Web server framework |
| Google Gemini API | AI model (free tier) |
| HTML/CSS/JS | Frontend UI |

---

## 📌 Notes

- Conversation history resets when the server restarts.
- Never commit your `.env` file or share your API key publicly.

---

## 📄 License

MIT License — free to use and modify.
