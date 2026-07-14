// Initialize default admin

if (!localStorage.getItem("users")) {

    let users = [

        {
            id:1,
            name:"Administrator",
            email:"admin@fraud.com",
            password:"admin123",
            role:"admin"
        }

    ];

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

}


// USERS

function getUsers(){

    return JSON.parse(
        localStorage.getItem("users")
    ) || [];

}

function saveUsers(users){

    localStorage.setItem(
        "users",
        JSON.stringify(users)
    );

}


// CURRENT USER

function setCurrentUser(user){

    localStorage.setItem(
        "currentUser",
        JSON.stringify(user)
    );

}

function getCurrentUser(){

    return JSON.parse(
        localStorage.getItem("currentUser")
    );

}

function logout(){

    localStorage.removeItem(
        "currentUser"
    );

    window.location="login.html";

}
if(!localStorage.getItem("transactions")){
    localStorage.setItem(
        "transactions",
        JSON.stringify([])
    );
}

function getTransactions(){
    return JSON.parse(
        localStorage.getItem("transactions")
    ) || [];
}

function saveTransactions(data){
    localStorage.setItem(
        "transactions",
        JSON.stringify(data)
    );
}