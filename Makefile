install-frontend:
	cd frontend && npm install

install-backend:
	pip install -r ./backend/requirements.txt

run-dev: 
	cd ./backend uvicorn app.main:app --reload