// Initialize Lenis for Smooth Scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
})

function raf(time) {
  lenis.raf(time)
  requestAnimationFrame(raf)
}

requestAnimationFrame(raf)

// Initialize GSAP ScrollTrigger
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// Navbar scroll effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if(window.scrollY > 50) {
        navbar.classList.add('bg-white/90', 'backdrop-blur-lg', 'shadow-sm', 'py-3');
        navbar.classList.remove('py-4');
    } else {
        navbar.classList.remove('bg-white/90', 'backdrop-blur-lg', 'shadow-sm', 'py-3');
        navbar.classList.add('py-4');
    }
});

// Explore button smooth scroll
document.getElementById('explore-btn').addEventListener('click', (e) => {
    e.preventDefault();
    lenis.scrollTo('#benefits', { duration: 1.5, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
});

// Hero Image Sequence Canvas Setup
const canvas = document.getElementById("hero-canvas");
if(canvas) {
  const context = canvas.getContext("2d");

  const frameCount = 240;
  const currentFrame = index => (
    `images/heropage/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.png`
  );

  const images = [];
  const sequence = { frame: 0 };

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
  }
  window.addEventListener('resize', resizeCanvas);

  for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    images.push(img);
  }

  images[0].onload = () => resizeCanvas();

  function render() {
    const img = images[Math.floor(sequence.frame)];
    if (img && img.complete) {
      const cw = canvas.width;
      const ch = canvas.height;
      const iw = img.width;
      const ih = img.height;
      
      const canvasRatio = cw / ch;
      const imgRatio = iw / ih;
      let renderW = cw, renderH = ch, offsetX = 0, offsetY = 0;
      
      if (imgRatio > canvasRatio) {
         renderW = ch * imgRatio;
         offsetX = (cw - renderW) / 2;
      } else {
         renderH = cw / imgRatio;
         offsetY = (ch - renderH) / 2;
      }
      
      context.clearRect(0, 0, cw, ch);
      context.drawImage(img, offsetX, offsetY, renderW, renderH);
    }
  }

  const heroSequenceTl = gsap.timeline({
    scrollTrigger: {
      trigger: ".hero-sequence-section",
      start: "top top",
      end: "bottom bottom",
      scrub: 1 
    }
  });

  heroSequenceTl.to(sequence, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    onUpdate: render,
    duration: 4 
  }, 0);

  heroSequenceTl.to("#hero-text-1", { opacity: 0, y: -50, duration: 0.5, ease: "power2.inOut" }, 0);
  
  heroSequenceTl.to("#hero-text-2", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 0.8)
                .to("#hero-text-2", { opacity: 0, y: -50, duration: 0.5, ease: "power2.in" }, 1.8);
                
  heroSequenceTl.to("#hero-text-3", { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" }, 2.0)
                .to("#hero-text-3", { opacity: 0, y: -50, duration: 0.5, ease: "power2.in" }, 3.0);
                
  heroSequenceTl.to("#hero-text-4", { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 3.2);
}

// Benefits Cards Reveal
const benefitCards = gsap.utils.toArray('.benefit-card');
benefitCards.forEach((card, i) => {
    gsap.fromTo(card, 
        { opacity: 0, y: 50 }, 
        { 
            opacity: 1, 
            y: 0, 
            duration: 0.8, 
            ease: 'power3.out',
            scrollTrigger: {
                trigger: card,
                start: "top 85%",
                toggleActions: "play none none reverse"
            }
        }
    );
});

// Ingredients Parallax
gsap.fromTo('.ingredient-text', 
    { opacity: 0, x: -50 },
    { opacity: 1, x: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: ".ingredients-section", start: "top 70%" } }
);

gsap.fromTo('.ingredient-item', 
    { opacity: 0, x: -20 },
    { opacity: 1, x: 0, duration: 0.5, stagger: 0.2, ease: 'power3.out', scrollTrigger: { trigger: ".ingredients-section", start: "top 70%" } }
);

gsap.fromTo('.ingredient-bottle', 
    { opacity: 0, scale: 0.8, rotation: -5, y: 50 },
    { opacity: 1, scale: 1, rotation: 0, y: 0, duration: 1.5, ease: "back.out(1.2)", scrollTrigger: { trigger: ".ingredients-section", start: "top 70%" } }
);

// Cinematic Experience Sequence (Apple-style scroll)
const cinematicTl = gsap.timeline({
    scrollTrigger: {
        trigger: ".experience-section",
        start: "top top",
        end: "+=150%",
        scrub: 1,
        pin: true
    }
});

cinematicTl.fromTo('.cinematic-bottle', { scale: 0.8, y: 50 }, { scale: 1.5, y: -20, duration: 2, ease: "power1.inOut" })
           .to('#bottle-aura', { opacity: 1, duration: 1 }, "-=1.5")
           .to('.cinematic-text', { opacity: 0, y: -50, duration: 1 }, "-=2")
           .to('.cinematic-bottle', { scale: 3, opacity: 0, duration: 2, ease: "power1.inOut" });

// Product Gallery Parallax
if(document.querySelector('.gallery-section')) {
    gsap.fromTo('.photography-parallax-1', 
        { y: 50 },
        { y: -100, ease: "none", scrollTrigger: { trigger: ".gallery-section", start: "top bottom", end: "bottom top", scrub: 1 } }
    );
    gsap.fromTo('.photography-parallax-2', 
        { y: 150 },
        { y: -50, ease: "none", scrollTrigger: { trigger: ".gallery-section", start: "top bottom", end: "bottom top", scrub: 1 } }
    );
}

