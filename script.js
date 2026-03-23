const toggleThemeBtn = document.getElementById('toggleThemeBtn');
toggleThemeBtn?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  if (document.body.classList.contains('dark')) {
    toggleThemeBtn.textContent = '라이트 모드';
  } else {
    toggleThemeBtn.textContent = '다크 모드 토글';
  }
});

// 스크롤 시 네비게이션 현재 섹션 강조
const navLinks = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main .card');

function updateActiveNav() {
  const scrollY = window.pageYOffset;
  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 140;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute('id');
    if (!sectionId) return;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove('active'));
      const target = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
      target?.classList.add('active');
    }
  });
}

window.addEventListener('scroll', updateActiveNav);
window.addEventListener('load', () => {
  updateActiveNav();
  document.documentElement.style.scrollBehavior = 'smooth';
});