const Username = document.getElementById('username');
const Email = document.getElementById('g-mail');
const Password = document.getElementById('password');
const ConfirmPassword = document.getElementById('confirm-password');
const signupBox = document.getElementById('signup');

signupBox.addEventListener('click', function(e) {
    if (e.target.classList.contains('create') || e.target.classList.contains('signBtn')) {

        let usernameVal = Username.value.trim();
        let emailVal = Email.value.trim();
        let passVal = Password.value.trim();
        let confirmVal = ConfirmPassword.value.trim();
        let errors = [];

        if (usernameVal === "") errors.push("Username required");
        if (emailVal === "") errors.push("Email required");
        if (passVal === "") errors.push("Password required");
        if (confirmVal === "") errors.push("Confirm Password required");
        if (passVal !== confirmVal) errors.push("Passwords do not match");

        if (errors.length > 0) {
            console.log("Errors:", errors);
        } else {
            console.log("Signup Successful");
            console.log("Username:", usernameVal);
            console.log("Email:", emailVal);
            console.log("Password:", passVal);
            console.log("Confirm Password:", confirmVal);

        }
    }
});



  // Import the functions you need from the SDKs you need
  import { initializeApp } from "https://www.gstatic.com/firebasejs/12.5.0/firebase-app.js";
  // TODO: Add SDKs for Firebase products that you want to use
  // https://firebase.google.com/docs/web/setup#available-libraries

  // Your web app's Firebase configuration
  const firebaseConfig = {
    apiKey: "AIzaSyBC0Vctbt9ImxGHgBUuyIQEHVuDTUr8VgM",
    authDomain: "signup-128e7.firebaseapp.com",
    projectId: "signup-128e7",
    storageBucket: "signup-128e7.firebasestorage.app",
    messagingSenderId: "524120011057",
    appId: "1:524120011057:web:f670576daebcdc26fd0010"
  };

  // Initialize Firebase
  const app = initializeApp(firebaseConfig);

