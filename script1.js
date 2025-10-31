const Email = document.querySelector('#email');
const Password = document.querySelector('#password')
const login = document.querySelector('#login')

login.addEventListener('click', (e) => {
   if (e.target.id === 'login'){
        let emailVal = Email.value.trim();
        let passVal = Password.value.trim();
        let errors = [];

        if (emailVal === "") errors.push("Email required");
        if (passVal === "") errors.push("Password required");

        if (errors.length > 0) {
            console.log("Errors:", errors);
        }
        else {
            console.log("login Successful");
            console.log("Email:", emailVal);
            console.log("Password:", passVal);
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

