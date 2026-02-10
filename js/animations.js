
// GSAP Animations
document.addEventListener("DOMContentLoaded", function () {
    gsap.registerPlugin(ScrollTrigger);

    // Fade In Up Animation
    gsap.utils.toArray(".fadeInUp").forEach(function (elem) {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Fade In Left Animation
    gsap.utils.toArray(".fadeInLeft").forEach(function (elem) {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            x: -50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Fade In Right Animation
    gsap.utils.toArray(".fadeInRight").forEach(function (elem) {
        gsap.from(elem, {
            scrollTrigger: {
                trigger: elem,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            x: 50,
            opacity: 0,
            duration: 1,
            ease: "power2.out"
        });
    });
});
