
const menuToggle = document.getElementById('menuToggle');
const navigation = document.getElementById('navigation');

// MOBILE NAVIGATION
if (menuToggle && navigation) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('active');

    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );

    menuToggle.textContent = isOpen ? '✕' : '☰';
  });

  // CLOSE MENU AFTER CLICKING A LINK
  navigation.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navigation.classList.remove('active');

      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');

      menuToggle.textContent = '☰';
    });
  });
}

// AUTOMATIC COPYRIGHT YEAR
const yearElement = document.getElementById('year');

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}
