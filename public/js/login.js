const loginForm = document.getElementById("loginForm");
const error = document.getElementById("error");

loginForm.addEventListener("submit", function(e){

    e.preventDefault();

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    if(username === "admin" && password === "admin123"){

        alert("Login Successful");

        window.location.href = "/portal";

    }else{

        error.innerText = "Invalid Username or Password";

    }

});