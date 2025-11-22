document.getElementById("subscribe-btn").addEventListener("click", function () {
  const email = document.getElementById("email").value.trim();
  const errorMsg = document.getElementById("error-msg");

  // Регулярний вираз (вимога завдання)
  const regex = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;

  if (!regex.test(email)) {
    errorMsg.textContent = "Please enter the valid email";
    return;
  }

  // Якщо валідно – показуємо Success діалог
  errorMsg.textContent = "";
  document.getElementById("form-container").style.display = "none";

  const dialog = document.getElementById("successDialog");
  document.getElementById("successMsg").innerHTML =
    `Your subscription has been placed for your <b>${email}</b>!`;

  dialog.showModal();
});

// Закриття діалогу
document.getElementById("closeDialog").addEventListener("click", function () {
  document.getElementById("successDialog").close();
});
