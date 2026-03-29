# 🎓 XPL Sunmarke AI Agent - Frontend

This is the interactive frontend for the **XPL Services AI Agent**, specifically designed for **Sunmarke School**. It allows users to ask questions about the school via text or voice and compare responses from three state-of-the-art AI models: **GPT-4o**, **Kimi (Moonshot)**, and **Gemini**.



---

## ⚡ Features

- **Triple-Model Comparison**: Get answers from GPT-4o, Kimi (Moonshot AI), and Gemini 1.5/2.0 simultaneously.
- **Voice Intelligence**: 
  - **STT (Speech-to-Text)**: Ask questions naturally via microphone.
  - **TTS (Text-to-Speech)**: Listen to AI responses with a "Play" button.
- **Modern UI**: Built with **Next.js 15+** and **Tailwind CSS v4**, featuring a premium dark glassmorphism design.
- **Responsive Layout**: Optimized for desktop and mobile devices.

---

## 🛠️ Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **State Management**: React Hooks (useState/useEffect)
- **API Communication**: Fetch API (connecting to FastAPI Backend)
- **Type Safety**: [TypeScript](https://www.typescriptlang.org/)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js (v18.x or later)
- npm or yarn

### 2. Installation
Clone the repository and install dependencies:
```bash
cd xplservices-frontend
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your backend API URL:
```env
NEXT_PUBLIC_API_URL=https://your-backend-api.railway.app
```

### 4. Run Locally
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## ☁️ Deployment (Vercel)

This project is optimized for deployment on **Vercel**.

1. **Connect Repository**: Upload your code to GitHub/GitLab/Bitbucket.
2. **Import to Vercel**: Connect your repository to a new Vercel project.
3. **Configure Environment Variables**:
   - In Vercel Project Settings > Environment Variables, add:
     - `NEXT_PUBLIC_API_URL`: (Your production backend URL)
4. **Deploy**: Vercel will automatically build and deploy your application.

---

## 🔗 Backend System
This frontend communicates with a **FastAPI** backend that handles:
- RAG (Retrieval-Augmented Generation) from Sunmarke School data.
- Simultaneous calls to LLM APIs (OpenAI, OpenRouter for Kimi, Google Gemini).
- Speech processing services.

---

## 📄 License
This project is private and intended for XPL Services.

Designed and developed by **XPL Services Team**.
