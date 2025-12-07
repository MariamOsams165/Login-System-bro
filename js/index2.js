// SELECT INPUTS
var signinInputmail = document.getElementById("signinEmail");
var signinInputpass = document.getElementById("signinPassword");
var signinButton = document.getElementById("signinButton");

var signupInputmail = document.getElementById("signupMailInput");
var signupInputpass = document.getElementById("signupPasswordInput");
var signupInputname = document.getElementById("signupNameInput");
var signupButton = document.getElementById("signupButton");

// REGEX
var nameRegex = /^[A-Za-z]{3,}$/;
var emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
var passwordRegex =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

// USERS DATA
var users = JSON.parse(localStorage.getItem("users")) || [];

// SIGN UP BTN
if (signupButton) {
  signupButton.addEventListener("click", function () {
    signUp();
  });
}

// SIGNUP FUNCTION
function signUp() {
  if (!nameValidate() || !emailValidate() || !passwordValidate()) {
    return;
  }

  if (emailExist(signupInputmail.value)) {
    document.querySelector(".email-exist").classList.remove("d-none");
    return;
  }

  var user = {
    name: signupInputname.value,
    email: signupInputmail.value,
    password: signupInputpass.value,
  };

  users.push(user);
  localStorage.setItem("users", JSON.stringify(users));

  document.querySelector(".success-msg").classList.remove("d-none");
  window.location.href = "../index.html"; // عدّليها حسب مكان الملف
}

// VALIDATION
function nameValidate() {
  if (nameRegex.test(signupInputname.value)) {
    document.querySelector(".name-error").classList.add("d-none");
    return true;
  }
  document.querySelector(".name-error").classList.remove("d-none");
  return false;
}

function emailValidate() {
  if (emailRegex.test(signupInputmail.value)) {
    document.querySelector(".email-error").classList.add("d-none");
    return true;
  }
  document.querySelector(".email-error").classList.remove("d-none");
  return false;
}

function passwordValidate() {
  if (passwordRegex.test(signupInputpass.value)) {
    document.querySelector(".password-error").classList.add("d-none");
    return true;
  }
  document.querySelector(".password-error").classList.remove("d-none");
  return false;
}

// CHECK EMAIL FUNCTION
function emailExist(email) {
  return users.some((u) => u.email === email);
}

// LOGIN EMPTY VALIDATION
function isloginEmpty() {
  if (signinInputmail.value === "" || signinInputpass.value === "") {
    document.querySelector(".required").classList.remove("d-none");
    return false;
  }
  return true;
}

// LOGIN FUNCTION
function login() {
  if (!isloginEmpty()) return;

  var foundUser = users.find(
    (u) =>
      u.email === signinInputmail.value &&
      u.password === signinInputpass.value
  );

  if (foundUser) {
    document.querySelector(".incorrect-message").classList.add("d-none");
    document.querySelector(".required").classList.add("d-none");

    localStorage.setItem("user", JSON.stringify(foundUser));

    signinInputmail.value = "";
    signinInputpass.value = "";

    window.location.href = "../home.html"; // عدّلي المصار حسب مكان الصفحة
    return;
  }

  document.querySelector(".required").classList.add("d-none");
  document.querySelector(".incorrect-message").classList.remove("d-none");
}

// LOGIN BUTTON LISTENER
if (signinButton) {
  signinButton.addEventListener("click", function () {
    login();
  });
}
