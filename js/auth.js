/**
 * Auth pages: handle form submit (prevent default, show message or redirect)
 * Replace with real API calls when backend is ready.
 */
(function () {
  var loginForm = document.getElementById('login-form');
  var signupForm = document.getElementById('signup-form');

  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Placeholder: show message. Replace with real login API.
      alert('Log in is not connected to a server yet. Connect your backend to handle this form.');
    });
  }

  if (signupForm) {
    signupForm.addEventListener('submit', function (e) {
      e.preventDefault();
      // Placeholder: show message. Replace with real signup API.
      alert('Create Account is not connected to a server yet. Connect your backend to handle this form.');
    });
  }
})();
