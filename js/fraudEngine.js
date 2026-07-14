const form = document.getElementById(
"transactionForm"
);

if(form){

form.addEventListener("submit",function(e){

e.preventDefault();

let amount =
Number(
document.getElementById("amount").value
);

let location =
document.getElementById("location").value;

let time =
document.getElementById("time").value;

let frequency =
Number(
document.getElementById("frequency").value
);

let score = 0;

let reasons=[];


// Rule 1

if(amount > 50000){

score += 40;

reasons.push(
"High transaction amount"
);

}


// Rule 2

if(location !== "India"){

score += 20;

reasons.push(
"Unusual location"
);

}


// Rule 3

let hour =
parseInt(
time.split(":")[0]
);

if(hour < 5){

score += 20;

reasons.push(
"Odd transaction time"
);

}


// Rule 4

if(frequency > 5){

score += 20;

reasons.push(
"Multiple transactions"
);

}


let riskLevel="Low";

if(score>=60){

riskLevel="High";

}
else if(score>=30){

riskLevel="Medium";

}


let prediction =
score>=60
?
"Suspicious/Fraudulent Transaction"
:
"Legitimate Transaction";

let confidence =
score >= 60 ? "95%" :
score >= 30 ? "75%" :
"99%";


let transaction={

id:Date.now(),

amount,

location,

time,

frequency,

score,

riskLevel,

prediction,

reasons

};


let transactions =
getTransactions();

transactions.push(
transaction
);

saveTransactions(
transactions
);

localStorage.setItem(
"latestResult",
JSON.stringify(transaction)
);

window.location=
"results.html";

});

}

// RESULT PAGE

let result =
JSON.parse(localStorage.getItem("latestResult"));

if(result && document.getElementById("prediction")){

document.getElementById("prediction").innerText =
result.prediction;

document.getElementById("riskScore").innerText =
result.score;

document.getElementById("riskLevel").innerText =
result.riskLevel;


// Confidence

let confidence;

if(result.score >= 60){

confidence = "95%";

}
else if(result.score >=30){

confidence = "75%";

}
else{

confidence = "99%";

}

document.getElementById("confidence").innerText =
confidence;


// Reasons

let ul = document.getElementById("reasons");

ul.innerHTML = "";

if(result.reasons && result.reasons.length > 0){

    result.reasons.forEach(reason => {

        ul.innerHTML += `
        <li>
            🚨 ${reason}
        </li>
        `;

    });

}
else{

    ul.innerHTML = `
    <li class="safe-message">
        ✅ No suspicious indicators detected.
    </li>
    `;

}

}