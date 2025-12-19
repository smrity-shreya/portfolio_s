  // Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(link => {
	link.addEventListener('click', e => {
		e.preventDefault();
		document.querySelector(link.getAttribute('href'))
			.scrollIntoView({ behavior: 'smooth' });
	});
});

// Mobile navigation toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.getElementById('main-nav');

toggle.addEventListener('click', () => {
	nav.classList.toggle('open');
});

// Copy email to clipboard
const emailBtn = document.getElementById('email-btn');
const feedback = document.getElementById('copy-feedback');
const email = "smrity6251@gmail.com";

emailBtn.addEventListener('click', () => {
	navigator.clipboard.writeText(email).then(() => {
		feedback.textContent = "Copied!";
		setTimeout(() => feedback.textContent = "", 2000);
	});
});