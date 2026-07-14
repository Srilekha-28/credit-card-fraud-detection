let transactions = getTransactions();

let fraud = transactions.filter(
    t => t.prediction.includes("Fraudulent")
).length;

let legit = transactions.length - fraud;

/* Dashboard Cards */

document.getElementById("totalCount").innerText =
transactions.length;

document.getElementById("fraudTotal").innerText =
fraud;

document.getElementById("legitTotal").innerText =
legit;


/* ==========================
   PIE CHART
========================== */

let pie = document.getElementById("pieChart");

if(pie){

    let ctx = pie.getContext("2d");

    pie.width = 450;
    pie.height = 350;

    let total =
    transactions.length || 1;

    let fraudAngle =
    (2 * Math.PI * fraud) / total;

    /* Fraud Slice */

    ctx.beginPath();

    ctx.moveTo(200,150);

    ctx.fillStyle = "#ef4444";

    ctx.arc(
        200,
        150,
        110,
        0,
        fraudAngle
    );

    ctx.fill();

    /* Legit Slice */

    ctx.beginPath();

    ctx.moveTo(200,150);

    ctx.fillStyle = "#22c55e";

    ctx.arc(
        200,
        150,
        110,
        fraudAngle,
        2 * Math.PI
    );

    ctx.fill();

    /* Percentages */

    let fraudPercent =
    Math.round((fraud / total) * 100);

    let legitPercent =
    100 - fraudPercent;

    ctx.fillStyle = "white";
   ctx.font = "bold 16px Arial";

ctx.fillText(
    fraudPercent + "%",
    240,
    210
);

ctx.fillText(
    legitPercent + "%",
    140,
    185
);
}


/* ==========================
   BAR CHART
========================== */

let bar =
document.getElementById("barChart");

if(bar){

    let ctx =
    bar.getContext("2d");

    bar.width = 500;
    bar.height = 350;

    /* Fraud Bar */

    ctx.fillStyle = "#ef4444";

    ctx.fillRect(
        100,
        280 - fraud * 40,
        120,
        fraud * 40
    );

    /* Legitimate Bar */

    ctx.fillStyle = "#22c55e";

    ctx.fillRect(
        300,
        280 - legit * 40,
        120,
        legit * 40
    );

    /* Values Above Bars */

    ctx.fillStyle = "white";
    ctx.font = "bold 24px Arial";

    ctx.fillText(
        fraud,
        150,
        270 - fraud * 40
    );

    ctx.fillText(
        legit,
        350,
        270 - legit * 40
    );

    /* Labels Under Bars */

    ctx.font = "18px Arial";

    ctx.fillText(
        "Fraud",
        135,
        320
    );

    ctx.fillText(
        "Legitimate",
        315,
        320
    );
}