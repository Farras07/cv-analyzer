install-frontend:
	cd templates && npm install

install-backend:
	pip install requirements.txt

run-dev: 
	uvicorn app.main:app --reload && cd templates npm run dev