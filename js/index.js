// ========================== variables ==========================
var signName = document.getElementById("signName");
var signEmail = document.getElementById("signEmail");
var signPass = document.getElementById("signPass");
var signUpBtn = document.getElementById("signUp");
var logEmail = document.getElementById("logEmail");
var logPass = document.getElementById("logPass");
var logInBtn = document.getElementById("logIn");
var welcomeName = document.getElementById("welcomeName");
var signError = document.getElementById("signError");
var logError = document.getElementById("logError");
var regex = {
  signName: /^[A-Z][a-zA-Z ]{2,20}$/,
  signEmail: /^[\w.-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  signPass: /^.{5,20}$/,
};
var users = JSON.parse(localStorage.getItem("usersArray")) || [];

// ========================== events ==========================
if (signUpBtn) {
  signUpBtn.addEventListener("click", function () {
    if (!regex.signName.test(signName.value)) {
      signError.innerText =
        "Name must start with a capital letter and be 3–20 characters long.";

      return;
    }
    if (!regex.signEmail.test(signEmail.value)) {
      signError.innerText =
        "Please enter a valid email address (e.g., example@mail.com).";

      return;
    }
    if (!regex.signPass.test(signPass.value)) {
      signError.innerText = "Password must be between 5 and 20 characters.";

      return;
    }

    var existingUser = users.find(
      (u) => u.email.toLowerCase() === signEmail.value.toLowerCase()
    );

    if (existingUser) {
      signError.innerText =
        "Email already registered. Please use a different email.";

      return;
    }

    var newUser = {
      name: signName.value.trim(),
      email: signEmail.value.trim(),
      password: signPass.value,
    };

    users.push(newUser);
    localStorage.setItem("usersArray", JSON.stringify(users));
    window.location.href = "../index.html";
  });
}

if (logInBtn) {
  logInBtn.addEventListener("click", function () {
    if (!regex.signEmail.test(logEmail.value)) {
      logError.innerText = "Please enter a valid email address.";

      return;
    }

    if (!regex.signPass.test(logPass.value)) {
      logError.innerText = "Password must be between 5 and 20 characters.";

      return;
    }

    var currentUser = users.find(
      (u) =>
        u.email.toLowerCase() === logEmail.value.toLowerCase() &&
        u.password === logPass.value
    );

    if (currentUser) {
      localStorage.setItem("currentUser", JSON.stringify(currentUser));

      window.location.href = "./pages/welcome.html";
    } else {
      logError.innerText = "Incorrect email or password.";
    }
  });
}

// ========================== functions ==========================
if (welcomeName) {
  var currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "../index.html";
  } else {
    welcomeName.innerText = currentUser.name;
  }
}

var logoutBtn = document.getElementById("logoutBtn");
if (logoutBtn) {
  logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("currentUser");
    window.location.href = "../index.html";
  });
}
