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

// 이스터 에그: 흑백 반전 (선택 상태 기억)
const btn = document.getElementById('invert');
if (localStorage.getItem('inverted') === '1') document.documentElement.classList.add('inverted');
if (btn) {
  const label = () => {
    btn.textContent = document.documentElement.classList.contains('inverted')
      ? 'back to white?' : 'black or white?';
  };
  label();
  btn.addEventListener('click', () => {
    const on = document.documentElement.classList.toggle('inverted');
    localStorage.setItem('inverted', on ? '1' : '0');
    label();
  });
}

