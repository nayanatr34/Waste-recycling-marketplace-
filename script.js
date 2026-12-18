
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

// Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyD1YGDBYDvBthrGugWcby7bUwAP-xpSi7w",
  authDomain: "waste-recycling-marketpl-2c41d.firebaseapp.com",
  projectId: "waste-recycling-marketpl-2c41d",
  storageBucket: "waste-recycling-marketpl-2c41d.firebasestorage.app",
  messagingSenderId: "648563643395",
  appId: "1:648563643395:web:4a7ef7974f76109af8aa36"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let confirmationResult = null;
let recaptchaVerifier = null;

// Send OTP
window.sendOTP = async function () {
  const phone = document.getElementById("phone").value.trim();
  const message = document.getElementById("message");

  if (!/^[0-9]{10}$/.test(phone)) {
    message.innerText = "Enter valid 10 digit phone number";
    return;
  }

  try {
    message.innerText = "Sending OTP...";

    if (!recaptchaVerifier) {
      recaptchaVerifier = new RecaptchaVerifier(
        auth,
        "recaptcha-container",
        {
          size: "normal"
        }
      );
    }

    await recaptchaVerifier.render();

    confirmationResult = await signInWithPhoneNumber(
      auth,
      "+91" + phone,
      recaptchaVerifier
    );

    document.getElementById("otp-section").style.display = "block";
    message.innerText = "OTP sent successfully!";
  } catch (error) {
    console.error(error);
    message.innerText = error.code + ": " + error.message;

    if (recaptchaVerifier) {
      recaptchaVerifier.clear();
      recaptchaVerifier = null;
    }
  }
};

// Verify OTP
window.verifyOTP = async function () {
  const otp = document.getElementById("otp").value.trim();
  const message = document.getElementById("message");

  if (!confirmationResult) {
    message.innerText = "First send OTP";
    return;
  }

  if (!/^[0-9]{6}$/.test(otp)) {
    message.innerText = "Enter valid 6 digit OTP";
    return;
  }

  try {
    await confirmationResult.confirm(otp);window.location.href = "main.html";
    message.innerText = "Login successful!";
  } catch (error) {
    message.innerText = error.code + ": " + error.message;
  }
};
    
