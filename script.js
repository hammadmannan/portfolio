// Register GSAP Plugins
gsap.registerPlugin(ScrollTrigger);

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. PRELOADER ANIMATION
    const counter = document.querySelector('.counter');
    let count = 0;
    
    const updateCounter = setInterval(() => {
        count += Math.floor(Math.random() * 10) + 1;
        if (count > 100) count = 100;
        counter.textContent = count + "%";
        
        if (count === 100) {
            clearInterval(updateCounter);
            gsap.to('.preloader', {
                yPercent: -100,
                duration: 1.5,
                ease: "power4.inOut"
            });
            revealHero();
        }
    }, 30);

    // 2. CUSTOM CURSOR
    const cursor = document.querySelector('.cursor');
    const follower = document.querySelector('.cursor-follower');
    
    if (window.matchMedia("(pointer: fine)").matches) {
        gsap.set(cursor, {xPercent: -50, yPercent: -50});
        gsap.set(follower, {xPercent: -50, yPercent: -50});

        window.addEventListener('mousemove', (e) => {
            gsap.to(cursor, {x: e.clientX, y: e.clientY, duration: 0.1});
            gsap.to(follower, {x: e.clientX, y: e.clientY, duration: 0.3});
        });

        // Magnetic Effect
        const magneticElements = document.querySelectorAll('.magnetic');
        magneticElements.forEach(elem => {
            elem.addEventListener('mousemove', (e) => {
                const rect = elem.getBoundingClientRect();
                const strength = elem.getAttribute('data-strength') || 20;
                const x = (e.clientX - rect.left - rect.width / 2) / strength;
                const y = (e.clientY - rect.top - rect.height / 2) / strength;
                gsap.to(elem, {x: x * 10, y: y * 10, duration: 0.3});
                document.body.classList.add('hovered');
            });

            elem.addEventListener('mouseleave', () => {
                gsap.to(elem, {x: 0, y: 0, duration: 0.3});
                document.body.classList.remove('hovered');
            });
        });
    }

    // 3. MENU TOGGLE
    const menuBtn = document.querySelector('.menu-btn');
    const menuOverlay = document.querySelector('.menu-overlay');
    const menuLinks = document.querySelectorAll('.menu-link');

    menuBtn.addEventListener('click', () => {
        menuOverlay.classList.toggle('active');
        if (menuOverlay.classList.contains('active')) {
            gsap.fromTo('.menu-link', 
                {y: 50, opacity: 0},
                {y: 0, opacity: 1, stagger: 0.1, delay: 0.3}
            );
        }
    });

    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            menuOverlay.classList.remove('active');
        });
    });

    // 4. HERO ANIMATIONS
    function revealHero() {
        gsap.to('.hero-title .word', {
            y: 0,
            stagger: 0.1,
            delay: 0.5,
            duration: 1.2,
            ease: "power3.out"
        });
    }

    // 5. HORIZONTAL SCROLL (Desktop Only)
    if (window.innerWidth > 768) {
        let workSection = document.querySelector(".work-section");
        let workContainer = document.querySelector(".work-container");

        gsap.to(workContainer, {
            x: () => -(workContainer.scrollWidth - window.innerWidth),
            ease: "none",
            scrollTrigger: {
                trigger: workSection,
                start: "top top",
                end: "+=3000",
                pin: true,
                scrub: 1,
                invalidateOnRefresh: true
            }
        });
    }

    // 6. TEXT REVEALS (Applied to About & Experience items)
    gsap.utils.toArray('.reveal-text').forEach(text => {
        gsap.from(text, {
            scrollTrigger: {
                trigger: text,
                start: "top 80%",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });
});