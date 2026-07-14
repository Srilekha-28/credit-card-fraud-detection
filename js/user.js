let transactions =
getTransactions();

document.getElementById(
"totalTransactions"
).innerText =
transactions.length;


let fraud =
transactions.filter(
t=>t.prediction.includes(
"Fraudulent"
)
);

document.getElementById(
"fraudCount"
).innerText =
fraud.length;


document.getElementById(
"legitCount"
).innerText =
transactions.length - fraud.length;