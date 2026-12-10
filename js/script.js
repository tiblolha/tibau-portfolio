const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('.nav-links');
if (toggle) {
  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });
}
document.querySelectorAll('.nav-links a').forEach(a => {
  a.addEventListener('click', () => links?.classList.remove('open'));
});

// Phone number copy to clipboard
const phoneCopyBtn = document.getElementById('phone-copy');
if (phoneCopyBtn) {
  phoneCopyBtn.addEventListener('click', async () => {
    const phoneNumber = '+32 467 02 43 92';
    try {
      await navigator.clipboard.writeText(phoneNumber);
      
      // Show feedback
      const originalTitle = phoneCopyBtn.title;
      phoneCopyBtn.title = 'Copied!';
      phoneCopyBtn.style.transform = 'scale(1.1)';
      
      setTimeout(() => {
        phoneCopyBtn.title = originalTitle;
        phoneCopyBtn.style.transform = '';
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
      phoneCopyBtn.title = 'Failed to copy';
    }
  });
}
