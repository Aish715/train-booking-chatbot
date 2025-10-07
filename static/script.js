document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');
  const formTitle = document.getElementById('form-title');
  const switchToRegisterBtn = document.getElementById('switch-to-register');
  const switchToLoginBtn = document.getElementById('switch-to-login');

  // Switch to Register Form
  switchToRegisterBtn?.addEventListener('click', () => {
    loginForm.style.display = 'none';
    registerForm.style.display = 'block';
    formTitle.innerText = "Sign Up for an account";
    switchToRegisterBtn.style.display = 'none';
    switchToLoginBtn.style.display = 'inline';
  });

  // Switch to Login Form
  switchToLoginBtn?.addEventListener('click', () => {
    registerForm.style.display = 'none';
    loginForm.style.display = 'block';
    formTitle.innerText = "Sign In to your account";
    switchToLoginBtn.style.display = 'none';
    switchToRegisterBtn.style.display = 'inline';
  });

  // Firebase Registration
  registerForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;

    firebase.auth().createUserWithEmailAndPassword(email, password)
      .then(userCredential => {
        alert("Registration successful!");
        document.getElementById('switch-to-login').click(); // Auto-switch to login form
      })
      .catch(error => {
        alert(error.message);
      });
  });

  // Firebase Login
  loginForm?.addEventListener('submit', e => {
    e.preventDefault();
    const email = document.getElementById('login-username').value;
    const password = document.getElementById('login-password').value;

    firebase.auth().signInWithEmailAndPassword(email, password)
      .then(userCredential => {
        alert("Login successful!");
        // Redirect to your updated home page
        window.location.href = "home2.html";
      })
      .catch(error => {
        alert("Invalid credentials! " + error.message);
      });
  });

  // Load User's Location Map
  function loadUserMap() {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(function(position) {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        const mapSrc = `https://maps.google.com/maps?q=${lat},${lon}&z=13&output=embed`;
        const iframe = document.createElement("iframe");
        iframe.setAttribute("src", mapSrc);
        iframe.setAttribute("width", "100%");
        iframe.setAttribute("height", "100%");
        iframe.setAttribute("frameborder", "0");
        iframe.setAttribute("style", "filter: grayscale(1) contrast(1.2) opacity(0.4); pointer-events: none;");
        document.getElementById("map")?.appendChild(iframe);
      });
    } else {
      console.log("Geolocation not supported by this browser.");
    }
  }

  // Load the map immediately on page load
  loadUserMap();
});
