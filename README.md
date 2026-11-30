# 🦜 PollyGlot
**Your AI-powered translation and language learning companion.**

**Live Demo 🌐 : https://pollyglot-pay9.onrender.com/**

This project was inspired by Scrimba solo projects following the career path of Introduction to AI Engineering

PollyGlot is an AI-powered language application that helps users translate text and explore the language beyond literal translations. It provides useful vocabulary, alternative expressions, example sentences, and pronunciation support to make language learning more interactive.

## ✨ Features

- **AI Translation:** Translate text into different languages using AI.
- **Vocabulary Exploration:** Discover useful words and expressions with explanations and examples.
- **Alternative Expressions:** Explore different ways to express the same idea naturally.
- **Example Sentences:** Learn through additional sentences and their translations.
- **Pronunciation Support:** Listen to words and sentences using the browser's Speech Synthesis API.
- **Responsive Design:** Use PollyGlot on desktop and mobile devices.

- ## 🌍 Supported Languages

PollyGlot currently supports translation **from English into three target languages**:

- 🇰🇷 Korean
- 🇹🇷 Turkish
- 🇯🇵 Japanese

*Note: Translation from other source languages is not currently supported.*

## 📸 Screenshots
![Screenshot](https://github.com/sedra103/PollyGlot/blob/6dc28d5a46ef62fceb5a3530bdead310abe9cdb7/pollyglot-showcase-v2.png)

## 🛠️ Technologies

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- Groq API
- OpenAI SDK
- Web Speech API

## 📁 Project Structure

```text
pollyglot/
├── public/
│   ├── assets/
│   ├── index.html
│   ├── index.css
│   └── index.js
├── server/
│   └── server.js
├── .env.example
├── .gitignore
├── package.json
└── package-lock.json
```

## ⚙️ Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd pollyglot
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root using `.env.example` as a template.

Add your own Groq API key and preferred AI model:

```env
GROQ_API_KEY=your_groq_api_key
AI_URL=https://api.groq.com/openai/v1
AI_MODEL =
```

### 4. Start the server

```bash
node server/server.js
```

### 5. Open the application

Visit:

```text
http://localhost:3000
```

## 🔑 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/translate` | Translates user-provided text |
| POST | `/api/explain` | Generates vocabulary, alternative expressions, and examples |

## 🔒 Environment Variables

The application requires a Groq API key to communicate with the AI model.

Never commit your `.env` file or expose your API key in frontend code.

## 👩‍💻 Author

Developed by **Sedra Özmen**.
