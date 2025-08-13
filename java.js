
document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll("nav a");

  navLinks.forEach(link => {
    link.addEventListener("click", event => {
      event.preventDefault();
      const targetId = link.getAttribute("href").substring(1);
      const targetSection = document.getElementById(targetId);
      if (targetSection) {
        window.scrollTo({
          top: targetSection.offsetTop - 60,
          behavior: "smooth"
        });
      }
    });
  });

  const headerTitle = document.querySelector("header h1");
  headerTitle.style.opacity = 0;
  setTimeout(() => {
    headerTitle.style.transition = "opacity 2s";
    headerTitle.style.opacity = 1;
  }, 300);
});
