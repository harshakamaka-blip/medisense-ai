# 🏥 MediSense AI

MediSense AI is an intelligent, fully bilingual (English & Telugu) medical assistant designed to break down language barriers in healthcare. It uses cutting-edge Vision-Language Models to analyze complex medical reports, prescriptions, and symptoms, translating them into simple, actionable insights.

![MediSense AI Preview](https://img.shields.io/badge/Status-Active-brightgreen)
![React](https://img.shields.io/badge/Frontend-React%20%2B%20Vite-blue)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI%20%2B%20Python-darkgreen)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini%202.5%20Flash-orange)

---

## ✨ Core Features

*   📄 **Smart Report Analyzer:** Upload any medical lab report, doctor's prescription, or a photo of a tablet. The AI extracts the data and provides a beautifully formatted, side-by-side English and Telugu breakdown of the results and health suggestions.
*   💬 **Bilingual AI Chatbot:** An interactive, conversational assistant where you can type in English or Telugu. The AI helps you understand your symptoms or the uses of specific medications.
*   🚑 **Symptom Checker:** A dedicated triage tool that breaks down your symptoms, provides potential causes with probabilities, and offers actionable health recommendations.
*   🌍 **Native Bilingual Engine:** No secondary translation APIs used! The platform natively prompts the AI to generate simultaneous English and Telugu output for immediate, seamless accessibility.
*   💾 **Export to PDF:** Instantly download your bilingual analysis reports as a PDF for your personal records or to share with a doctor.

## 🛠️ Tech Stack

**Frontend:**
*   React 18
*   Vite
*   Tailwind CSS (Custom Glassmorphism UI)
*   Framer Motion (Animations)
*   Lucide React (Icons)
*   Axios

**Backend:**
*   Python 3.10+
*   FastAPI
*   Uvicorn
*   Google Generative AI SDK (`google-generativeai`)

---

## 🚀 Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

*   Node.js (v18 or higher)
*   Python (3.10 or higher)
*   A Google Gemini API Key (Get one free at [Google AI Studio](https://aistudio.google.com/))

### 1. Clone the repository

```bash
git clone https://github.com/yourusername/medisense-ai.git
cd medisense-ai
```

### 2. Backend Setup

Open a terminal and navigate to the backend directory:
```bash
cd backend
```

Create a virtual environment and activate it:
```bash
# Windows
python -m venv venv
.\venv\Scripts\activate

# macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

Install dependencies:
```bash
pip install -r requirements.txt
```
*(Note: If you don't have a requirements.txt, you will need: `pip install fastapi uvicorn google-generativeai python-multipart pydantic python-dotenv`)*

Set up your Environment Variables:
Create a `.env` file in the root of the project (or inside the backend folder) and add your Gemini API Key:
```env
GEMINI_API_KEY=your_actual_api_key_here
```

Start the Backend Server:
```bash
uvicorn main:app --reload
```
The API will be running at `http://localhost:8000`.

### 3. Frontend Setup

Open a *new* terminal window and navigate to the frontend directory:
```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the Development Server:
```bash
npm run dev
```
The React application will be running at `http://localhost:5173`.

---

## 💡 Usage

1.  Open `http://localhost:5173` in your browser.
2.  Navigate to the **Report Analyzer** to upload a PDF or image of a lab report.
3.  Navigate to the **Symptom Checker** to get an initial triage assessment based on how you are feeling.
4.  Navigate to the **Chat** to have a bilingual conversation about medications (e.g., "What are the uses of Paracetamol?").

## ⚖️ Disclaimer

**MediSense AI is an informational tool, not a doctor.** AI models can make mistakes. The information provided by this application should never replace professional medical advice, diagnosis, or treatment. Always seek the advice of your physician or other qualified health provider with any questions you may have regarding a medical condition.
