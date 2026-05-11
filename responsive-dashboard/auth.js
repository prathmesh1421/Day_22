const forms = document.querySelectorAll("form");

forms.forEach((form) => {

  form.addEventListener("submit", (e) => {

    e.preventDefault();

    alert("Successfully Submitted!");

    window.location.href = "index.html";

  });

});
