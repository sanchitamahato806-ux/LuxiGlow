/**
 * LUXEGLOW SALON - REUSABLE ARCHITECTURE JAVASCRIPT ENGINE
 */

document.addEventListener("DOMContentLoaded", () => {
    initPreloader();
    initNavigation();
    initFAQs();
    initScrollEffects();
    initCounters();
});

/* Preloader Removal */
function initPreloader() {
    const loader = document.getElementById("loader");
    if (loader) {
        window.addEventListener("load", () => {
            loader.style.opacity = "0";
            setTimeout(() => loader.style.visibility = "hidden", 500);
        });
    }
}

/* Sticky & Responsive Navigation Systems */
function initNavigation() {
    const navbar = document.querySelector(".navbar");
    const burger = document.querySelector(".burger");
    const nav = document.querySelector(".nav-links");

    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            navbar.classList.add("sticky");
        } else {
            navbar.classList.remove("sticky");
        }
    });

    if (burger) {
        burger.addEventListener("click", () => {
            nav.classList.toggle("nav-links.active");
            burger.classList.toggle("toggle");
        });
    }
}

/* Shared Elegant Dynamic FAQ Accordion Implementation */
function initFAQs() {
    const triggers = document.querySelectorAll(".faq-trigger");
    triggers.forEach(trigger => {
        trigger.addEventListener("click", function() {
            const content = this.nextElementSibling;
            const isOpen = content.style.maxHeight && content.style.maxHeight !== "0px";
            
            // Close all items in container
            const allContents = this.closest(".faq-container")?.querySelectorAll(".faq-content") || [];
            allContents.forEach(c => c.style.maxHeight = "0px");

            if (!isOpen) {
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });
}

/* Scroll Tracking & Utility Systems */
function initScrollEffects() {
    const btt = document.querySelector(".back-to-top");
    if (btt) {
        window.addEventListener("scroll", () => {
            if (window.scrollY > 300) {
                btt.classList.add("visible");
            } else {
                btt.classList.remove("visible");
            }
        });
        btt.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Smooth entry observer
    const fadeElements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(entries => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                e.target.classList.add("active");
                observer.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });

    fadeElements.forEach(el => observer.observe(el));
}

/* Performance Optimized Statistics Counters */
function initCounters() {
    const counters = document.querySelectorAll(".counter");
    if (counters.length === 0) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = +entry.target.getAttribute("data-target");
                let count = 0;
                const speed = target / 50;
                const updateCount = () => {
                    count += speed;
                    if (count < target) {
                        entry.target.innerText = Math.floor(count);
                        setTimeout(updateCount, 20);
                    } else {
                        entry.target.innerText = target;
                    }
                };
                updateCount();
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(c => observer.observe(c));
}

// 1. Select the correct 'burger' class and your 'nav-links' wrapper
const burger = document.querySelector('.burger');
const navLinks = document.querySelector('.nav-links');

// 2. Listen for the click event
if (burger && navLinks) {
    burger.addEventListener('click', () => {
        // Toggles the active state on both the button AND the menu
        burger.classList.toggle('active'); 
        navLinks.classList.toggle('active'); 
    });
}
