from fastapi import FastAPI, UploadFile, File, Form
from fastapi.middleware.cors import CORSMiddleware
import shutil
import os
from app.glints_scrape import login, scrape_url_data

from app.pdf_service import extract_text_from_pdf
from app.ai_service import analyze_resume

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
async def home():
    return {
        'status': 'success',
        'message': 'Haloo'
    }

@app.post("/analyze")
def analyze(
    resume: UploadFile = File(...),
    url: str = Form(...)
):
    if os.path.exists("auth.json") == False:
        login()
    
    scrape_results = scrape_url_data(url)
    # print('scrape result')
    print(scrape_results["jobdesc"])

    file_location = f"uploads/{resume.filename}"

    with open(file_location, "wb") as buffer:
        shutil.copyfileobj(resume.file, buffer)

    resume_text = extract_text_from_pdf(file_location)

    analysis = analyze_resume(
        resume_text,
        scrape_results["jobdesc"]
        
    )

    return analysis