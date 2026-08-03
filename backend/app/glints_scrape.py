from playwright.sync_api import sync_playwright
import pandas as pd
import time
import re

# url = "https://glints.com/id/opportunities/jobs/recommended"

def login() :
    with sync_playwright() as p:
        login_url="https://glints.com/id/login?"
        context = p.chromium.launch_persistent_context(
            user_data_dir="./user-data",
            headless=True
        )
        page = context.new_page()
        page.goto(login_url)

        input("👉 Login fully, wait until dashboard loads, then press ENTER...")

        context.storage_state(path="auth.json")
        context.close()

def extract_experience(text):
    match = re.search(r"(\d+\s*-\s*\d+)\s*tahun pengalaman", text, re.IGNORECASE)
    return match.group(1) if match else None

def scrape_url_data(url): 
    with sync_playwright() as p:
        context = p.chromium.launch_persistent_context(
            user_data_dir="./user-data",
            headless=False
        )
        
        page = context.new_page()

        page.goto(url)

        # container=page.query_selector('[class*="ForYouTabsc"]')

        page.wait_for_selector('[class*="CompanyAndJobInfo"]')
        page.wait_for_selector('[class*="SkillsContainer"]')
        page.wait_for_selector('[class*="JobRequirementsContainer"]')

        job_tag = page.query_selector('[class*="CompanyAndJobInfo"] [class*="JobOverViewTitle"]')
        job_title = job_tag.inner_text()

        company_tag = page.query_selector('[class*="JobOverViewCompanyName"] a')
        verified_tag = page.query_selector('[aria-label="VIP Verified company badge"] div')
        company = company_tag.inner_text()
        company_link = company_tag.get_attribute("href")
        is_verified = True if verified_tag else False

        skill_tags = page.query_selector_all('[class*="SkillsContainer"] [class*="TagName"]')
        skills = [tag.inner_text().strip() for tag in skill_tags]
        
        req_tags = page.query_selector_all('[class*="JobRequirementsContainer"] [class*="TagContentWrapper"]')
        req = [tag.inner_text().strip() for tag in req_tags]
        jobdesc_tags = page.query_selector_all('[class*="JobDescriptionsc"] [class*="ContentContainer"]')
        jobdesc = []

        for tag in jobdesc_tags:
            text = tag.inner_text().strip()
            jobdesc.append(text)

        results = ({
            "job": job_title,
            "company": company,
            "is_company_verified": is_verified,
            "company_link": company_link,
            "skills": skills,
            "requirement": ", ".join(req),
            "jobdesc": jobdesc[0]
        })    
        
        time.sleep(2)
        context.close()
        # print(results)
    return results

