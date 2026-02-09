const progressBars = document.querySelectorAll('.progress-bar');

progressBars.forEach((bar) => {
  const width = bar.style.width;
  bar.style.width = '0%';
  requestAnimationFrame(() => {
    bar.style.transition = 'width 1.4s ease';
    bar.style.width = width;
  });
});
