const inpt = document.getElementById("fname");

inpt.addEventListener("blur", function () {
  inpt.value = inpt.value.toUpperCase();
});
