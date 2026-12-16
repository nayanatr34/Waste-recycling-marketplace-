import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import {
  getAuth,
  RecaptchaVerifier,
  signInWithPhoneNumber
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyD1YGDBYDvBthrGugWcby7bUwAP-xpSi7w",
  authDomain: "waste-recycling-marketpl-2c41d.firebaseapp.com",
  projectId:  "waste-recycling-marketpl-2c41d",
  storageBucket: "waste-recycling-marketpl-2c41d.firebasestorage.app",
  messagingSenderId: "648563643395",
  appId: "1:648563643395:web:4a7ef7974f76109af8aa36",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

let confirmationResult;

window.sendOTP = async function () {
  const phone = document.getElementById("phone").value.trim();

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Enter valid 10 digit phone number");
    return;
  }

  try {
    window.recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      {}
    );

    await window.recaptchaVerifier.render();

    confirmationResult = await signInWithPhoneNumber(
      auth,
      "+91" + phone,
      window.recaptchaVerifier
    );

    document.getElementById("otp-section").style.display = "block";
    document.getElementById("message").innerText = "OTP sent successfully!";
  } catch (error) {
    document.getElementById("message").innerText = error.message;
  }
};

window.verifyOTP = async function () {
  const otp = document.getElementById("otp").value.trim();

  if (!confirmationResult || !/^[0-9]{6}$/.test(otp)) {
    alert("Enter valid OTP");
    return;
  }

  try {
    await confirmationResult.confirm(otp);
    document.getElementById("message").innerText = "Login successful!";
  } catch (error) {
    document.getElementById("message").innerText = error.message;
  }
};
