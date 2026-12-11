from flask import Flask, request, jsonify
from flask_cors import CORS
import openpyxl

app = Flask(__name__)
CORS(app)
import os

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
EXCEL_FILE = os.path.join(BASE_DIR, "budget.xlsx")

@app.route("/add", methods=["POST"])
def add_transaction():
    data = request.get_json()
    wb = openpyxl.load_workbook(EXCEL_FILE)
    ws = wb["Transactions"]
    ws.append([data["date"], data["type"], data["name"], data["amount"], data["id"]])
    wb.save(EXCEL_FILE)
    return jsonify({"status": "saved"})

@app.route("/delete", methods=["POST"])
def delete_transaction():
    data = request.get_json()
    transaction_id = str(data["id"])
    wb = openpyxl.load_workbook(EXCEL_FILE)
    ws = wb["Transactions"]
    for row in ws.iter_rows():
        if str(row[4].value) == transaction_id:
            ws.delete_rows(row[0].row)
            break
    wb.save(EXCEL_FILE)
    return jsonify({"status": "deleted"})

@app.route("/get", methods=["GET"])
def get_transactions():
    wb = openpyxl.load_workbook(EXCEL_FILE)
    ws = wb["Transactions"]
    transactions = []
    for row in ws.iter_rows(min_row=2, values_only=True):
        if row[0] is not None:
            transactions.append({
                "date": row[0],
                "type": row[1],
                "name": row[2],
                "amount": row[3],
                "id": row[4]
            })
    return jsonify(transactions)

if __name__ == "__main__":
    app.run(debug=True)
