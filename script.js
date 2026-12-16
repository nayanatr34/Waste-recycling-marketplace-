
function sendOTP() {
  const phone = document.getElementById("phone").value;

  if (!/^[0-9]{10}$/.test(phone)) {
    alert("Enter a valid 10 digit phone number");
    return;
  }

  document.getElementById("otp-section").style.display = "block";

  document.getElementById("message").innerText =
    "Phone number accepted. Firebase OTP setup is required.";
}

function verifyOTP() {
  alert("Real OTP verification will be connected using Firebase.");
}
