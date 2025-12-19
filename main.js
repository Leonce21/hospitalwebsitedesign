document.addEventListener('DOMContentLoaded', () => {
lucide.createIcons();
});

  const menuButton = document.getElementById("mobile-menu-button");
  const mobileMenu = document.getElementById("mobile-menu");
  let open = false;

  menuButton.addEventListener("click", () => {
    open = !open;
    mobileMenu.classList.toggle("hidden", !open);

    // Toggle icon dynamically
    const icon = menuButton.querySelector("i");
    icon.setAttribute("data-lucide", open ? "x" : "menu");
    lucide.createIcons();
  });