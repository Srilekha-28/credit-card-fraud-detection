// REGISTER

const registerForm =
document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener(
"submit",
function(e){

e.preventDefault();

let name =
document.getElementById("name").value;

let email =
document.getElementById("email").value;

let password =
document.getElementById("password").value;

let confirmPassword =
document.getElementById("confirmPassword").value;


// Password Validation

if(password.length < 6){

alert(
"Password must contain at least 6 characters"
);

return;

}

if(password !== confirmPassword){

alert(
"Passwords do not match"
);

return;

}


let users = getUsers();

let exists =
users.find(user=>user.email===email);

if(exists){

alert(
"Email already exists"
);

return;

}


let newUser={

id:Date.now(),

name:name,

email:email,

password:password,

role:"user"

};


users.push(newUser);

saveUsers(users);

alert(
"Registration Successful"
);

window.location="login.html";

});

}



// LOGIN

const loginForm =
document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener(
"submit",
function(e){

e.preventDefault();

let email =
document.getElementById("loginEmail").value;

let password =
document.getElementById("loginPassword").value;


let users = getUsers();

let user =
users.find(
u=>u.email===email &&
u.password===password
);


if(!user){

alert(
"Invalid Credentials"
);

return;

}


setCurrentUser(user);


if(user.role==="admin"){

window.location=
"admin-dashboard.html";

}

else{

window.location=
"user-dashboard.html";

}

});

}