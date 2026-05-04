document.addEventListener("DOMContentLoaded", function () {

  // Select elements
  const colorBox = document.getElementById("color-box");
  const button = document.getElementById("change-color-btn");

  // Function to generate random color
  function getRandomColor() {
    let letters = "0123456789ABCDEF";
    let color = "#";

    for (let i = 0; i < 6; i++) {
      color += letters[Math.floor(Math.random() * 16)];
    }

    return color;
  }

  // Change color on button click
  button.addEventListener("click", function () {
    colorBox.style.backgroundColor = getRandomColor();
  });

});