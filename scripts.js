window.onscroll = function () {
  const navbar = document.getElementById("navbar");

  // If scrolled more than 50px from the top
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
};
