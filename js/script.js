document.addEventListener("DOMContentLoaded", () => {
    const splashScreen = document.getElementById("splashScreen");
    const enterBtn = document.getElementById("enterBtn");
    const bgAudio = document.getElementById("bgAudio");
    const musicToggle = document.getElementById("musicToggle");
    const themeToggle = document.getElementById("themeToggle");
    
    // 1. Theme Toggle (Dark / Light Mode)
    const currentTheme = localStorage.getItem("theme");
    
    if (currentTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeToggle.innerHTML = '<i class="bi bi-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="bi bi-moon"></i>';
    }
    
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");
        let theme = "light";
        if (document.body.classList.contains("dark-theme")) {
            theme = "dark";
            themeToggle.innerHTML = '<i class="bi bi-sun"></i>';
        } else {
            themeToggle.innerHTML = '<i class="bi bi-moon"></i>';
        }
        localStorage.setItem("theme", theme);
    });

    // 2. Audio & Splash Screen
    let isMuted = false;
    
    // 4. Enhanced 3D Tilt Effect for Project Cards (Luxury Parallax)
    function initProjectCardTilt() {
        const projectCards = document.querySelectorAll(".project-card-minimal");

        projectCards.forEach(card => {
            const container = card.querySelector(".project-img-container");

            card.addEventListener("mouseenter", () => {
                if (typeof gsap !== "undefined") {
                    gsap.to(card, {
                        perspective: 1200,
                        duration: 0.3,
                        ease: "power2.out"
                    });
                }
            });

            card.addEventListener("mousemove", (e) => {
                if (typeof gsap === "undefined") return;

                const rect = card.getBoundingClientRect();
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;

                const mouseX = e.clientX - rect.left;
                const mouseY = e.clientY - rect.top;

                const rotateX = ((mouseY - centerY) / centerY) * 8;
                const rotateY = ((mouseX - centerX) / centerX) * -8;

                gsap.to(card, {
                    rotationX: rotateX,
                    rotationY: rotateY,
                    transformPerspective: 1200,
                    force3D: true,
                    duration: 0.4,
                    ease: "power2.out"
                });

                if (container) {
                    const offsetX = ((mouseX - centerX) / centerX) * 15;
                    const offsetY = ((mouseY - centerY) / centerY) * 15;

                    gsap.to(container, {
                        x: offsetX,
                        y: offsetY,
                        duration: 0.4,
                        ease: "power2.out"
                    });
                }
            });

            card.addEventListener("mouseleave", () => {
                if (typeof gsap === "undefined") return;

                gsap.to(card, {
                    rotationX: 0,
                    rotationY: 0,
                    duration: 0.6,
                    ease: "power2.inOut"
                });

                if (container) {
                    gsap.to(container, {
                        x: 0,
                        y: 0,
                        duration: 0.6,
                        ease: "power2.inOut"
                    });
                }
            });
        });
    }

    // Initialize project card tilt after hero animations
    if (splashScreen && splashScreen.classList.contains("hide-splash")) {
        initProjectCardTilt();
    }

    enterBtn.addEventListener("click", () => {
        // Slide up splash screen
        splashScreen.classList.add("hide-splash");

        // Play background audio
        bgAudio.volume = 0.3;
        bgAudio.play().then(() => {
            console.log("Audio playing successfully at volume 0.3");
        }).catch(err => {
            console.warn("Autoplay was prevented or audio failed to load:", err);
        });

        // Trigger GSAP entry animations after splash screen begins sliding up
        setTimeout(() => {
            playHeroAnimations();
            // Initialize project card tilt
            initProjectCardTilt();
        }, 300);
    });
    
    musicToggle.addEventListener("click", () => {
        if (isMuted) {
            bgAudio.muted = false;
            musicToggle.innerHTML = '<i class="bi bi-volume-up-fill"></i>';
            musicToggle.classList.remove("muted");
            isMuted = false;
        } else {
            bgAudio.muted = true;
            musicToggle.innerHTML = '<i class="bi bi-volume-mute-fill"></i>';
            musicToggle.classList.add("muted");
            isMuted = true;
        }
    });
    
    // 3. GSAP Entry Animations Function
    function playHeroAnimations() {
        if (typeof gsap !== "undefined") {
            const tl = gsap.timeline();

            // Name parts slide in horizontally with 3D tilt
            tl.from(".name-outline", {
                x: -120,
                opacity: 0,
                rotationY: -15,
                perspective: 1000,
                duration: 1.4,
                ease: "power4.out"
            })
            .from(".name-solid", {
                x: 120,
                opacity: 0,
                rotationY: 15,
                perspective: 1000,
                duration: 1.4,
                ease: "power4.out"
            }, "-=1.2")
            // Portrait scaling and fade with 3D rotation
            .from(".portrait-container", {
                scale: 0.75,
                opacity: 0,
                rotationY: 25,
                rotationX: -10,
                perspective: 1200,
                duration: 1.6,
                ease: "power3.out"
            }, "-=1.0")
            // Navbar elements slide down
            .from(".navbar-minimal", {
                y: -40,
                opacity: 0,
                duration: 1.2,
                ease: "power3.out"
            }, "-=1.2")
            // Bottom left info fades up with slight rotation
            .from(".bottom-left", {
                y: 40,
                opacity: 0,
                rotationX: 5,
                duration: 1.2,
                ease: "power3.out"
            }, "-=0.8")
            // Social items cascade slide
            .from(".social-item", {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: "power3.out"
            }, "-=0.8");
        }
    }

    // 4. GSAP ScrollTrigger Multi-dimensional Transitions (Desktop Only)
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

        let mm = gsap.matchMedia();

        mm.add("(min-width: 992px)", () => {
            // Pin the main portfolio-card layout container
            const tl = gsap.timeline({
                scrollTrigger: {
                    trigger: ".portfolio-card",
                    start: "top top",
                    end: "+=4000", // Total scroll distance in pixels
                    scrub: 1.8,    // Ultra-smooth inertia catch-up (slow-fast lag effect)
                    pin: true,
                    anticipatePin: 1,
                    onUpdate: (self) => {
                        updateActiveNavLink(self.progress);
                    }
                }
            });

            // Parallax scroll effects with slow/fast speeds
            gsap.utils.toArray(".project-img-container").forEach((img, index) => {
                gsap.to(img, {
                    y: index % 2 === 0 ? 60 : -60,
                    opacity: 1,
                    scrollTrigger: {
                        trigger: img,
                        start: "top 80%",
                        end: "bottom 20%",
                        scrub: index % 2 === 0 ? 2.5 : 1.2,
                        markers: false
                    }
                });
            });

            // Slow parallax on service items
            gsap.utils.toArray(".service-item").forEach((item, index) => {
                const speed = index % 3 === 0 ? 3 : index % 3 === 1 ? 1.5 : 2;
                gsap.fromTo(item,
                    { y: 100, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        scrollTrigger: {
                            trigger: item,
                            start: "top 85%",
                            end: "top 35%",
                            scrub: speed,
                            markers: false
                        }
                    }
                );
            });

            // Fast entrance for experience items
            gsap.utils.toArray(".exp-item").forEach((item, index) => {
                gsap.fromTo(item,
                    { x: -80, opacity: 0, rotationZ: -3 },
                    {
                        x: 0,
                        opacity: 1,
                        rotationZ: 0,
                        scrollTrigger: {
                            trigger: item,
                            start: "top 90%",
                            end: "top 50%",
                            scrub: 0.8,
                            stagger: 0.1,
                            markers: false
                        }
                    }
                );
            });

            // Text scale and fade effect on hero
            gsap.to(".hero-name", {
                scale: 0.95,
                opacity: 0.7,
                scrollTrigger: {
                    trigger: ".hero-area",
                    start: "top top",
                    end: "bottom top",
                    scrub: 2,
                    markers: false
                }
            });

            // Transition 1: Page 1 (Hero) to Page 2 (Selected Work) -> Slide Up (Vertical Down scroll)
            tl.to(".hero-area", { y: "-100%", ease: "power4.inOut" })
              .to("#work", { y: "0%", ease: "power4.inOut" }, "<")
              // Text entrance animation matching page move (from bottom) with 3D reveal
              .from("#work .work-header", {
                  y: 80,
                  opacity: 0,
                  rotationX: 8,
                  perspective: 1200,
                  duration: 0.8,
                  ease: "power3.out"
              }, "-=0.5")
              .from("#work .work-filter-row", {
                  y: 60,
                  opacity: 0,
                  duration: 0.6,
                  ease: "power3.out"
              }, "-=0.4")
              .from("#work .project-card-minimal", {
                  y: 100,
                  opacity: 0,
                  rotationY: -5,
                  stagger: 0.15,
                  duration: 0.7,
                  ease: "power3.out",
                  perspective: 1200
              }, "-=0.3");

            // Individual slow/fast parallax for project cards
            gsap.utils.toArray("#work .project-card-minimal").forEach((card, idx) => {
                const fastMode = idx % 2 === 0;
                gsap.to(card, {
                    y: fastMode ? -40 : 40,
                    opacity: 1 - (idx * 0.05),
                    scrollTrigger: {
                        trigger: card,
                        start: "top 70%",
                        end: "top 30%",
                        scrub: fastMode ? 1 : 2.5,
                        markers: false
                    }
                });
            });

            // Transition 2: Page 2 (Selected Work) to Page 3 (Services) -> Slide Left (Services enters from right, Horizontal Left scroll)
            tl.to("#work", { x: "-100%", ease: "power4.inOut" })
              .to("#service", { x: "0%", ease: "power4.inOut" }, "<")
              // Text entrance animation matching page move (from right) with 3D reveal
              .from("#service .service-header", {
                  x: 100,
                  opacity: 0,
                  rotationZ: 2,
                  duration: 0.8,
                  ease: "power3.out"
              }, "-=0.5")
              .from("#service .service-item", {
                  x: 80,
                  opacity: 0,
                  rotationY: 8,
                  stagger: 0.12,
                  duration: 0.7,
                  ease: "power3.out",
                  perspective: 1200
              }, "-=0.3");

            // Transition 3: Page 3 (Services) to Page 4 (Experience) -> Slide Left (Experience enters from right, Horizontal Left scroll)
            tl.to("#service", { x: "-100%", ease: "power4.inOut" })
              .to("#experience", { x: "0%", ease: "power4.inOut" }, "<")
              // Text entrance animation matching page move (from right) with 3D reveal
              .from("#experience .experience-card-dark", {
                  x: 120,
                  opacity: 0,
                  rotationY: 12,
                  rotationX: -5,
                  duration: 0.8,
                  ease: "power3.out",
                  perspective: 1200
              }, "-=0.5")
              .from("#experience .exp-item", {
                  x: 60,
                  opacity: 0,
                  stagger: 0.1,
                  duration: 0.6,
                  ease: "power3.out"
              }, "-=0.3");

            // Transition 4: Page 4 (Experience) to Page 5 (Contact/Footer) -> Slide Up (Contact enters from bottom, Vertical Down scroll)
            tl.to("#experience", { y: "-100%", ease: "power4.inOut" })
              .to("#contact", { y: "0%", ease: "power4.inOut" }, "<")
              // Text entrance animation matching page move (from bottom) with 3D reveal
              .from("#contact .status-badge", {
                  y: 80,
                  opacity: 0,
                  rotationX: -8,
                  perspective: 1200,
                  duration: 0.7,
                  ease: "power3.out"
              }, "-=0.5")
              .from("#contact .footer-heading", {
                  y: 60,
                  opacity: 0,
                  rotationX: 5,
                  duration: 0.7,
                  ease: "power3.out",
                  perspective: 1200
              }, "-=0.3")
              .from("#contact .footer-desc, #contact .btn-contact-large, #contact .footer-bottom-bar", {
                  y: 40,
                  opacity: 0,
                  stagger: 0.1,
                  duration: 0.6,
                  ease: "power3.out"
              }, "-=0.3");

            // Slow fade-in for footer elements
            gsap.to("#contact .footer-heading", {
                opacity: 1,
                y: 0,
                scrollTrigger: {
                    trigger: "#contact",
                    start: "top 60%",
                    end: "top 20%",
                    scrub: 3,
                    markers: false
                }
            });

            gsap.to("#contact .btn-contact-large", {
                scale: 1,
                opacity: 1,
                scrollTrigger: {
                    trigger: "#contact .btn-contact-large",
                    start: "top 80%",
                    end: "top 40%",
                    scrub: 1.5,
                    markers: false
                }
            });

            // Hash Links Navigation Handling for Desktop Pinned Scroll
            const sectionProgress = {
                "hero": 0,
                "work": 0.25,
                "service": 0.5,
                "experience": 0.75,
                "contact": 1.0
            };

            const links = document.querySelectorAll('a[href^="#"]');
            links.forEach(anchor => {
                anchor.addEventListener("click", handleNavLinkClick);
            });

            function handleNavLinkClick(e) {
                const targetId = this.getAttribute("href").substring(1);
                
                // If it's one of our transitioned sections, map it to the scroll progress
                if (sectionProgress.hasOwnProperty(targetId)) {
                    e.preventDefault();
                    
                    const progress = sectionProgress[targetId];
                    const scrollMax = ScrollTrigger.maxScroll(window);
                    const targetScroll = progress * scrollMax;

                    gsap.to(window, {
                        scrollTo: targetScroll,
                        duration: 1.2,
                        ease: "power2.inOut"
                    });
                }
            }

            // Update active menu link based on scroll progress
            function updateActiveNavLink(progress) {
                const navLinks = document.querySelectorAll(".nav-links a");
                navLinks.forEach(link => link.classList.remove("active-nav"));
                
                let activeId = "hero";
                if (progress < 0.125) {
                    activeId = "hero";
                } else if (progress >= 0.125 && progress < 0.375) {
                    activeId = "work";
                } else if (progress >= 0.375 && progress < 0.625) {
                    activeId = "service";
                } else if (progress >= 0.625 && progress < 0.875) {
                    activeId = "experience";
                } else {
                    activeId = "contact";
                }
                
                // Update nav-menu indicator
                const activeLink = document.querySelector(`.nav-links a[href="#${activeId}"]`);
                if (activeLink) {
                    activeLink.classList.add("active-nav");
                }
            }

            // Cleanup links event listeners on media match revert
            return () => {
                links.forEach(anchor => {
                    anchor.removeEventListener("click", handleNavLinkClick);
                });
                gsap.set([
                    ".hero-area", "#work", "#service", "#experience", "#contact",
                    "#work .work-header", "#work .work-filter-row", "#work .work-grid",
                    "#service .service-header", "#service .service-list",
                    "#experience .experience-card-dark",
                    "#contact .status-badge", "#contact .footer-heading", "#contact .footer-desc", "#contact .btn-contact-large", "#contact .footer-bottom-bar"
                ], {
                    clearProps: "all"
                });
            };
        });
    }
});
