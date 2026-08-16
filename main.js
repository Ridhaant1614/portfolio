'use strict';

document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. PARTICLE SYSTEM
       ========================================================================== */
    const initParticleSystem = () => {
        const canvas = document.getElementById('particle-canvas');
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        let particles = [];
        let animationFrameId;
        let isVisible = true;

        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            initParticles();
        };

        class Particle {
            constructor() {
                this.x = Math.random() * canvas.width;
                this.y = Math.random() * canvas.height;
                this.vx = (Math.random() - 0.5) * 0.3; // 0.1-0.3 px/frame roughly
                this.vy = (Math.random() - 0.5) * 0.3;
                this.radius = Math.random() * 1 + 1; // 1-2px
                this.alpha = Math.random() * 0.2 + 0.1; // 0.1 - 0.3
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                // Wrap around edges
                if (this.x < 0) this.x = canvas.width;
                if (this.x > canvas.width) this.x = 0;
                if (this.y < 0) this.y = canvas.height;
                if (this.y > canvas.height) this.y = 0;
            }

            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(0, 255, 136, ${this.alpha})`;
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const numParticles = window.innerWidth < 768 ? 25 : 60;
            for (let i = 0; i < numParticles; i++) {
                particles.push(new Particle());
            }
        };

        const drawLines = () => {
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < 150) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        // Opacity based on distance
                        const lineAlpha = (1 - (distance / 150)) * 0.05;
                        ctx.strokeStyle = `rgba(0, 255, 136, ${lineAlpha})`;
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                }
            }
        };

        const animate = () => {
            if (isVisible) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                
                particles.forEach(particle => {
                    particle.update();
                    particle.draw();
                });
                
                drawLines();
            }
            animationFrameId = requestAnimationFrame(animate);
        };

        // Event Listeners
        window.addEventListener('resize', () => {
            resizeCanvas();
        }, { passive: true });

        document.addEventListener('visibilitychange', () => {
            isVisible = !document.hidden;
        });

        // Initialize
        resizeCanvas();
        animate();
    };

    /* ==========================================================================
       2. TYPEWRITER EFFECT
       ========================================================================== */
    const initTypewriter = () => {
        const typedTextElement = document.getElementById('typed-text');
        if (!typedTextElement) return;

        const titles = [
            'Systems Architect',
            'Quantitative Engineer',
            'GPU Computing Specialist',
            'AI Infrastructure Builder',
            'Full-Stack Engineer'
        ];

        let titleIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingTimeout;

        const type = () => {
            const currentTitle = titles[titleIndex];

            if (isDeleting) {
                typedTextElement.textContent = currentTitle.substring(0, charIndex - 1);
                charIndex--;
            } else {
                typedTextElement.textContent = currentTitle.substring(0, charIndex + 1);
                charIndex++;
            }

            let typingSpeed = isDeleting ? 30 : 50;

            if (!isDeleting && charIndex === currentTitle.length) {
                // Pause at the end of typing
                typingSpeed = 2000;
                isDeleting = true;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                titleIndex = (titleIndex + 1) % titles.length;
                // Pause before typing next word
                typingSpeed = 500;
            }

            typingTimeout = setTimeout(type, typingSpeed);
        };

        type();
    };


    /* ==========================================================================
       3. TERMINAL BOOT SEQUENCE
       ========================================================================== */
    const initTerminalBoot = () => {
        const terminal = document.getElementById('terminal');
        const terminalBody = document.getElementById('terminal-body');
        const heroContent = document.getElementById('hero-content');
        const scrollIndicator = document.getElementById('scroll-indicator');

        if (!terminal || !terminalBody) {
            // Fallback if terminal doesn't exist
            if (heroContent) heroContent.classList.add('visible');
            if (scrollIndicator) scrollIndicator.classList.add('visible');
            initTypewriter();
            return;
        }

        const bootSequence = [
            { text: '$ ./algostack --init', prefix: '❯', delay: 300 },
            { text: '', delay: 200 },
            { text: 'AlgoStack v10.12 — Institutional Hybrid Edition', class: 'info', prefix: '⟫', delay: 100 },
            { text: 'Copyright (c) 2024-2026 Ridhaant Ajoy Thackur', prefix: '⟫', delay: 100 },
            { text: '', delay: 300 },
            { text: 'Initializing core modules...', prefix: '⟫', delay: 200 },
            { text: '[OK] Loaded 37,228 lines across 39 modules', class: 'success', prefix: '✓', delay: 150 },
            { text: '[OK] Process supervisor ready — 24 workers queued', class: 'success', prefix: '✓', delay: 150 },
            { text: '[OK] IPC bus online — ZeroMQ PUB/SUB (ports 28081-28083)', class: 'success', prefix: '✓', delay: 150 },
            { text: '[OK] GPU sweep: CuPy CUDA 12 detected — 1.2M+ ops/tick', class: 'success', prefix: '✓', delay: 150 },
            { text: '[OK] Risk engine armed — VaR 95% CI, sector caps, drawdown limits', class: 'success', prefix: '✓', delay: 150 },
            { text: '[OK] Sentiment NLP pipeline — VADER + Indian financial lexicon', class: 'success', prefix: '✓', delay: 100 },
            { text: '[OK] AI Hub: GPT-4o / LLaMA 3 70B / Gemini 1.5 Flash — race mode', class: 'success', prefix: '✓', delay: 100 },
            { text: '[OK] Enterprise auth: TOTP 2FA + RBAC + CSRF — all green', class: 'success', prefix: '✓', delay: 100 },
            { text: '', delay: 200 },
            { text: 'Connecting to live markets...', prefix: '⟫', delay: 300 },
            { text: '[LIVE] NSE Equity — 38 symbols locked', class: 'warning', prefix: '◉', delay: 150 },
            { text: '[LIVE] MCX Commodity — GOLD, SILVER, CRUDE, NATGAS, COPPER', class: 'warning', prefix: '◉', delay: 150 },
            { text: '[LIVE] Binance Crypto — BTC, ETH, BNB, SOL, ADA (24/7)', class: 'warning', prefix: '◉', delay: 150 },
            { text: '', delay: 200 },
            { text: 'All systems nominal. Portfolio online.', class: 'success', prefix: '✓', delay: 300 },
            { text: '', delay: 500 }
        ];

        let index = 0;

        const processNextLine = () => {
            if (index >= bootSequence.length) {
                // Sequence finished
                setTimeout(() => {
                    terminal.style.transition = 'all 0.6s ease';
                    terminal.style.opacity = '0';
                    terminal.style.transform = 'scale(0.95) translateY(-20px)';

                    setTimeout(() => {
                        terminal.style.display = 'none';
                        if (heroContent) heroContent.classList.add('visible');
                        if (scrollIndicator) scrollIndicator.classList.add('visible');
                        initTypewriter();
                    }, 600);
                }, 800);
                return;
            }

            const lineData = bootSequence[index];
            const lineDiv = document.createElement('div');
            lineDiv.className = 'terminal-line';
            
            if (lineData.class) {
                lineDiv.classList.add(lineData.class);
            }

            if (lineData.text === '') {
                lineDiv.style.minHeight = '1.5em';
            } else {
                const prefixSpan = document.createElement('span');
                prefixSpan.className = 'prefix';
                prefixSpan.textContent = lineData.prefix ? `${lineData.prefix} ` : '';
                
                const textSpan = document.createElement('span');
                textSpan.className = 'text';
                textSpan.textContent = lineData.text;

                lineDiv.appendChild(prefixSpan);
                lineDiv.appendChild(textSpan);
            }

            terminalBody.appendChild(lineDiv);
            terminalBody.scrollTop = terminalBody.scrollHeight;

            index++;
            setTimeout(processNextLine, lineData.delay || 100);
        };

        // Start boot sequence
        processNextLine();
    };

    /* ==========================================================================
       4. SCROLL ANIMATIONS (Intersection Observer)
       ========================================================================== */
    const initScrollAnimations = () => {
        const fadeElements = document.querySelectorAll('.fade-in');
        if (!fadeElements.length) return;

        const observerOptions = {
            root: null,
            threshold: 0.15,
            rootMargin: '0px 0px -50px 0px'
        };

        const fadeObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        fadeElements.forEach(el => fadeObserver.observe(el));
    };

    /* ==========================================================================
       5. COUNTER ANIMATIONS
       ========================================================================== */
    const initCounters = () => {
        const counters = document.querySelectorAll('.counter');
        if (!counters.length) return;

        // Easing function: easeOutExpo
        const easeOutExpo = t => t === 1 ? 1 : 1 - Math.pow(2, -10 * t);

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const el = entry.target;
                    const targetStr = el.getAttribute('data-target') || '0';
                    const target = parseFloat(targetStr);
                    const prefix = el.getAttribute('data-prefix') || '';
                    const suffix = el.getAttribute('data-suffix') || '';
                    const isFloat = targetStr.includes('.');
                    const duration = 2000;
                    let startTime = null;

                    const animateCounter = (timestamp) => {
                        if (!startTime) startTime = timestamp;
                        const progress = timestamp - startTime;
                        // t goes from 0 to 1
                        let t = Math.min(progress / duration, 1);
                        
                        const easedProgress = easeOutExpo(t);
                        const currentValue = easedProgress * target;

                        let formattedValue;
                        if (isFloat) {
                            const decimals = targetStr.split('.')[1].length;
                            formattedValue = currentValue.toFixed(decimals);
                        } else {
                            formattedValue = Math.floor(currentValue).toLocaleString();
                        }

                        el.textContent = `${prefix}${formattedValue}${suffix}`;

                        if (progress < duration) {
                            requestAnimationFrame(animateCounter);
                        } else {
                            // Final exact value formatting
                            if (isFloat) {
                                const decimals = targetStr.split('.')[1].length;
                                formattedValue = target.toFixed(decimals);
                            } else {
                                formattedValue = Math.floor(target).toLocaleString();
                            }
                            el.textContent = `${prefix}${formattedValue}${suffix}`;
                        }
                    };

                    requestAnimationFrame(animateCounter);
                    observer.unobserve(el);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => counterObserver.observe(counter));
    };

    /* ==========================================================================
       6. NAVBAR & SCROLL BEHAVIORS
       ========================================================================== */
    const initNavbarAndScroll = () => {
        const navbar = document.getElementById('navbar');
        const scrollIndicator = document.getElementById('scroll-indicator');
        const navToggle = document.getElementById('nav-toggle');
        const navLinksContainer = document.getElementById('nav-links');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.section');

        let scrollTicking = false;

        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            // Navbar Scrolled State
            if (navbar) {
                if (currentScrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }

            // Scroll Indicator Hide
            if (scrollIndicator && scrollIndicator.classList.contains('visible')) {
                if (currentScrollY > 200) {
                    scrollIndicator.style.opacity = '0';
                    scrollIndicator.style.pointerEvents = 'none';
                } else {
                    scrollIndicator.style.opacity = '1';
                    scrollIndicator.style.pointerEvents = 'auto';
                }
            }
        };

        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                requestAnimationFrame(() => {
                    handleScroll();
                    scrollTicking = false;
                });
                scrollTicking = true;
            }
        }, { passive: true });

        // Initial check
        handleScroll();

        // Mobile Nav Toggle
        if (navToggle && navLinksContainer) {
            navToggle.addEventListener('click', () => {
                navToggle.classList.toggle('active');
                navLinksContainer.classList.toggle('active');
            });
        }

        // Smooth Scroll for Nav Links
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    
                    // Close mobile menu if open
                    if (navToggle && navLinksContainer) {
                        navToggle.classList.remove('active');
                        navLinksContainer.classList.remove('active');
                    }

                    const targetId = href.substring(1);
                    if (!targetId) return; // handles href="#"

                    const targetSection = document.getElementById(targetId);
                    if (targetSection) {
                        targetSection.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });

        // Active Nav Link Highlighting (Intersection Observer)
        if (sections.length && navLinks.length) {
            const sectionObserverOptions = {
                root: null,
                threshold: 0.3
            };

            const sectionObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const id = entry.target.getAttribute('id');
                        
                        // Remove active class from all
                        navLinks.forEach(link => link.classList.remove('active'));
                        
                        // Add active class to corresponding link
                        const activeLink = document.querySelector(`.nav-link[href="#${id}"]`);
                        if (activeLink) {
                            activeLink.classList.add('active');
                        }
                    }
                });
            }, sectionObserverOptions);

            sections.forEach(section => sectionObserver.observe(section));
        }
    };

    /* ==========================================================================
       7. INITIALIZATION
       ========================================================================== */
    
    // 1. Initialize Particles Background
    initParticleSystem();
    
    // 2. Initialize DOM event-based logic
    initScrollAnimations();
    initCounters();
    initNavbarAndScroll();
    
    // 3. Start Terminal Boot (will chain to Typewriter when done)
    initTerminalBoot();

});
