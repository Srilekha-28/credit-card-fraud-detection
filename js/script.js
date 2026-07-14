// Dark Mode

const themeBtn = document.getElementById("themeBtn");

if(localStorage.getItem("theme")==="light"){
    document.body.classList.add("light");
}

themeBtn.addEventListener("click",()=>{

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        localStorage.setItem("theme","light");
        themeBtn.innerHTML="☀️";
    }
    else{
        localStorage.setItem("theme","dark");
        themeBtn.innerHTML="🌙";
    }

});