# AI Email Architect 📧✨

A premium, local-first AI email generator built with **React**, **Node.js**, and **Ollama**.
This application allows you to draft professional emails in seconds using local LLMs (like `phi3`, `llama3`, etc.) running on your own machine. It features a beautiful glassmorphism UI, real-time streaming, and rich text formatting.

![AI Email Architect](./screenshot.png) *(Note: Add a screenshot here after running the app)*

## 🚀 Features

*   **Local AI Privacy**: Runs 100% locally using Ollama. No data leaves your machine.
*   **Premium UI**: Glassmorphism design with Tailwind CSS and Framer Motion animations.
*   **Real-time Streaming**: Watch the email being typed out word-by-word.
*   **Smart Formatting**: Bold, Italic, and Highlight tools for polishing drafts.
*   **One-Click Actions**:
    *   **Open in Mail App**: Instantly opens your default email client (Outlook, Gmail, etc.) with the draft.
    *   **Copy to Clipboard**: Quick copy for pasting anywhere.
*   **Model Agnostic**: Automatically detects and uses any model loaded in your local Ollama instance.

---

## 🛠️ Prerequisites

1.  **Node.js**: [Download & Install Node.js](https://nodejs.org/) (v16 or higher).
2.  **Ollama**: [Download & Install Ollama](https://ollama.com/).
3.  **Local Model**: Pull a model to use (we recommend `phi3` for speed or `llama3` for reasoning).
    ```bash
    ollama pull phi3
    # OR
    ollama pull llama3
    ```

---

## 📦 Installation & Setup

This project is divided into two parts: `server` (Backend) and `client` (Frontend).

### 1. Clone/Setup the Project
Navigate to the project directory:
```bash
cd email-generator
```

### 2. Backend Setup
The backend is a lightweight Express server that proxies requests to Ollama to handle CORS and stream parsing.

```bash
cd server
npm install
node index.js
```
*Expected Output:* `Server is running on http://localhost:5000`

### 3. Frontend Setup
The frontend is a Vite + React application.

Open a **new terminal window**, navigate to the project root, then:
```bash
cd client
npm install
npm run dev
```
*Expected Output:* `Local: http://localhost:5173/`

---

## 🏃‍♂️ Execution Guide

1.  Ensure **Ollama** is running in the background (`ollama serve` or just open the app).
2.  Start the **Backend**:
    *   Terminal 1: `cd server && node index.js`
3.  Start the **Frontend**:
    *   Terminal 2: `cd client && npm run dev`
4.  Open your browser to: **[http://localhost:5173](http://localhost:5173)**

---

## 📂 File Structure

```text
email-generator/
├── server/                 # Backend (Node.js/Express)
│   ├── index.js            # Main server entry point (Ollama proxy)
│   ├── package.json        # Backend dependencies
│   └── ...
├── client/                 # Frontend (Vite/React)
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmailGenerator.jsx  # Main App Logic (Input + Output UI)
│   │   │   └── ModelSelector.jsx   # Dropdown to pick Ollama models
│   │   ├── App.jsx         # Layout wrapper
│   │   └── index.css       # Tailwind imports & Custom Variables
│   ├── tailwind.config.js  # Tailwind configuration
│   ├── vite.config.js      # Vite config (Proxy settings)
│   └── ...
└── README.md               # This file
```

---

## 🎨 Customization

### Changing the Theme
Edit `client/src/index.css`. We use CSS variables for colors (e.g., `--primary`, `--background`). You can change the RGB values to customize the color palette.

### Modifying the System Prompt
To change how the AI writes emails (e.g., to make it sound like a Pirate or more formal), edit **`server/index.js`**:

```javascript
// server/index.js (Line 31)
const prompt = `
    You are an expert professional email writer...
    // Change instructions here
`;
```

### Adding New Features
*   **Frontend**: Edit `client/src/components/EmailGenerator.jsx`. This is where the state, API calls, and UI rendering happen.
*   **Backend**: Edit `server/index.js` to add new API endpoints (e.g., saving templates to a database).

---

## 🔄 How to Upgrade

### 1. Better Models
You don't need to change code to upgrade the AI! Just pull a new model in Ollama:
```bash
ollama pull mistral
```
Refresh the web page, and "mistral" will appear in the dropdown automatically.

### 2. Update Dependencies
To keep the tech stack fresh:
```bash
cd client && npm update
cd ../server && npm update
```

---

## 🤝 Contributing

1.  **Fork** the repository.
2.  Create a **Branch**: `git checkout -b feature/AmazingFeature`.
3.  **Commit** your changes: `git commit -m 'Add AmazingFeature'`.
4.  **Push** to the branch: `git push origin feature/AmazingFeature`.
5.  Open a **Pull Request**.

---

*Built with ❤️ by AI Agent*
