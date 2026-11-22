const container = document.getElementById('sakuraContainer');

for (let i = 0; i < 12; i++) {
    const petal = document.createElement('div');
    petal.className = 'petal';
    

    petal.style.left = (Math.random() * 94 + 3) + '%';
    

    petal.style.width = (Math.random() * 4 + 13) + 'px';
    petal.style.height = (Math.random() * 4 + 16) + 'px';
    

    petal.style.animationDuration = (Math.random() * 5 + 10) + 's';
    petal.style.animationDelay = (Math.random() * 8) + 's';
    
    container.appendChild(petal);
}



//=--=-=--=-=-=---=-=-=---=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=--=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=-=--==-=-=--==-

let transactions = [];

const savedTransactions = localStorage.getItem("transactions");
const expenselist = document.querySelector(".expense-list");




const balanceEdit = document.getElementById("balanceEdit");

const balanceInput = document.getElementById("balanceInput");
const remMoney = document.getElementById("remMoney");
const addItem = document.getElementById("addItem");
const itemform = document.getElementById("itemform");
const itemType = document.getElementById("itemType");
const itemName = document.getElementById("itemName");
const itemAmount = document.getElementById("itemAmount");

const allBtn = document.getElementById("allBtn");
const expenseBtn = document.getElementById("expenseBtn");
const incomeBtn = document.getElementById("incomeBtn");
const totalIncome = document.getElementById("totalIncome");
const totalExpense = document.getElementById("totalExpense");
let startingBalance = 0;

if (savedTransactions !== null) {
    transactions = JSON.parse(savedTransactions);
}

for (let transaction of transactions) {
    displayTransaction(transaction);
}

updateIncome();
updateExpense();
updateBalance();


function editBalance() {
    balanceEdit.style.display = "block";
}

function displayTransaction(transaction) {
    const newItem = document.createElement("div");
    newItem.classList.add("expense-item");
    newItem.dataset.id = transaction.id;
    newItem.innerHTML = `
        <span></span>
        <div>
            <h3>${transaction.name}</h3>
            <p>${transaction.date}</p>
        </div>
        <p class="${transaction.type}">${transaction.type=== "expense" ? "-$" : "+$"}${transaction.amount}</p>
        <button onclick="deleteTransaction(${transaction.id})">🗑️</button>
    `;
    expenselist.appendChild(newItem);
    
}   

function deleteTransaction(id) {
    transactions = transactions.filter(item => item.id !== id);
    localStorage.setItem("transactions", JSON.stringify(transactions));

    const itemToDelete = document.querySelector(`.expense-item[data-id="${id}"]`);

    itemToDelete.remove();

    updateIncome();
    updateExpense();
    updateBalance();
    updateBreakdownChart();
}


function saveBalance() {
    startingBalance = Number(balanceInput.value);
    localStorage.setItem("startingBalance", startingBalance);
    remMoney.textContent = "$" + balanceInput.value;
    balanceEdit.style.display = "none";
}

function updateBalance() {
    const income = Number(totalIncome.textContent.replace("$", ""));
    const expense = Number(totalExpense.textContent.replace("$",""));
    const balance = startingBalance + income - expense;
    remMoney.textContent = "$" + balance;
}

function addNewItem() {
    itemform.style.display = "block";
}

function saveItem() {
    const type = itemType.value;
    const name = itemName.value;
    const amount = itemAmount.value;
    const today = new Date();

    const date = today.toLocaleDateString("en-US", {month: "short", day: "numeric"});


    if(name=="" || amount == "") {
        return;
    }

    const transaction = {
        id: Date.now(),
        type: type,
        name: name,
        amount: Number(amount),
        date: date
    }

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));
    
    displayTransaction(transaction);

    
    updateIncome();
    updateExpense();
    updateBalance();
    updateBreakdownChart();
    itemName.value = "";
    itemAmount.value = "";

    itemform.style.display = "none";
    
}

