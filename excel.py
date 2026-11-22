import openpyxl


wb = openpyxl.Workbook()
ws = wb.active

ws.title = "Transactions"
ws.append("data")
