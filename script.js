// Initialize Lucide Icons
lucide.createIcons();

// Set Current Year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile Menu Toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

let isMenuOpen = false;

menuBtn.addEventListener('click', () => {
  isMenuOpen = !isMenuOpen;
  if (isMenuOpen) {
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('flex');
    menuBtn.innerHTML = '<i data-lucide="x" class="w-7 h-7"></i>';
    lucide.createIcons();
  } else {
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    menuBtn.innerHTML = '<i data-lucide="menu" class="w-7 h-7"></i>';
    lucide.createIcons();
  }
});

// Close mobile menu when clicking a link
const mobileLinks = document.querySelectorAll('.mobile-link');
mobileLinks.forEach(link => {
  link.addEventListener('click', () => {
    isMenuOpen = false;
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('flex');
    menuBtn.innerHTML = '<i data-lucide="menu" class="w-7 h-7"></i>';
    lucide.createIcons();
  });
});

// Navbar Scroll Effect
const header = document.getElementById('main-header');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    header.classList.add('shadow-md', 'py-2');
    header.classList.remove('py-4');
  } else {
    header.classList.remove('shadow-md', 'py-2');
    header.classList.add('py-4');
  }
});