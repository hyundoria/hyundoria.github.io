// 스크롤 시 섹션이 부드럽게 나타남
const io = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

// CV 셀: 모바일(터치)에서는 눌러서 펼치기
document.querySelectorAll('.entry.has-more').forEach((el) => {
  el.setAttribute('tabindex', '0');
  el.addEventListener('click', (ev) => {
    if (ev.target.closest('a')) return;
    el.classList.toggle('open');
  });
});

// 다크 모드: 상단 버튼(.theme-toggle), 선택 기억
const rootEl = document.documentElement;
if (localStorage.getItem('inverted') === '1') rootEl.classList.add('inverted');
const sync = () => {
  const dark = rootEl.classList.contains('inverted');
  document.querySelectorAll('.theme-toggle').forEach((b) => {
    b.setAttribute('aria-pressed', dark ? 'true' : 'false');
    b.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
  });
};
document.querySelectorAll('.theme-toggle').forEach((b) => {
  b.addEventListener('click', () => {
    const on = rootEl.classList.toggle('inverted');
    localStorage.setItem('inverted', on ? '1' : '0');
    sync();
  });
});
sync();
