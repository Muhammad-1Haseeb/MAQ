// Navbar 
gsap.from(".logo", { opacity: 0, y: -50, duration: 1, delay: 0.5 });
gsap.from(".nav-links a", { opacity: 0, y: -50, stagger: 0.2, delay: 0.7 });

gsap.from("#hero-title", { opacity: 0, y: 50, duration: 1, delay: 1 });
gsap.from("#hero-subtitle", { opacity: 0, y: 50, duration: 1, delay: 1.2 });
// bento
document.querySelectorAll(".bento-item").forEach(item => {
    item.addEventListener("mouseenter", () => {
        gsap.to(item, { scale: 1.05, boxShadow: "0 10px 20px rgba(0,0,0,0.1)", duration: 0.3 });
    });
    item.addEventListener("mouseleave", () => {
        gsap.to(item, { scale: 1, boxShadow: "none", duration: 0.3 });
    });
});