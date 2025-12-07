// select input
var signinInputmail =document.getElementById("signinEmail");
var signinInputpass =document.getElementById("signinPassword");
var signinButton =document.getElementById("signinButton");
var signupInputmail = document.getElementById("signupMailInput" );
var signupInputpass = document.getElementById("signupPasswordInput");
var signupInputname = document.getElementById("signupNameInput");
var signupButton =document.getElementById("signupButton");
var logOutButton =document.getElementById("logout")




// regex
var nameRegex =/^[A-Za-z]{3,}$/;
var emailRegex =  /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
var passwordRegex = /^(?=.*[A-Z])(?=.*\d).{8,}$/;




var users = JSON.parse(localStorage.getItem("users")) || [];
//  addeventlistener
if(signupButton){

 signupButton.addEventListener("click" , function(){
    signUp()
 }) ;  
}

function signUp(){

var user = {
name: signupInputname.value,
email: signupInputmail.value,
password : signupInputpass.value,

};
  if (emailExist()) {
    document.querySelector(".email-exist").classList.remove("d-none");
    return;
  }
    if (
    nameValidate() &&
    emailValidate() &&
    passwordValidate() &&
    !emailExist()
  ) {
    users.push(user);
    // save at local storage
    localStorage.setItem("users", JSON.stringify(users));
    document.querySelector(".success-msg").classList.remove("d-none");
    document.querySelector(".name-error").classList.add("d-none");
    document.querySelector(".email-error").classList.add("d-none");
    document.querySelector(".password-error").classList.add("d-none");
    window.location.href = './index.html';
  }

}

function nameValidate(){
    if(nameRegex.test(signupInputname.value)){
        document.querySelector(".name-error").classList.add("d-none");
        return true;
    }
    else{
       document.querySelector(".name-error").classList.remove("d-none"); 
       return false; 
    }
}

function emailValidate(){
    if(emailRegex.test(signupInputmail.value)){
        document.querySelector(".email-error").classList.add("d-none");
        return true;
    }
    else{
       document.querySelector(".email-error").classList.remove("d-none"); 
       return false; 
    }
}

function passwordValidate(){
    if(passwordRegex.test(signupInputpass.value)){
        document.querySelector(".password-error").classList.add("d-none");
        return true;
    }
    else{
       document.querySelector(".password-error").classList.remove("d-none"); 
       return false; 
    }
}

function emailExist(){

for( var i=0 ; i< users.length ; i++) {

    if(users[i].email === signupInputmail.value ){

  document.querySelector(".email-exist").classList.remove("d-none");
        return true;
    }
   
    }
    
       document.querySelector(".email-exist").classList.add("d-none"); 
       return false; 
    
}



function isloginEmpty(){
    if(signinInputmail.value === "" || signinInputpass.value === ""){
        document.querySelector(".required").classList.remove("d-none")
        return false;
    }
    else{
        return true;
    }
}






function login(){
if(!isloginEmpty()){
    return;
}
var login ={
    email: signinInputmail.value,
    password : signinInputpass.value,

};
for(var i =0 ;i< users.length; i++){
    if(users[i].email == signinInputmail.value&& users[i].password== signinInputpass.value){
        document.querySelector(".incorrect-message").classList.add("d-none");
        document.querySelector(".required").classList.add("d-none");
        localStorage.setItem("user", JSON.stringify(users[i]));
        signinInputmail.value = "";
        signinInputpass.value = "";
         window.location.href = './home.html';
         return;
    }
}
   document.querySelector(".incorrect-message").classList.remove("d-none");
        document.querySelector(".required").classList.add("d-none");
}

if(signinButton){
    signinButton.addEventListener("click" , function(){
login();
    })
}





// home bage

logOutButton.addEventListener("click" , function(){
    logout()
})

var user = localStorage.JSON.parse(localStorage.getItem("user"));
document.getElementById("userName").innerHTML = user.name;

function logout()
{
    localStorage.removeItem("user");
    window.location.href = './index.html';
}