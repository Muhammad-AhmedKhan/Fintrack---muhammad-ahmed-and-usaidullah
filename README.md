# FinTrack – Personal Finance Tracker

FinTrack is a personal finance tracking web application designed to help users monitor their income, expenses, and remaining balance through an interactive dashboard.

## Features

- **Financial Dashboard:** View your current balance, total income, and total expenses.
- **Transaction Management:** Add and delete income and expense transactions.
- **Automatic Calculations:** Automatically update balances and financial totals.
- **Financial Analytics:** Visualize spending breakdowns and income-versus-expense trends.
- **Data Persistence:** Save transaction data using browser local storage and an Excel workbook.
- **Python Backend:** Use a Flask API to manage transaction data.

## Technologies Used

**Frontend**
- HTML
- CSS
- JavaScript
- Chart.js

**Backend**
- Python
- Flask
- Flask-CORS
- openpyxl

**Data Storage**
- Browser Local Storage
- Microsoft Excel (.xlsx)

## Project Structure

```text
FinTrack/
├── frontend/
│   ├── Tracker.html
│   ├── tracker.css
│   └── tracker.js
├── backend/
│   ├── app.py
│   ├── excel.py
│   └── budget.xlsx
├── requirements.txt
├── .gitignore
└── README.md
```

## Getting Started

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
cd FinTrack
```

### 2. Set up the Python environment

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

### 3. Start the backend

```bash
python backend/app.py
```

The Flask server runs locally at `http://127.0.0.1:5000`.

### 4. Open the frontend

Open `frontend/Tracker.html` in your browser.

## Future Improvements

- User authentication and individual accounts
- Database integration
- Improved financial reporting
- More detailed budgeting and savings tools
- Cloud-based data synchronization

## Authors

Developed as a collaborative student project.