function showAll() {
    const items = document.querySelectorAll(".expense-item");
    for (let item of items) {
        item.style.display = "flex";
    }
    setActive(allBtn);
}

function showExpenses () {
    const items = document.querySelectorAll(".expense-item");

    for (let item of items) {
        if(item.querySelector(".expense")) {
            item.style.display = "flex";
        }
        else {
            item.style.display = "none";
        }
    }
    setActive(expenseBtn);
}

function showIncome () {
    const items = document.querySelectorAll(".expense-item");

    for (let item of items) {
        if(item.querySelector(".income")) {
            item.style.display = "flex";
        }
        else {
            item.style.display = "none";
        }
    }
    setActive(incomeBtn);
}

function setActive(button) {
    allBtn.classList.remove("active");
    expenseBtn.classList.remove("active");
    incomeBtn.classList.remove("active");

    button.classList.add("active");
}

allBtn.onclick = showAll;
expenseBtn.onclick = showExpenses;
incomeBtn.onclick = showIncome;

function updateIncome () {
    const items = document.querySelectorAll(".expense-item");
    let total = 0;

    for (let item of items) {
        if(item.querySelector(".income")) {
            const amount = Number(
                item.querySelector(".income").textContent.replace("+$", "")
            );
            total += amount;
        }
    }
    totalIncome.textContent = "$" + total;
}

function updateExpense () {
    const items = document.querySelectorAll(".expense-item");
    let total = 0;

    for (let item of items) {
        if(item.querySelector(".expense")) {
            const amount = Number (
                item.querySelector(".expense").textContent.replace("-$", "")
            );
            total += amount;
        }
    }
    totalExpense.textContent = "$" + total;  
}








//SEPERATE ______________________________++++++++++++++_________________+++++++++++++++_______________++++++++++++____________++++++++++++__________++
let goalTitle = "Tuition";
let goalTarget = 3000;
let goalCurrent = 600;


const goaltitleE1 = document.querySelector('.cardheader h2');
const goalFillE1 = document.querySelector('.progressfill');
const goalTextE1 = document.querySelector('.goal span:last-child');


function updateSavingsGoal() {
    let  percentage = (goalCurrent / goalTarget) * 100;
    goalFillE1.style.width = percentage + '%'
    goalTextE1.textContent = `$${goalCurrent} / $${goalTarget}`;
}


const editBtn = document.querySelector('.buttoncss');
const savingsEdit = document.querySelector('.savings-edit');
const inputTitle = document.getElementById('inputGoalTitle');
const inputTarget = document.getElementById('inputGoalTarget');
const inputCurrent = document.getElementById('inputGoalCurrent');
const saveBtn = document.getElementById('saveGoalBtn');



editBtn.addEventListener('click', function() {
    savingsEdit.style.display = 'flex';
    inputTitle.value = goalTitle;
    inputTarget.value = goalTarget;
    inputCurrent.value = goalCurrent;
});


saveBtn.addEventListener('click', function() {
    goalTitle = inputTitle.value;
    goalTarget = Number(inputTarget.value);
    goalCurrent = Number(inputCurrent.value);

    goaltitleE1.textContent = goalTitle;
    updateSavingsGoal();
    savingsEdit.style.display = 'none';
});


// const canvas = document.getElementById('miniChart');
// const ctx = canvas.getContext('2d');
// const breakdownBtn = document.querySelector('.pillon');
// const trendBtn = document.querySelector('.pillbutt');

// trendBtn.addEventListener('click', function() {
//     trendBtn.className = 'pillon';
//     breakdownBtn.className = 'pillbutt';
//     myChart.config.type = 'bar';
//     myChart.data.labels = ['Income','Expenses'];
//     myChart.data.datasets[0].label = 'Amount ($)';
//     myChart.data.datasets[0].data = [3000, 650];
//     myChart.data.datasets[0].backgroundColor = ['#10b981', '#f7255f'];
//     myChart.update();
// });

