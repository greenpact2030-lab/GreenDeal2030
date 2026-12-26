
// Progressive reveal for the expanded institution directory.
document.querySelectorAll('.uni-detail, .supporting-orgs').forEach(item => {
  item.style.opacity = '0';
  revealObserver.observe(item);
});
