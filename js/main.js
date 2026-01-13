AOS.init({
  duration: 900,
  once: true
});

gsap.from(".hero h1", {
  y: 60,
  opacity: 0,
  duration: 1.2,
  ease: "power3.out"
});

gsap.from(".hero h2", {
  y: 40,
  opacity: 0,
  duration: 1,
  delay: 0.3
});

gsap.from(".btn", {
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  delay: 0.6
});
