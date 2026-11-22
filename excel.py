import openpyxl


wb = openpyxl.Workbook()
ws = wb.active

ws.title = "Transactions"
ws.append(["Date","Type", "Name", "Amount"])
wb.save("budget.xlsx")
print("excel file created")