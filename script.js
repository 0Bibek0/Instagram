const login =document.getElementById("login");
if(login){
    login.addEventListener("submit",function(e){
        e.preventDefault();
        const username = document.getElementById("username").value;
        const password = document.getElementById("password").value;
        if(username === "bibek" && password === "12345"){
            window.location.href = "log.html";
        }else{
            alert("Invalid username or password");
        }
    });
}