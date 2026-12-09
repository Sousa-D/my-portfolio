// --- Scroll Reveal Animation ---
const revealElements = document.querySelectorAll('.reveal');

const revealCallback = (entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Optional: stop observing once revealed
            // observer.unobserve(entry.target); 
        }
    });
};

const revealOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
};

const observer = new IntersectionObserver(revealCallback, revealOptions);
revealElements.forEach(el => observer.observe(el));

// --- Smooth Scrolling for Anchor Links ---
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navHeight = document.getElementById('navbar').offsetHeight;
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// --- Bento Grid Filtering ---
const filterBtns = document.querySelectorAll('.filter-pill');
const bentoCards = document.querySelectorAll('.bento-card');

filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Remove active class from all buttons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        const filterValue = btn.getAttribute('data-filter');
        
        bentoCards.forEach(card => {
            if (filterValue === 'all' || card.getAttribute('data-category') === filterValue) {
                card.style.display = 'flex';
                // Small trick to re-trigger reveal animation on filter
                setTimeout(() => {
                    card.classList.add('visible');
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                }, 50);
            } else {
                card.style.display = 'none';
                card.classList.remove('visible');
            }
        });
    });
});

// --- Project Modal Data & Logic ---
const projectData = {
    proj1: {
        title: "Smart Grid Critical Infrastructure Control",
        tag: "Systems Engineering",
        desc: "Designed and analyzed control strategies for resilient smart grid infrastructure. Focused on ensuring stability and uptime during critical load fluctuations using advanced modeling techniques."
    },
    proj2: {
        title: "Automated PLC Sorting Line",
        tag: "Automation",
        desc: "Programmed and simulated an industrial production line sorting system using robust PLC control logic. Ensured high-throughput reliability, safety interlocking, and efficient error handling."
    },
    proj3: {
        title: "Model-Based Systems Engineering (MBSE)",
        tag: "MBSE",
        desc: "Built comprehensive end-to-end system architecture models utilizing SysML and GENESYS. This approach streamlined requirements traceability and validation across multiple engineering disciplines."
    },
    proj4: {
        title: "Embedded Microcontroller & Electronics",
        tag: "Embedded",
        desc: "Developed bare-metal C firmware on the ATmega128 architecture, heavily utilizing hardware timers, PWM, and ADC interrupts. Designed complementary custom analog circuits simulated in PSpice."
    },
    proj5: {
        title: "Full-Stack Web Applications",
        tag: "Software",
        desc: "Built, scaled, and deployed highly responsive web applications. Leveraged React for the frontend, Node.js/Supabase for backend authentication and real-time database management, all hosted on Google Cloud Run."
    }
};

const modal = document.getElementById('projectModal');
const modalBody = document.getElementById('modalBody');

window.openModal = function(projectId) {
    const data = projectData[projectId];
    if(data) {
        modalBody.innerHTML = `
            <span class="category-tag" style="margin-bottom: 1rem; display: inline-block;">${data.tag}</span>
            <h2 style="margin-bottom: 1.5rem; font-size: 2rem;">${data.title}</h2>
            <p style="font-size: 1.1rem; color: var(--text-secondary); line-height: 1.8;">${data.desc}</p>
            <div style="margin-top: 2rem; padding-top: 1.5rem; border-top: 1px solid var(--border-color);">
                <button class="btn btn-primary" onclick="closeModal()">Close Details</button>
            </div>
        `;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
};

window.closeModal = function() {
    modal.classList.remove('active');
    document.body.style.overflow = ''; 
};

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeModal();
    }
});

// --- Copy Email Utility ---
window.copyEmail = function() {
    // You can replace this with your actual email
    const email = "duarte_lipy@hotmail.com"; 
    const btn = document.getElementById('copyBtn');
    
    navigator.clipboard.writeText(email).then(() => {
        const originalText = btn.innerText;
        btn.innerText = "Email Copied!";
        btn.style.backgroundColor = "var(--text-primary)";
        btn.style.color = "var(--bg-color)";
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.style.backgroundColor = "";
            btn.style.color = "";
        }, 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
};