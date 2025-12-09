// Basic client-side behaviors for the Railway Booking Portal
document.addEventListener("DOMContentLoaded", () => {
  const registrationForm = document.getElementById("registration-form");
  const loginForm = document.getElementById("login-form");
  const bookTicketForm = document.getElementById("book-ticket-form");
  const updateDetailsForm = document.getElementById("update-details-form");
  const registerTrainForm = document.getElementById("register-train-form");
  const adminProfileForm = document.getElementById("admin-profile-form");
  const deleteButtons = document.querySelectorAll(".delete-btn");

  if (registrationForm) {
    registrationForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const password = registrationForm.querySelector("#password");
      const confirmPwd = registrationForm.querySelector("#confirm-password");

      if (!registrationForm.checkValidity()) {
        registrationForm.reportValidity();
        return;
      }

      if (password.value !== confirmPwd.value) {
        alert("Passwords do not match. Please re-enter.");
        confirmPwd.focus();
        return;
      }

      alert("Registration submitted successfully (demo only).");
      registrationForm.reset();
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!loginForm.checkValidity()) {
        loginForm.reportValidity();
        return;
      }
      alert("Login submitted (demo only).");
      loginForm.reset();
    });
  }

  if (bookTicketForm) {
    bookTicketForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!bookTicketForm.checkValidity()) {
        bookTicketForm.reportValidity();
        return;
      }
      alert("Ticket booking submitted (demo only).");
      bookTicketForm.reset();
    });
  }

  if (updateDetailsForm) {
    updateDetailsForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!updateDetailsForm.checkValidity()) {
        updateDetailsForm.reportValidity();
        return;
      }
      const newPassword = updateDetailsForm.querySelector("#new-password");
      const confirmNew = updateDetailsForm.querySelector("#confirm-new-password");
      if (newPassword.value !== confirmNew.value) {
        alert("New passwords do not match.");
        confirmNew.focus();
        return;
      }
      alert("Profile update submitted (demo only).");
      updateDetailsForm.reset();
    });
  }

  if (registerTrainForm) {
    registerTrainForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!registerTrainForm.checkValidity()) {
        registerTrainForm.reportValidity();
        return;
      }
      alert("Train registration submitted (demo only).");
      registerTrainForm.reset();
    });
  }

  if (adminProfileForm) {
    adminProfileForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!adminProfileForm.checkValidity()) {
        adminProfileForm.reportValidity();
        return;
      }
      alert("Admin profile update submitted (demo only).");
      adminProfileForm.reset();
    });
  }

  if (deleteButtons.length) {
    deleteButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const row = button.closest("tr");
        const name = row ? row.children[1].textContent : "this record";
        const shouldDelete = confirm(`Delete ${name}? (demo only)`);
        if (shouldDelete && row) {
          row.remove();
        }
      });
    });
  }
});
