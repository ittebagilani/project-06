import gsap from "gsap";

gsap.to("#overlay-dark", {
    duration: 2,
    top: "-100%",
    ease: "power3.inOut",
    delay: 4
}) 

gsap.from(".divider", {
    duration: 3,
    scaleX: 0,
    ease: "power3.inOut",
    delay: 0.5,
    stagger: {
        amount: 0.8
    }

})

gsap.from(".row > .col", {
    duration: 2,
    opacity: 0,
    y: 40,
    ease: "power3.inOut",
    delay: 2,
    stagger: {
        amount: 1.5
    }
})

gsap.from(".marquee", {
    duration: 1,
    bottom: "-5%",
    opacity: 0,
    ease: "power3.inOut",
    delay: 4.5
})