// const myChart = new Chart(ctx, {
//     type: 'doughnut',
//     data: {
//         labels: [],
//         datasets: [{
//             data: [],
//             backgroundColor: ['#f48fb1', '#ffd1dc', '#e91e63']
//         }]
//     }
// });

// breakdownBtn.addEventListener('click', function() {
//     breakdownBtn.className = 'pillon';
//     trendBtn.className = 'pillbutt';
//     myChart.config.type = 'doughnut';
//     updateBreakdownChart();
    
// });

//------------------------------USAID STARTS HERE-----------------------------
const canvas = document.getElementById('miniChart');
const ctx = canvas.getContext('2d');

const breakdownBtn = document.querySelector('.pillon');
const trendBtn = document.querySelector('.pillbutt');

const myChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
        labels: [],
        datasets: [{
            data: [],
            backgroundColor: ['#f48fb1', '#ffd1dc', '#e91e63']
        }]
    },
    options: {
        plugins: {
            legend: {
                display: true,
                position: "bottom"
            }
        },
        layout: {
            padding: {
                left: 60,
                right: 60
            }
        },
        scales: {
            x: {
                display: true,
                type: "category",
                offset: true
            },
            y: {
                display: true
            }
        }
    }
});

function updateBreakdownChart () {
    let breakdown = {};
    for (let transaction of transactions) {
        if (transaction.type === "expense") {
            if (breakdown[transaction.name]) {
                breakdown[transaction.name] += transaction.amount;
            }
            else {
                breakdown[transaction.name] = transaction.amount;
            }
        }        
    }
    const labels = Object.keys(breakdown);
    const data = Object.values(breakdown);
    const pinkColors = [
        '#f48fb1',
        '#d81b60',
        '#f8bbd0',
        '#e91e63',
        '#ad1457',
        '#f06292',
        '#c2185b',
        '#ec407a'
    ];

    const colors = [];

    for (let i = 0; i < labels.length; i++) {
        colors.push(pinkColors[i % pinkColors.length]);
    }
    if (data.length===0) {
        canvas.style.display = "none";
        return;
    }
    canvas.style.display = "block";

    myChart.config.type = "doughnut";
    myChart.options.plugins.legend.display = true;
    myChart.options.plugins.legend.position = "bottom";
    myChart.options.scales.x.display = false;
    myChart.options.scales.y.display = false;
    
    myChart.data.labels = labels;
    myChart.data.datasets[0].data = data;
    myChart.data.datasets[0].backgroundColor = colors;
    myChart.resize();
    myChart.update();
}

breakdownBtn.addEventListener ('click', function() {
    breakdownBtn.className = 'pillon';
    trendBtn.className = 'pillbutt'
    updateBreakdownChart();
});

updateBreakdownChart();

function updateTrendChart () {
    const income = Number(totalIncome.textContent.replace("$",""));
    const expenses = Number(totalExpense.textContent.replace("$",""));

    if (income === 0 && expenses === 0) {
        canvas.style.display = "none";
    return;
    }

    canvas.style.display = "block";

    myChart.config.type = "bar";
    myChart.options.plugins.legend.display = false;
    myChart.options.scales.x.display = true;
    
    myChart.options.scales.x.grid.display = false;
    myChart.options.scales.y.display = true;

    myChart.data.labels = ["Income", "Expenses"];
    myChart.data.datasets[0].data = [income, expenses];
    

    myChart.data.datasets[0].backgroundColor = ['#10b981', '#f7255f'];
    myChart.data.datasets[0].barPercentage = 0.7;

    myChart.update();
}

trendBtn.addEventListener('click',function() {
    trendBtn.className = 'pillon';
    breakdownBtn.className = 'pillbutt';
    updateTrendChart();
})


const savedBalance = localStorage.getItem("startingBalance");

if (savedBalance !== null) {
    startingBalance = Number(savedBalance);
    updateBalance();
}

