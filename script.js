let currentCaptcha = "";

function generateCaptcha() {
    const chars = "0123456789ABCDEF";
    currentCaptcha = "";
    for (let i = 0; i < 6; i++) {
        currentCaptcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    document.getElementById("captchaCode").innerText = currentCaptcha;
}

function nextStep(step) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));
    document.getElementById(`step${step}`).classList.add('active');
    if(step === 2) generateCaptcha();
}

function validateCaptcha() {
    const val = document.getElementById("captchaInput").value.toUpperCase();
    if(val === currentCaptcha) nextStep(3);
    else {
        alert("Verification Failed");
        generateCaptcha();
    }
}

function finish() {
    const card = document.getElementById("authCard");
    card.style.boxShadow = "0 0 100px #00ff88";
    card.innerHTML = "<div class='icon'>✅</div><h2>Access Granted</h2><p style='color:#aaa'>Welcome to the Quantum Network</p>";
}


document.querySelectorAll('.otp').forEach((input, index, inputs) => {
    input.addEventListener('input', () => {
        if (input.value.length === 1 && index < 3) inputs[index + 1].focus();
    });
});