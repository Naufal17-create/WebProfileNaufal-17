import React, { useEffect, useState } from 'react';

const ProfileApp = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 80);

            const reveals = document.querySelectorAll('.reveal');
            for (let i = 0; i < reveals.length; i++) {
                const windowHeight = window.innerHeight;
                const elementTop = reveals[i].getBoundingClientRect().top;
                const elementVisible = 100;
                
                if (elementTop < windowHeight - elementVisible) {
                    reveals[i].classList.add('active');
                }
            }
        };

        // Cursor glow follow
        const cursorGlow = document.getElementById('cursor-glow');
        const handleMouseMove = (e) => {
            if (cursorGlow) {
                cursorGlow.style.left = e.clientX + 'px';
                cursorGlow.style.top = e.clientY + 'px';
            }
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('mousemove', handleMouseMove);
        handleScroll();
        
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('mousemove', handleMouseMove);
        };
    }, []);

    const scrollTo = (id) => {
        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    return (
        <>
            <ul className="bg-bubbles">
                <li></li><li></li><li></li><li></li><li></li>
                <li></li><li></li><li></li><li></li><li></li>
            </ul>

            {/* Water splash droplets */}
            <div className="water-splashes">
                <span className="droplet"></span>
                <span className="droplet"></span>
                <span className="droplet"></span>
                <span className="droplet"></span>
                <span className="droplet"></span>
                <span className="droplet"></span>
                <span className="droplet"></span>
                <span className="droplet"></span>
            </div>

            {/* Ripple rings */}
            <div className="water-ripples">
                <div className="ripple"></div>
                <div className="ripple"></div>
                <div className="ripple"></div>
                <div className="ripple"></div>
                <div className="ripple"></div>
            </div>

            {/* Floating water particles */}
            <div className="water-particles">
                <span></span><span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span><span></span>
                <span></span><span></span><span></span><span></span><span></span>
            </div>

            {/* God rays - sunlight through water */}
            <div className="god-rays">
                <div className="ray"></div>
                <div className="ray"></div>
                <div className="ray"></div>
                <div className="ray"></div>
                <div className="ray"></div>
            </div>

            {/* Floating jellyfish */}
            <div className="jellyfish-container">
                <div className="jellyfish jf-1">
                    <div className="jf-head"></div>
                    <div className="jf-tentacles">
                        <span></span><span></span><span></span><span></span>
                    </div>
                </div>
                <div className="jellyfish jf-2">
                    <div className="jf-head"></div>
                    <div className="jf-tentacles">
                        <span></span><span></span><span></span><span></span>
                    </div>
                </div>
                <div className="jellyfish jf-3">
                    <div className="jf-head"></div>
                    <div className="jf-tentacles">
                        <span></span><span></span><span></span>
                    </div>
                </div>
            </div>

            {/* Ocean waves */}
            <div className="ocean-waves">
                <svg className="wave wave-1" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,40 C360,100 1080,0 1440,60 L1440,100 L0,100 Z" />
                </svg>
                <svg className="wave wave-2" viewBox="0 0 1440 100" preserveAspectRatio="none">
                    <path d="M0,60 C320,10 720,90 1440,30 L1440,100 L0,100 Z" />
                </svg>
            </div>

            {/* Cursor glow */}
            <div id="cursor-glow" className="cursor-glow"></div>

            <header className={`navbar${scrolled ? ' scrolled' : ''}`}>
                <div className="navbar-inner">
                    <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="navbar-logo">Naufal.</a>
                    <nav>
                        <a href="#about" onClick={(e) => { e.preventDefault(); scrollTo('about'); }} className="nav-link">Tentang</a>
                        <a href="#skills" onClick={(e) => { e.preventDefault(); scrollTo('skills'); }} className="nav-link">Skill</a>
                        <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }} className="nav-link">Proyek</a>
                        <a href="#contact" onClick={(e) => { e.preventDefault(); scrollTo('contact'); }} className="nav-link">Kontak</a>
                    </nav>
                </div>
            </header>

            <div className="app-container">

                <main>
                    <section className="hero">
                        <div className="hero-content">
                            <div className="location-badge">
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                    <circle cx="12" cy="10" r="3"></circle>
                                </svg>
                                Surabaya, Indonesia
                            </div>
                            <h1 className="hero-title">Halo! Saya Naufal.</h1>
                            <h2 className="hero-subtitle">Belajar Web Development &amp; Desain</h2>
                            <p className="hero-description">
                                Saya baru mulai belajar coding dan desain web sejak 9 bulan lalu. Saya suka membuat tampilan website yang simpel, rapi, dan estetis.
                            </p>
                            <a href="#projects" onClick={(e) => { e.preventDefault(); scrollTo('projects'); }} className="btn-primary">
                                Lihat Karya Saya
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <line x1="5" y1="12" x2="19" y2="12"></line>
                                    <polyline points="12 5 19 12 12 19"></polyline>
                                </svg>
                            </a>
                        </div>
                        <div className="hero-photo">
                            <div className="photo-frame">
                                <div className="photo-glow"></div>
                                <img src="/images/profile.jpg" alt="Naufal" />
                                <div className="photo-border"></div>
                            </div>
                        </div>
                    </section>

                    <section id="about" className="section reveal">
                        <div className="section-header">
                            <h2 className="section-title">Tentang Saya</h2>
                        </div>
                        <div className="glass-panel">
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: 'var(--text-main)' }}>
                                Selamat datang di profil saya! Nama saya <strong>Maulana Naufal Fatihus Sururi</strong>. 
                                Saya sangat antusias dengan dunia teknologi, khususnya pengembangan web dan desain. 
                                Dalam perjalanan 9 bulan terakhir ini, saya banyak menghabiskan waktu mempelajari dasar-dasar 
                                bagaimana sebuah website dibuat agar tidak hanya berfungsi dengan baik, tetapi juga terlihat indah. 
                                <br/><br/>
                                Selain coding, saya juga gemar menulis cerita pendek yang membantu saya mengembangkan 
                                kreativitas dan imajinasi yang kemudian saya tuangkan ke dalam desain saya.
                            </p>
                        </div>
                    </section>

                    <section id="skills" className="section reveal">
                        <div className="section-header">
                            <h2 className="section-title">Skill & Keahlian</h2>
                        </div>
                        <div className="grid-2">
                            <div className="glass-panel">
                                <h3>Technical Skills</h3>
                                <div className="skill-category">
                                    <h4>Web Development</h4>
                                    <div className="skills-wrapper">
                                        <span className="skill-tag">HTML</span>
                                        <span className="skill-tag">CSS</span>
                                        <span className="skill-tag">Dasar JavaScript</span>
                                        <span className="skill-tag">React JS (Learning)</span>
                                        <span className="skill-tag">Laravel (Learning)</span>
                                    </div>
                                </div>
                            </div>
                            <div className="glass-panel">
                                <h3>Creative Skills</h3>
                                <div className="skill-category">
                                    <h4>Design & Content</h4>
                                    <div className="skills-wrapper">
                                        <span className="skill-tag">Canva Design</span>
                                        <span className="skill-tag">UI/UX Basic</span>
                                        <span className="skill-tag">Menulis Cerita Pendek</span>
                                        <span className="skill-tag">Content Creation</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>

                    <section id="projects" className="section reveal">
                        <div className="section-header">
                            <h2 className="section-title">Proyek Kecil</h2>
                        </div>
                        <div className="grid-3">
                            <div className="glass-panel project-card">
                                <div className="project-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                        <polyline points="14 2 14 8 20 8"></polyline>
                                        <line x1="16" y1="13" x2="8" y2="13"></line>
                                        <line x1="16" y1="17" x2="8" y2="17"></line>
                                        <polyline points="10 9 9 9 8 9"></polyline>
                                    </svg>
                                </div>
                                <h3 className="project-title">Landing Page Profil Diri</h3>
                                <p className="project-desc">Sebuah website portofolio simpel yang dibuat dari awal menggunakan HTML dan CSS murni untuk melatih pemahaman dasar layouting.</p>
                                <div className="project-tech">
                                    <span>#HTML</span>
                                    <span>#CSS</span>
                                </div>
                            </div>
                            <div className="glass-panel project-card">
                                <div className="project-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                                    </svg>
                                </div>
                                <h3 className="project-title">Desain Feed Instagram</h3>
                                <p className="project-desc">Kumpulan desain visual estetis untuk feed Instagram teman, dibuat menggunakan Canva dengan fokus pada komposisi dan warna.</p>
                                <div className="project-tech">
                                    <span>#Canva</span>
                                    <span>#Design</span>
                                </div>
                            </div>
                            <div className="glass-panel project-card">
                                <div className="project-icon">
                                    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
                                    </svg>
                                </div>
                                <h3 className="project-title">Ocean Theme Profile</h3>
                                <p className="project-desc">Website profil modern ini! Dibangun dengan Laravel, React JS, dan tema desain Ocean dengan glassmorphism UI.</p>
                                <div className="project-tech">
                                    <span>#React</span>
                                    <span>#Laravel</span>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>

                <footer id="contact" className="reveal">
                    <h2 className="section-title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>Mari Terhubung</h2>
                    <div className="social-links">
                        <a href="mailto:naufalsururi10@gmail.com" className="social-btn" title="Email">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                <polyline points="22,6 12,13 2,6"></polyline>
                            </svg>
                        </a>
                        <a href="https://instagram.com/maulanuuu_1" target="_blank" rel="noopener noreferrer" className="social-btn" title="Instagram">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                            </svg>
                        </a>
                        <a href="https://tiktok.com/@nauu_106" target="_blank" rel="noopener noreferrer" className="social-btn" title="TikTok">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"></path>
                            </svg>
                        </a>
                        <a href="https://github.com/Naufal17-create" target="_blank" rel="noopener noreferrer" className="social-btn" title="GitHub">
                            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                            </svg>
                        </a>
                    </div>
                    <p className="footer-text">
                        © {new Date().getFullYear()} Maulana Naufal Fatihus Sururi. Dibuat dengan 🩵 dan tema lautan.
                    </p>
                </footer>
            </div>
        </>
    );
};

export default ProfileApp;
