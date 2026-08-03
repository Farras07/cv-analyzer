import google.generativeai as genai
import os
from dotenv import load_dotenv
import json

load_dotenv()

genai.configure(
    api_key=os.getenv("GEMINI_API_KEY")
)

model = genai.GenerativeModel(
    model_name="gemini-2.5-flash"
)

def analyze_resume(
    resume_text,
    job_description
):

    prompt = f"""
    Analyze this resume against the job description.

    Return ONLY valid JSON.

    Example format:

    {{
        "match_score": 85,
        "strengths": [
            "Strong Python skills",
            "Good backend experience"
        ],
        "missing_skills": [
            "Docker",
            "CI/CD"
        ],
        "suggestions": [
            "Add more deployment projects",
            "fix the structure and formatting"
        ],
        "summary": "You have good technical knowledge.... i recommend you to apply for this position",
        "structure & formatting": "the structure little bit messy..."
    }}

    Resume:
    {resume_text}

    Job Description:
    {job_description}
    """

    response = model.generate_content(prompt)

    cleaned_text = (
        response.text
        .replace("```json", "")
        .replace("```", "")
        .strip()
    )

    data = json.loads(cleaned_text)

    return data