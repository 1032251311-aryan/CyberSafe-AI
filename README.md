# CyberSafe AI 🛡️

### AI-Powered Cybersecurity Awareness Poster Generator

CyberSafe AI is a web-based application that uses Artificial Intelligence to generate cybersecurity awareness content and transform it into visually appealing posters.

The application helps students, employees, and the general public understand important cybersecurity practices through simple, engaging, and informative posters.

## 🎯 Problem Statement

Cybersecurity threats such as phishing attacks, password theft, malware, online banking fraud, and social engineering are increasing.

Many people are unaware of basic online safety practices. Traditional awareness materials may not always be engaging or personalized for different audiences.

CyberSafe AI aims to make cybersecurity awareness more accessible through AI-generated educational poster content.

## ✨ Features

- **AI-Powered Content Generation:** Generates cybersecurity awareness content using Groq AI.
- **Multiple Cybersecurity Topics:** Supports phishing, password security, malware protection, online banking fraud, data privacy, and social engineering.
- **Audience Selection:** Creates content for school students, college students, employees, and the general public.
- **Custom Message:** Allows users to include an additional message.
- **Live Poster Preview:** Displays generated content in a designed poster layout.
- **Topic-Based Themes:** Uses different visual themes for different cybersecurity topics.
- **Download Poster:** Exports the generated poster as a high-resolution PNG image (1080 × 1440).

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | Backend API |
| Groq AI | AI-powered content generation |
| Groq SDK | Communication with Groq AI |
| dotenv | Secure API key configuration |
| Canvas API | Poster image generation |

## 📂 Project Structure

```text
CyberSafe-AI/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   └── .gitignore
│
├── index.html
├── style.css
├── script.js
├── package.json
├── package-lock.json
└── .gitignore
```

## ⚙️ Installation and Setup

### Prerequisites

- Node.js installed on your computer.
- A Groq API key.
- Visual Studio Code (recommended).
- A modern web browser.

### Step 1: Clone the repository

```bash
git clone https://github.com/1032251311-aryan/CyberSafe-AI.git
```

### Step 2: Open the project

```bash
cd CyberSafe-AI
```

Open the project folder in Visual Studio Code.

### Step 3: Install backend dependencies

Open a terminal and run:

```bash
cd backend
npm install
```

### Step 4: Configure the Groq API key

Inside the `backend` folder, create a file named `.env`.

Add your own Groq API key:

```env
GROQ_API_KEY=your_groq_api_key_here
```

**Important:** Never upload your `.env` file or share your API key publicly.

### Step 5: Start the backend server

Inside the backend terminal, run:

```bash
npm start
```

The backend server will start at:

```text
http://localhost:3000
```

Keep this terminal running while using the application.

### Step 6: Start the frontend

1. Open `index.html` in Visual Studio Code.
2. Start it using the Live Server extension.
3. Open the local website in your browser.

The application is now ready to use.

## 🔄 How It Works

1. The user selects a cybersecurity topic.
2. The user selects a target audience.
3. An optional custom message can be entered.
4. The user clicks **Generate with AI**.
5. The frontend sends the selected information to the backend.
6. The backend communicates with Groq AI.
7. AI generates a headline, subtitle, and exactly four safety tips.
8. The generated content appears in the poster preview.
9. The user can download the poster as a PNG image.

## 🔌 Backend API

**Endpoint:**

```http
POST http://localhost:3000/api/generate
```

**Request body:**

```json
{
  "topic": "phishing",
  "audience": "College Students",
  "customText": "Think before you click."
}
```

**Response format:**

```json
{
  "title": "Pause. Check. Protect.",
  "subtitle": "Stay safe from online scams.",
  "tips": [
    "Check the sender's email address.",
    "Inspect links before opening them.",
    "Never share passwords or OTPs.",
    "Report suspicious messages."
  ]
}
```

The generated text will vary depending on the selected topic, audience, and custom message.

## 🔐 Security

- API keys are stored in the backend `.env` file.
- `.env` files are excluded using `.gitignore`.
- `node_modules` folders are excluded from Git.
- API requests are handled through the backend.

Never commit API keys, passwords, or other confidential information to GitHub.

## 🚀 Future Enhancements

- More cybersecurity awareness categories.
- Additional poster templates and customization options.
- Multilingual poster generation.
- User accounts and saved poster history.
- Social media sharing options.
- Additional export formats.

## 👨‍💻 Project Information

**Project Name:** CyberSafe AI

**Project Type:** AI-Based Web Application

**Repository:** https://github.com/1032251311-aryan/CyberSafe-AI

**Purpose:** Cybersecurity Awareness and Education

---

*CyberSafe AI – Think Smart. Stay Safe.* 🛡️
