let transactions = getTransactions();


function loadTable(){

let body =
document.getElementById(
"historyBody"
);

if(!body) return;

body.innerHTML="";

let search =
document.getElementById(
"searchInput"
).value.toLowerCase();

let risk =
document.getElementById(
"filterRisk"
).value;


let filtered =
transactions.filter(t=>{

let matchSearch =
t.location.toLowerCase()
.includes(search);

let matchRisk =
risk===""
|| t.riskLevel===risk;

return matchSearch &&
matchRisk;

});




filtered.forEach(t=>{

body.innerHTML += `

<tr>

<td>${t.id}</td>

<td>${t.amount}</td>

<td>${t.location}</td>

<td>${t.riskLevel}</td>

<td>${t.prediction}</td>

<td>

<button onclick=
"deleteTransaction(${t.id})">

Delete

</button>

</td>

</tr>

`;

});

}


function deleteTransaction(id){

if(confirm("Delete transaction?")){

transactions =
transactions.filter(
t=>t.id!==id
);

saveTransactions(
transactions
);

loadTable();

}

}





if(document.getElementById(
"historyBody"
)){

loadTable();

document.getElementById(
"searchInput"
).addEventListener(
"keyup",
loadTable
);

document.getElementById(
"filterRisk"
).addEventListener(
"change",
loadTable
);

}