let users = getUsers();
let transactions = getTransactions();



// CARDS

document.getElementById(
"totalUsers"
).innerText =
users.length;


document.getElementById(
"totalTransactionsAdmin"
).innerText =
transactions.length;


let fraud =
transactions.filter(
t=>t.prediction.includes(
"Fraudulent"
)
);

document.getElementById(
"fraudCountAdmin"
).innerText =
fraud.length;


let accuracy =
transactions.length===0
?
100
:
Math.round(
((transactions.length-fraud.length)
/transactions.length)*100
);

document.getElementById(
"accuracy"
).innerText =
accuracy+"%";



// USERS TABLE

function loadUsers(){

let body =
document.getElementById(
"userTable"
);

body.innerHTML="";

let keyword =
document.getElementById(
"userSearch"
).value.toLowerCase();

users.filter(
u=>
u.name.toLowerCase()
.includes(keyword)
).forEach(user=>{

body.innerHTML+=`

<tr>

<td>${user.name}</td>

<td>${user.email}</td>

<td>${user.role}</td>

<td>

<button onclick=
"deleteUser(${user.id})">

Delete

</button>

</td>

</tr>

`;

});

}


function deleteUser(id){

if(confirm("Delete user?")){

users =
users.filter(
u=>u.id!==id
);

saveUsers(users);

loadUsers();

}

}



document.getElementById(
"userSearch"
).addEventListener(
"keyup",
loadUsers
);

loadUsers();




// TRANSACTIONS

function loadTransactions(){

let body =
document.getElementById(
"transactionTable"
);

body.innerHTML="";

let search =
document.getElementById(
"transactionSearch"
).value.toLowerCase();

transactions.filter(
t=>
t.location.toLowerCase()
.includes(search)
).forEach(t=>{

body.innerHTML+=`

<tr>

<td>${t.amount}</td>

<td>${t.location}</td>

<td>${t.riskLevel}</td>

<td>${t.prediction}</td>

</tr>

`;

});

}


document.getElementById(
"transactionSearch"
).addEventListener(
"keyup",
loadTransactions
);

loadTransactions();




// SUSPICIOUS TABLE

let suspicious =
document.getElementById(
"suspiciousTable"
);

fraud.forEach(t=>{

suspicious.innerHTML += `

<tr>

<td>${t.id}</td>

<td>${t.amount}</td>

<td>${t.riskLevel}</td>

</tr>

`;

});
let chart =
document.getElementById(
"lineChart"
);

if(chart){

let ctx =
chart.getContext("2d");

ctx.beginPath();

ctx.moveTo(50,250);

transactions.forEach(
(t,index)=>{

ctx.lineTo(
50+(index*50),
250-(t.score*2)
);

});

ctx.strokeStyle="blue";

ctx.stroke();

}