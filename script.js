// 1) Wiggle the cat on click (a response to the visitor's action).
const catButton = document.querySelector('.cat-button');
if (catButton) {
    catButton.addEventListener('click', () => {
        catButton.classList.remove('wiggle');
        void catButton.offsetWidth;
        catButton.classList.add('wiggle');
    });
}

// 2) Highlight the nav link for the chapter currently on screen.
const links = document.querySelectorAll('.nav-links a');
const sections = document.querySelectorAll('main section[id]');

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
            const active = link.getAttribute('href') === '#' + entry.target.id;
            if (active) {
                link.setAttribute('aria-current', 'true');
            } else {
                link.removeAttribute('aria-current');
            }
        });
    });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach((section) => observer.observe(section));