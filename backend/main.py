from fastapi import FastAPI, HTTPException, Body, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import google.generativeai as genai
import os
from dotenv import load_dotenv

# Load environment variables from the parent directory's .env file
load_dotenv(os.path.join(os.path.dirname(__file__), '..', '.env'))

app = FastAPI(title="MediSense AI Backend")

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In production, restrict this to frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Initialize Gemini
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if GEMINI_API_KEY and GEMINI_API_KEY != "your_gemini_api_key_here":
    genai.configure(api_key=GEMINI_API_KEY)
    # Using the flash model for fastest responses and full multimodal support
    model = genai.GenerativeModel('gemini-2.5-flash')
else:
    model = None

from fastapi import Form

@app.post("/api/chat")
async def chat_endpoint(
    message: str = Form(...),
    language: str = Form("en"),
    file: UploadFile = File(None)
):
    if not model:
        # Fallback if no API key is provided
        return {"response": f"[MOCK BACKEND] Received your message: '{message}'. Please configure the Gemini API key in the .env file to enable real AI responses."}
    
    try:
        # Construct a safe system prompt for the AI
        system_instructions = """
        You are MediSense AI, an intelligent, empathetic, and professional healthcare assistant. 
        Your job is to provide educational and informational health insights based on the user's symptoms or uploaded images.
        
        CRITICAL RULES:
        1. NEVER provide a definitive medical diagnosis.
        2. Always remind the user that you are an AI and they should consult a doctor for serious concerns.
        3. Keep your answers concise, clear, and easy to understand.
        4. If the user mentions critical symptoms (chest pain, stroke, severe bleeding, difficulty breathing, loss of consciousness), strongly urge them to call emergency services immediately.
        """
        
        if language == "te":
            system_instructions += "\n\nCRITICAL MANDATE: You MUST provide your ENTIRE response exclusively in the Telugu language (తెలుగు), regardless of the language the user types in."
            
        chat_model = genai.GenerativeModel(
            'gemini-2.5-flash',
            system_instruction=system_instructions
        )
        
        full_prompt = f"User Message: {message}"
        
        if file and file.filename:
            contents = await file.read()
            mime_type = file.content_type or "image/jpeg"
            response = chat_model.generate_content([
                {"mime_type": mime_type, "data": contents},
                full_prompt
            ])
        else:
            response = chat_model.generate_content(full_prompt)
            
        return {"response": response.text}
        
    except Exception as e:
        print(f"Gemini Chat Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

import json

@app.post("/api/analyze")
async def analyze_report(
    file: UploadFile = File(...),
    language: str = Form("en")
):
    if model:
        try:
            contents = await file.read()
            mime_type = file.content_type or "application/pdf"
            
            prompt = """
            Analyze this medical image, which could be a lab report, a doctor's prescription, or a photo of a medication/tablet. You are an AI assistant helping a patient understand it.
            You must respond ONLY with a valid JSON object. For every single textual field, you MUST provide BOTH the English version and the Telugu (తెలుగు) translation separated by two newlines (e.g. "English text \n\n తెలుగు టెక్స్ట్").
            Exact JSON format required:
            {
                "summary": "English summary \n\n Telugu summary",
                "detailedAnalysis": "English analysis \n\n Telugu analysis",
                "keyFindings": [
                    {"status": "normal", "text": "English text \n\n Telugu text"}
                ],
                "healthSuggestions": [
                    "English suggestion \n\n Telugu suggestion"
                ],
                "questionsForDoctor": [
                    "English question \n\n Telugu question"
                ]
            }
            The 'status' field must be exactly either 'normal' or 'warning'.
            """
            
            model_instance = genai.GenerativeModel(
                'gemini-2.5-flash',
                generation_config={"response_mime_type": "application/json"}
            )
            
            response = model_instance.generate_content([
                {"mime_type": mime_type, "data": contents},
                prompt
            ])
            
            response_text = response.text.strip()
            return json.loads(response_text)
            
        except Exception as e:
            print(f"Gemini Analysis Error: {e}")
            raise HTTPException(status_code=500, detail=f"AI Engine failed to generate valid analysis: {e}")
    


class SymptomQuery(BaseModel):
    symptoms: list[str]
    duration: str | None = None
    hasConditions: str | None = None

@app.post("/api/symptoms")
async def analyze_symptoms(data: SymptomQuery):
    if model:
        try:
            prompt = f"""
            Analyze the following patient symptoms.
            Symptoms: {', '.join(data.symptoms)}
            Duration: {data.duration}
            Has Pre-existing Conditions: {data.hasConditions}
            
            CRITICAL INSTRUCTION: You MUST only suggest conditions that directly and primarily relate to the explicit symptoms provided. DO NOT suggest systemic illnesses (like flu, common cold, viral infections) unless the user explicitly lists systemic symptoms (like fever, cough, chills). Be literal and strictly focus on the localized problem requested.
            
            You must respond ONLY with a valid JSON object in the exact following format, with no markdown formatting, no ```json tags, and no extra text:
            {{
                "conditions": [
                    {{ "name": "Condition 1", "probability": 85 }},
                    {{ "name": "Condition 2", "probability": 60 }},
                    {{ "name": "Condition 3", "probability": 45 }}
                ],
                "reasoning": "A paragraph explaining why these conditions match the symptoms.",
                "severity": "Low Concern" or "Moderate Concern" or "High Concern",
                "recommendations": [
                    "Action 1",
                    "Action 2",
                    "Action 3"
                ]
            }}
            """
            
            response = model.generate_content(prompt)
            
            response_text = response.text.strip()
            if response_text.startswith("```json"):
                response_text = response_text[7:-3].strip()
            elif response_text.startswith("```"):
                response_text = response_text[3:-3].strip()
                
            return json.loads(response_text)
            
        except Exception as e:
            print(f"Gemini Symptom Error: {e}")
            
    # Mock fallback
    import asyncio
    await asyncio.sleep(1.5)
    return {
        "conditions": [
            { "name": "Viral Fever", "probability": 85 },
            { "name": "Common Cold", "probability": 60 },
            { "name": "Influenza", "probability": 45 }
        ],
        "reasoning": "The combination of fever and headache is extremely common in viral infections. The absence of specific localized pain suggests a systemic viral response rather than a bacterial infection.",
        "severity": "Moderate Concern",
        "recommendations": [
            "Get plenty of rest and stay hydrated.",
            "Monitor your temperature every 4-6 hours.",
            "Take over-the-counter fever reducers if uncomfortable.",
            "Visit a doctor if symptoms persist beyond 3 days or worsen."
        ]
    }

class MedicineQuery(BaseModel):
    query: str

@app.post("/api/medicine")
async def get_medicine_info(data: MedicineQuery):
    if model:
        try:
            prompt = f"""
            Provide detailed medical information for the medication: "{data.query}".
            You must respond ONLY with a valid JSON object in the exact following format, with no markdown formatting, no ```json tags, and no extra text:
            {{
                "name": "{data.query.upper()}",
                "genericName": "The generic name of the medication",
                "uses": ["Use 1", "Use 2"],
                "sideEffects": ["Side effect 1", "Side effect 2"],
                "warnings": "A paragraph explaining major warnings, contraindications, and overdose risks.",
                "pregnancy": "A sentence explaining safety during pregnancy and nursing."
            }}
            """
            
            response = model.generate_content(prompt)
            
            response_text = response.text.strip()
            if response_text.startswith("```json"):
                response_text = response_text[7:-3].strip()
            elif response_text.startswith("```"):
                response_text = response_text[3:-3].strip()
                
            return json.loads(response_text)
            
        except Exception as e:
            print(f"Gemini Medicine Error: {e}")
            
    # Mock fallback
    import asyncio
    await asyncio.sleep(1)
    return {
        "name": data.query.upper(),
        "genericName": "Mock Generic Name",
        "uses": ["Pain relief", "Fever reduction", "Headache"],
        "sideEffects": ["Nausea", "Stomach pain", "Loss of appetite", "Dark urine (rare)"],
        "warnings": "Do not exceed the recommended dose. Taking too much can cause serious liver damage. Do not use with other medicines containing this ingredient.",
        "pregnancy": "Generally considered safe during pregnancy when used as directed, but consult your doctor."
    }
