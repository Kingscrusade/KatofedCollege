// 1. Mobile Menu Toggle Logic (safe guards)
const menuBtn = document.querySelector('#mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuBtn && navLinks) {
    const toggleMenu = () => {
        menuBtn.classList.toggle('active');
        navLinks.classList.toggle('active');
    };
    menuBtn.addEventListener('click', toggleMenu);

    // Close menu when a link is clicked (important for UX)
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });

    // Close menu if user clicks outside of it
    document.addEventListener('click', (e) => {
        if (!menuBtn.contains(e.target) && !navLinks.contains(e.target)) {
            menuBtn.classList.remove('active');
            navLinks.classList.remove('active');
        }
    });
}

// 2. Magnetic Button Effect for "Apply Now" (guarded)
const magneticBtn = document.querySelector('.magnetic');
if (magneticBtn) {
    magneticBtn.addEventListener('mousemove', (e) => {
        const rect = magneticBtn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        magneticBtn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
    });
    magneticBtn.addEventListener('mouseleave', () => magneticBtn.style.transform = 'translate(0,0)');
}

// 3. Scroll Reveal Animation Trigger
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
        }
    });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

/* --- 4. CONTACT FORM LOGIC --- */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
    contactForm.addEventListener('submit', async function(e) {
        e.preventDefault(); // Stop page from refreshing

        const formData = new FormData(this);

        try {
            const response = await fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                alert("Success! Your message has been sent to Katofed College.");
                this.reset(); // Clears all fields including the dropdown
            } else {
                alert("Oops! There was a problem sending your message. Please try again.");
            }
        } catch (error) {
            alert("Connection error. Please check your internet and try again.");
        }
    });
}


// 5. Footer year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// 6. Auth Check & Session Management
(async () => {
    try {
        const res = await fetch('/api/me');
        if (res.ok) {
            const data = await res.json();
            const user = data.user;
            
            // Show user links, hide login
            const authLinks = document.getElementById('auth-links');
            const userLinks = document.getElementById('user-links');
            if (authLinks) authLinks.style.display = 'none';
            if (userLinks) {
                userLinks.style.display = 'block';
                const userNameEl = document.getElementById('user-name');
                if (userNameEl) userNameEl.textContent = `Welcome, ${user.name}!`;
            }
            
            // Logout button handler
            const logoutBtn = document.getElementById('logout-btn');
            if (logoutBtn) {
                logoutBtn.addEventListener('click', async () => {
                    await fetch('/api/logout', { method: 'POST' });
                    window.location.reload();
                });
            }
        }
    } catch (err) {
        // User not logged in, show login links
        console.log('Not authenticated');
    }
})();


