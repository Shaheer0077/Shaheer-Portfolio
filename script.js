const PROFILE = {
  name: "Shaheer",
  bio: "I’m a passionate web developer focused on creating responsive, modern, and user-friendly websites.",
  email: "shaheerrajpoot07@gmail.com",
  initials: "SR"
};

document.getElementById('name').textContent = PROFILE.name;
document.getElementById('bio').textContent = PROFILE.bio;
document.querySelector('.brand .logo').textContent = PROFILE.initials;
document.querySelectorAll('a[href^="mailto"]').forEach(el => {
  el.href = 'mailto:' + PROFILE.email;
  el.textContent = PROFILE.email;
});
document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contactForm').addEventListener('submit', (e)=>{
  e.preventDefault();
  const n = document.getElementById('inputName').value || 'Friend';
  const em = document.getElementById('inputEmail').value || 'no-reply';
  const msg = document.getElementById('inputMessage').value || '';
  alert(`Thanks ${n}! This demo doesn't actually send email.\n\nTo: ${PROFILE.email}\nFrom: ${em}\n\n${msg}`);
});

// Fade-in animation on page load
window.addEventListener("load", () => {
  document.querySelectorAll(".fade-in").forEach(el => {
    el.classList.add("show");
  });
});

// Scroll reveal animation
function revealOnScroll() {
  const reveals = document.querySelectorAll(".reveal");
  const windowHeight = window.innerHeight;

  reveals.forEach(el => {
    const elementTop = el.getBoundingClientRect().top;
    if (elementTop < windowHeight - 50) {
      el.classList.add("active");
    }
  });
}
window.addEventListener("scroll", revealOnScroll);
