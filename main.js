// Smooth hover glow effect
const buttons = document.querySelectorAll('.link a');

buttons.forEach(btn => {
  btn.addEventListener('mouseenter', () => {
    btn.style.boxShadow = "0 0 25px #ff00cc";
  });

  btn.addEventListener('mouseleave', () => {
    btn.style.boxShadow = "0 0 12px rgba(255, 0, 140, 0.5)";
  });
});

// Tidak ada animasi gerak container (fix maju mundur)