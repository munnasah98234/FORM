document.getElementById("RegisterForm").adddEventListener("submit",function(event){
    event.preventDefault();
    let username=document.getElementById("username").value.trim();
    let Email=document.getElementById("Email").value.trim();
    let password=document.getElementById("password").value.trim();
    let confirmpassoword=document.getElementById("confirmpassword").value.trim();
    let Address=document.getElementById("Address").value.trim();

    let message =document.getElementById("message");

    if(username===""){
    message.innerText="username is required";
    return ;
}
if(Email===""){
    message.innerText="Email is required";
    return ;
}
if(password.length < 6){
    message.innertext="password must be at least 6 characters";
    return ;
}
if(password!==confirmpassword){
    message.innertext="password do not match";
    return ;
}
if(Addresss===""){
    message,innertext="Address is required";
    return ;
}

messageinnertext="Registration successful!";

});



