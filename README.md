# Movewell Recovery Studio

<!DOCTYPE html>
<html lang="en">

<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>ASAN PHYSIO | Physiotherapy & Rehabilitation</title>

<link href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@400;500;600;700&display=swap" rel="stylesheet">

<!-- SUPABASE CDN ONLY -->
<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>

<style>
/* =========================
   YOUR ORIGINAL STYLING
========================= */
* { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
body { font-family: 'DM Sans', sans-serif; background: #F3EFE4; color: #30382B; }
:root { --beige: #F3EFE4; --light-beige: #E6DFCE; --army: #505C40; --dark-green: #303C2C; --sage: #899078; --white: #FFFDF7; }
a { text-decoration: none; color: inherit; }
button { font-family: inherit; cursor: pointer; }
.navbar { min-height: 85px; padding: 15px 7%; display: flex; justify-content: space-between; align-items: center; background: var(--beige); position: relative; z-index: 10; }
.logo { font-family: 'Playfair Display', serif; font-size: 27px; font-weight: 700; letter-spacing: 1px; color: var(--dark-green); }
.logo span { color: var(--army); }
.logo small { display: block; font-family: 'DM Sans', sans-serif; font-size: 9px; letter-spacing: 3px; font-weight: 500; color: #777B68; margin-top: 3px; }
.nav-links { display: flex; gap: 32px; align-items: center; font-size: 13px; color: #555B4D; }
.nav-links a { transition: 0.3s; }
.nav-links a:hover, .nav-links a.active { color: var(--army); font-weight: 700; }
.nav-btn { background: var(--army); color: white !important; padding: 13px 24px; border-radius: 4px; font-size: 12px; letter-spacing: 1px; }
.nav-btn:hover { background: var(--dark-green); }
.menu-toggle { display: none; background: var(--army); color: white; border: none; padding: 10px 15px; font-size: 18px; }
.hero { min-height: 570px; display: flex; align-items: center; padding: 70px 8%; background: linear-gradient(90deg, rgba(30,43,30,.84), rgba(30,43,30,.43), rgba(30,43,30,.12)), url('https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1800&q=85'); background-size: cover; background-position: center; color: white; }
.hero-content { max-width: 650px; }
.hero-label { font-size: 11px; letter-spacing: 4px; color: #D5D8BE; margin-bottom: 25px; }
.hero h1 { font-family: 'Playfair Display', serif; font-size: clamp(42px, 6vw, 70px); line-height: 1.12; font-weight: 500; margin-bottom: 25px; }
.hero h1 span { color: #D5D8BE; }
.hero p { max-width: 490px; font-size: 14px; line-height: 2; color: #F0EEE5; margin-bottom: 35px; }
.hero-buttons { display: flex; gap: 15px; flex-wrap: wrap; }
.primary-btn { display: inline-block; background: #899078; color: white; padding: 15px 28px; font-size: 12px; letter-spacing: 1px; border-radius: 3px; transition: .3s; }
.primary-btn:hover { background: #687354; }
.secondary-btn { display: inline-block; border: 1px solid white; color: white; padding: 14px 28px; font-size: 12px; letter-spacing: 1px; border-radius: 3px; transition: .3s; }
.secondary-btn:hover { background: white; color: var(--dark-green); }
.intro { padding: 95px 8%; display: grid; grid-template-columns: 1fr 1fr; gap: 70px; align-items: center; }
.intro-images { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; align-items: center; }
.intro-images img { width: 100%; height: 280px; object-fit: cover; border-radius: 4px; }
.intro-images img:last-child { margin-top: 40px; }
.section-label { color: var(--army); font-size: 11px; letter-spacing: 3px; margin-bottom: 20px; font-weight: 600; }
.intro h2, .section-heading { font-family: 'Playfair Display', serif; font-size: 43px; font-weight: 500; line-height: 1.2; color: var(--dark-green); margin-bottom: 22px; }
.intro p { color: #737568; font-size: 14px; line-height: 2; margin-bottom: 28px; }
.text-link { display: inline-block; color: var(--army); font-size: 13px; font-weight: 700; border-bottom: 1px solid var(--army); padding-bottom: 6px; }
.services { padding: 90px 8%; background: var(--light-beige); text-align: center; }
.services .section-heading { margin-bottom: 15px; }
.section-description { color: #77796D; font-size: 14px; line-height: 1.8; max-width: 560px; margin: 0 auto 45px; }
.service-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; text-align: left; }
.service-card { background: var(--white); padding-bottom: 25px; border-radius: 4px; overflow: hidden; transition: .3s; }
.service-card:hover { transform: translateY(-6px); box-shadow: 0 12px 30px rgba(48,60,44,.09); }
.service-card img { width: 100%; height: 190px; object-fit: cover; }
.service-card h3 { font-family: 'Playfair Display', serif; font-size: 20px; color: var(--dark-green); margin: 20px 17px 10px; }
.service-card p { font-size: 12px; line-height: 1.8; color: #77796D; margin: 0 17px; }
.rehab { display: grid; grid-template-columns: 1fr 1fr; background: var(--dark-green); color: white; }
.rehab-image { min-height: 470px; background-image: url('https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=1100&q=85'); background-size: cover; background-position: center; }
.rehab-content { padding: 80px 12%; display: flex; flex-direction: column; justify-content: center; }
.rehab-content .section-label { color: #C1C8A8; }
.rehab-content h2 { font-family: 'Playfair Display', serif; font-size: 43px; font-weight: 500; line-height: 1.2; margin-bottom: 22px; }
.rehab-content p { color: #D0D3C7; font-size: 13px; line-height: 2; margin-bottom: 30px; }
.rehab-content .primary-btn { align-self: flex-start; }
.why-us { padding: 90px 8%; text-align: center; }
.why-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 35px; margin-top: 45px; }
.why-card { padding: 25px; }
.number { font-family: 'Playfair Display', serif; color: var(--sage); font-size: 36px; margin-bottom: 15px; }
.why-card h3 { font-family: 'Playfair Display', serif; font-size: 22px; margin-bottom: 12px; }
.why-card p { font-size: 13px; color: #77796D; line-height: 1.9; }
.cta { padding: 80px 8%; background: #E6DFCE; text-align: center; }
.cta h2 { font-family: 'Playfair Display', serif; font-size: 42px; color: var(--dark-green); margin-bottom: 18px; }
.cta p { color: #77796D; font-size: 14px; margin-bottom: 30px; }
.footer { background: var(--dark-green); color: white; padding: 55px 8% 25px; }
.footer-content { display: grid; grid-template-columns: 2fr 1fr 1fr; gap: 50px; margin-bottom: 45px; }
.footer h3 { font-family: 'Playfair Display', serif; font-size: 25px; margin-bottom: 15px; }
.footer p, .footer a { color: #C4C9B9; font-size: 12px; line-height: 2.3; }
.footer h4 { font-size: 12px; letter-spacing: 2px; margin-bottom: 15px; }
.footer-links { display: flex; flex-direction: column; }
.footer-bottom { border-top: 1px solid #56614D; padding-top: 22px; text-align: center; font-size: 11px; color: #B7BDAE; }
.reveal { opacity: 0; transform: translateY(25px); transition: opacity .7s ease, transform .7s ease; }
.reveal.visible { opacity: 1; transform: translateY(0); }
@media(max-width: 900px) { .service-grid { grid-template-columns: repeat(2, 1fr); } .nav-links { gap: 15px; } }
@media(max-width: 650px) { .navbar { padding: 20px 5%; flex-wrap: wrap; gap: 15px; } .menu-toggle { display: block; } .nav-links { display: none; flex-direction: column; align-items: flex-start; width: 100%; gap: 20px; padding: 15px 0; } .nav-links.show { display: flex; } .hero { min-height: 500px; padding: 55px 7%; } .intro, .rehab { grid-template-columns: 1fr; } .intro { padding: 65px 7%; gap: 40px; } .intro h2, .section-heading, .rehab-content h2, .cta h2 { font-size: 34px; } .service-grid { grid-template-columns: 1fr; } .services, .why-us { padding: 65px 7%; } .why-grid { grid-template-columns: 1fr; gap: 10px; } .rehab-content { padding: 65px 8%; } .footer-content { grid-template-columns: 1fr; gap: 30px; } }

/* LOGIN PANEL */
.login-overlay { display: none; position: fixed; inset: 0; z-index: 9999; background: rgba(20, 29, 20, .72); align-items: center; justify-content: center; padding: 20px; }
.login-overlay.open { display: flex; }
.login-panel { width: 100%; max-width: 430px; max-height: 90vh; overflow-y: auto; position: relative; background: var(--white); color: var(--dark-green); padding: 38px; border-radius: 5px; box-shadow: 0 18px 55px rgba(0,0,0,.25); }
.login-close { position: absolute; top: 12px; right: 16px; border: 0; background: transparent; color: var(--dark-green); font-size: 28px; cursor: pointer; }
.login-panel h2 { font-family: 'Playfair Display', serif; font-size: 30px; margin: 10px 0; }
.login-panel .login-subtitle { color: #77796D; font-size: 13px; line-height: 1.7; margin-bottom: 22px; }
.login-role-buttons { display: flex; gap: 10px; margin-bottom: 18px; }
.login-role-buttons button { flex: 1; padding: 12px; border: 1px solid var(--army); background: transparent; color: var(--army); border-radius: 3px; cursor: pointer; }
.login-role-buttons button.active { background: var(--army); color: white; }
.login-panel label { display: block; font-size: 12px; font-weight: 700; margin: 13px 0 6px; }
.login-panel input { width: 100%; padding: 12px; border: 1px solid #D5D0C4; border-radius: 3px; font: inherit; background: white; }
.login-submit { width: 100%; margin-top: 20px; padding: 14px; border: 0; border-radius: 3px; background: var(--army); color: white; font-weight: 700; letter-spacing: 1px; cursor: pointer; }
.login-submit:hover { background: var(--dark-green); }
.login-feedback { min-height: 20px; margin-top: 13px; font-size: 13px; line-height: 1.5; text-align: center; }
.login-home-link { display: block; text-align: center; margin-top: 15px; color: var(--army); font-size: 12px; }
@media(max-width: 480px) { .login-panel { padding: 30px 22px; } }

/* PORTAL PAGES */
.portal-page { min-height: 100vh; background: #F3EFE4; color: #303C2C; font-family: 'DM Sans', sans-serif; }
.portal-page[hidden] { display: none!important; }
.portal-header { min-height: 76px; padding: 15px 6%; display: flex; align-items: center; justify-content: space-between; background: #FFFDF7; border-bottom: 1px solid #E6DFCE; }
.portal-brand { font-family: 'Playfair Display', serif; font-size: 25px; font-weight: 700; letter-spacing: 1px; color: #303C2C; text-decoration: none; }
.portal-brand span { color: #899078; }
.portal-header-right { display: flex; align-items: center; gap: 22px; }
.portal-user-label, .portal-eyebrow { font-size: 11px; letter-spacing: 2px; font-weight: 700; color: #899078; }
.portal-logout, .portal-action { border: 0; border-radius: 5px; background: #505C40; color: #FFFDF7; padding: 11px 20px; font-weight: 700; cursor: pointer; }
.portal-logout:hover, .portal-action:hover { background: #303C2C; }
.portal-main { width: min(1100px,88%); margin: 0 auto; padding: 55px 0 75px; }
.portal-main h1 { font-family: 'Playfair Display', serif; font-size: clamp(34px,5vw,48px); font-weight: 600; margin: 8px 0; color: #303C2C; }
.portal-intro { color: #6f7565; margin: 0 0 32px; }
.portal-stats { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; margin: 28px 0 45px; }
.portal-stat, .portal-tool, .patient-welcome-card, .next-appointment { background: #FFFDF7; border: 1px solid #E6DFCE; border-radius: 10px; padding: 23px; }
.portal-stat span, .portal-stat small { display: block; color: #777d6c; }
.portal-stat strong { display: block; font-family: 'Playfair Display', serif; font-size: 34px; margin: 8px 0; color: #505C40; }
.portal-stat small { font-size: 12px; }
.portal-section { margin-top: 42px; }
.portal-section h2 { font-family: 'Playfair Display', serif; font-size: 29px; margin: 5px 0 20px; }
.portal-tools { display: grid; grid-template-columns: repeat(3,1fr); gap: 18px; }
.portal-tool-icon { font-size: 26px; color: #899078; }
.portal-tool h3 { font-family: 'Playfair Display', serif; font-size: 21px; margin: 12px 0 7px; }
.portal-tool p { font-size: 14px; line-height: 1.7; color: #73796a; min-height: 48px; }
.portal-action { margin-top: 10px; font-size: 12px; }
.portal-notice { padding: 13px 16px; border-left: 3px solid #899078; background: #E6DFCE; color: #505C40; font-size: 13px; margin-top: 22px; }
.portal-table-wrap { overflow-x: auto; background: #FFFDF7; border: 1px solid #E6DFCE; border-radius: 10px; }
.portal-table { width: 100%; border-collapse: collapse; text-align: left; font-size: 14px; }
.portal-table th, .portal-table td { padding: 16px 18px; border-bottom: 1px solid #eee9dc; white-space: nowrap; }
.portal-table th { color: #899078; font-size: 11px; letter-spacing: 1px; }
.portal-status { display: inline-block; background: #e8eee2; color: #505C40; padding: 6px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; white-space: nowrap; }
.patient-welcome-card { display: flex; align-items: center; justify-content: space-between; background: #505C40; color: #FFFDF7; }
.patient-welcome-card .portal-eyebrow { color: #d9dfcf; }
.patient-welcome-card h2 { font-family: 'Playfair Display', serif; font-size: 28px; margin: 8px 0; }
.patient-welcome-card p { margin: 0; color: #edf0e8; }
.patient-welcome-mark { font-size: 48px; opacity: .8; }
.next-appointment { display: flex; align-items: center; gap: 20px; }
.appointment-date { width: 65px; height: 70px; flex-shrink: 0; border-radius: 8px; background: #E6DFCE; display: flex; flex-direction: column; align-items: center; justify-content: center; color: #505C40; }
.appointment-date strong { font-size: 27px; }.appointment-date span { font-size: 11px; letter-spacing: 1px; }
.next-appointment h3 { margin: 0 0 5px; font-family: 'Playfair Display', serif; }
.next-appointment p, .next-appointment small { color: #73796a; margin: 4px 0; font-size: 13px; }
.next-appointment .portal-status { margin-left: auto; }
@media(max-width:700px){ .portal-main{padding-top:35px} .portal-stats,.portal-tools{grid-template-columns:1fr} .portal-header{padding:14px 5%} .portal-header-right{gap:10px} .portal-user-label{display:none} .next-appointment{align-items:flex-start;flex-wrap:wrap} .next-appointment .portal-status{margin-left:85px} .portal-stat strong{font-size:30px} }
</style>
</head>

<body>

<!-- NAVIGATION -->
<header class="navbar">
    <a href="#home" class="logo">ASAN PHYSIO<span>.</span><small>PHYSIOTHERAPY & REHABILITATION</small></a>
    <button class="menu-toggle" id="menuToggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav class="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#rehabilitation">Rehabilitation</a>
        <a href="#contact">Contact</a>
        <a href="#loginModal" data-open-login="true" class="nav-btn">LOGIN</a>
    </nav>
</header>

<!-- HERO SECTION -->
<section class="hero" id="home">
    <div class="hero-content">
        <div class="hero-label">WELCOME TO ASAN PHYSIO</div>
        <h1>Your Journey To<br><span>Better Movement</span><br>Starts Here.</h1>
        <p>Discover personalized physiotherapy and rehabilitation care designed to help you recover, regain strength and enjoy a healthier, more active life.</p>
        <div class="hero-buttons">
            <a href="#loginModal" data-open-login="true" class="primary-btn">GET STARTED</a>
            <a href="#services" class="secondary-btn">EXPLORE SERVICES</a>
        </div>
    </div>
</section>

<!-- ABOUT / SERVICES / REHAB / WHY US -->
<section class="intro" id="about">
    <div class="intro-images">
        <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?auto=format&fit=crop&w=700&q=85" alt="Physical therapy exercise">
        <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=85" alt="Rehabilitation and movement">
    </div>
    <div class="intro-content">
        <div class="section-label">ABOUT ASAN PHYSIO</div>
        <h2>Helping You Move With Confidence.</h2>
        <p>At ASAN PHYSIO, we believe that better movement creates a better quality of life. Our platform brings physiotherapy and rehabilitation support together in one convenient place.</p>
        <a href="#services" class="text-link">DISCOVER MORE →</a>
    </div>
</section>

<section class="services" id="services">
    <div class="section-label">WHAT WE OFFER</div>
    <h2 class="section-heading">Care Designed Around You</h2>
    <p class="section-description">Explore different areas of physiotherapy and rehabilitation designed to support your recovery journey.</p>
    <div class="service-grid">
        <div class="service-card"><img src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=700&q=85"><h3>Physical Therapy</h3><p>Support for improving movement, strength and everyday physical function.</p></div>
        <div class="service-card"><img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=700&q=85"><h3>Exercise Rehabilitation</h3><p>Guided exercise activities to help improve mobility and physical performance.</p></div>
        <div class="service-card"><img src="https://images.unsplash.com/photo-1519823551278-64ac92734fb1?auto=format&fit=crop&w=700&q=85"><h3>Pain Management</h3><p>Supportive care focused on managing discomfort and improving daily movement.</p></div>
        <div class="service-card"><img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&w=700&q=85"><h3>Mobility & Flexibility</h3><p>Activities that support flexibility, balance and comfortable movement.</p></div>
    </div>
</section>

<section class="rehab" id="rehabilitation">
    <div class="rehab-image"></div>
    <div class="rehab-content">
        <div class="section-label">YOUR RECOVERY JOURNEY</div>
        <h2>Small Steps. Stronger Movement.</h2>
        <p>Recovery is a journey, and every step matters. Access exercise guidance, follow your progress and stay connected with your physiotherapy care.</p>
        <a href="#loginModal" data-open-login="true" class="primary-btn">EXPLORE YOUR PORTAL</a>
    </div>
</section>

<section class="why-us">
    <div class="section-label">THE ASAN PHYSIO APPROACH</div>
    <h2 class="section-heading">Making Recovery Easier</h2>
    <div class="why-grid">
        <div class="why-card"><div class="number">01</div><h3>Easy Access</h3><p>Access your exercise instructions and rehabilitation information in one place.</p></div>
        <div class="why-card"><div class="number">02</div><h3>Progress Tracking</h3><p>Review your exercise progress and stay informed about your recovery.</p></div>
        <div class="why-card"><div class="number">03</div><h3>Doctor Support</h3><p>Keep your physiotherapy information organized and accessible to your care team.</p></div>
    </div>
</section>

<section class="cta" id="contact">
    <div class="section-label">BEGIN YOUR JOURNEY</div>
    <h2>Take the First Step Towards Better Movement.</h2>
    <p>Your journey towards a more active lifestyle starts here.</p>
    <a href="#loginModal" data-open-login="true" class="primary-btn">GET STARTED TODAY</a>
</section>

<footer class="footer">
    <div class="footer-content">
        <div><h3>ASAN PHYSIO.</h3><p>Physiotherapy and rehabilitation support designed to make movement easier and recovery more accessible.</p></div>
        <div><h4>QUICK LINKS</h4><div class="footer-links"><a href="#home">Home</a><a href="#about">About Us</a><a href="#services">Services</a><a href="#contact">Contact</a></div></div>
        <div><h4>PORTAL</h4><div class="footer-links"><a href="#loginModal" data-open-login="true">Login</a><a href="#rehabilitation">Rehabilitation</a><a href="#services">Exercise Guidance</a></div></div>
    </div>
    <div class="footer-bottom">© 2026 ASAN PHYSIO. All Rights Reserved.</div>
</footer>

<!-- LOGIN PANEL -->
<div class="login-overlay" id="loginModal" role="dialog" aria-modal="true">
    <div class="login-panel">
        <button type="button" class="login-close" id="closeLogin" aria-label="Close login">&times;</button>
        <h2>ASAN PHYSIO<span>.</span></h2>
        <p class="login-subtitle">PHYSIOTHERAPY &amp; REHABILITATION</p>
        <h2 id="loginWelcome">Patient Login</h2>
        <p class="login-subtitle" id="loginDescription">Access your appointments and exercise plan.</p>
        <div class="login-role-buttons">
            <button type="button" id="patientRole" class="active">Patient</button>
            <button type="button" id="adminRole">Doctor</button>
        </div>
        <form id="asanLoginForm">
            <label for="asanEmail">Email Address</label>
            <input type="email" id="asanEmail" placeholder="pat@demo.com" value="pat@demo.com" required>
            <label for="asanPassword">Password</label>
            <input type="password" id="asanPassword" placeholder="password123" value="password123" required>
            <button type="submit" class="login-submit" id="loginSubmit">PATIENT LOGIN</button>
        </form>
        <p class="login-feedback" id="loginFeedback" aria-live="polite"></p>
        <a href="#home" class="login-home-link" id="backToHome">Back to Home</a>
    </div>
</div>

<!-- DOCTOR DASHBOARD -->
<div class="portal-page" id="doctorDashboard" hidden>
    <header class="portal-header">
        <a class="portal-brand" href="#">ASAN PHYSIO<span>.</span></a>
        <div class="portal-header-right">
            <span class="portal-user-label">DOCTOR PORTAL</span>
            <button class="portal-logout" type="button" data-logout>Logout</button>
        </div>
    </header>
    <main class="portal-main">
        <p class="portal-eyebrow">DOCTOR PORTAL</p>
        <h1>Doctor Dashboard</h1>
        <p class="portal-intro">Manage your patients and review their physiotherapy reports.</p>

        <div class="portal-stats">
            <article class="portal-stat"><span>Total Patients</span><strong id="doc-patient-count">0</strong><small>Registered patients</small></article>
            <article class="portal-stat"><span>Active Plans</span><strong id="doc-assignment-count">0</strong><small>Assigned exercises</small></article>
            <article class="portal-stat"><span>Reports Received</span><strong id="doc-report-count">0</strong><small>Completed sessions</small></article>
        </div>

        <section class="portal-section">
            <p class="portal-eyebrow">PATIENT MANAGEMENT</p><h2>Your Patients</h2>
            <div class="portal-table-wrap">
                <table class="portal-table">
                    <thead><tr><th>Patient Name</th><th>Account ID</th><th>Action</th></tr></thead>
                    <tbody id="doctor-patient-list">
                        <tr><td colspan="3">Loading patients...</td></tr>
                    </tbody>
                </table>
            </div>
        </section>

        <section class="portal-section">
            <p class="portal-eyebrow">LIVE FEED</p><h2>Recent Exercise Reports</h2>
            <div class="portal-table-wrap">
                <table class="portal-table">
                    <thead><tr><th>Patient</th><th>Exercise</th><th>Reps</th><th>Accuracy</th><th>Date</th></tr></thead>
                    <tbody id="doctor-report-list">
                        <tr><td colspan="5">No reports yet.</td></tr>
                    </tbody>
                </table>
            </div>
        </section>
    </main>
</div>

<!-- PATIENT DASHBOARD -->
<div class="portal-page" id="patientDashboard" hidden>
    <header class="portal-header">
        <a class="portal-brand" href="#">ASAN PHYSIO<span>.</span></a>
        <div class="portal-header-right">
            <span class="portal-user-label">PATIENT PORTAL</span>
            <button class="portal-logout" type="button" data-logout>Logout</button>
        </div>
    </header>
    <main class="portal-main">
        <p class="portal-eyebrow">PATIENT PORTAL</p>
        <h1>Welcome to Your Dashboard</h1>
        <p class="portal-intro">Your physiotherapy journey, all in one place.</p>

        <section class="patient-welcome-card">
            <div><p class="portal-eyebrow">YOUR ACCOUNT</p><h2 id="patientWelcomeName">Welcome!</h2><p id="patientWelcomeEmail">Loading...</p></div>
            <div class="patient-welcome-mark">✚</div>
        </section>

        <section class="portal-section" style="margin-top: 35px;">
            <div style="display:flex; justify-content:space-between; align-items:center;">
                <h2>My Exercise Plan</h2>
                <button class="portal-action" onclick="processPayment()" style="background:#899078;">Pay Rs. 1500</button>
            </div>
            <div class="portal-tools" id="patient-exercise-list" style="margin-top:20px;">
                <!-- Exercises injected here -->
            </div>
        </section>
    </main>
</div>

<script>
// ==========================================
// 1. SUPABASE INITIALIZATION
// ==========================================
// 🚨 PUT YOUR URL AND KEY HERE
const SUPABASE_URL = 'YOUR_SUPABASE_URL'; 
const SUPABASE_ANON_KEY = 'YOUR_SUPABASE_ANON_KEY';
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// ==========================================
// 2. UI LOGIC (NAV, SCROLL)
// ==========================================
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", function() {
    navLinks.classList.toggle("show");
    const isOpen = navLinks.classList.contains("show");
    menuToggle.textContent = isOpen ? "✕" : "☰";
});
document.querySelectorAll('.nav-links a[href^="#"]').forEach(link => {
    link.addEventListener("click", function(event) {
        const target = document.querySelector(this.getAttribute("href"));
        if (target) { event.preventDefault(); target.scrollIntoView({ behavior: "smooth" }); }
        navLinks.classList.remove("show"); menuToggle.textContent = "☰";
    });
});

// ==========================================
// 3. SUPABASE AUTH & PORTAL ROUTING
// ==========================================
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");
const loginFeedback = document.getElementById("loginFeedback");
let selectedLoginRole = "Patient";

document.querySelectorAll('[data-open-login="true"]').forEach(link => {
    link.addEventListener("click", (e) => { e.preventDefault(); loginModal.classList.add("open"); document.body.style.overflow = "hidden"; });
});
document.getElementById("backToHome").addEventListener("click", () => { loginModal.classList.remove("open"); document.body.style.overflow = ""; });
closeLogin.addEventListener("click", () => { loginModal.classList.remove("open"); document.body.style.overflow = ""; });

document.getElementById("patientRole").addEventListener("click", () => {
    selectedLoginRole = "Patient";
    document.getElementById("patientRole").classList.add("active");
    document.getElementById("adminRole").classList.remove("active");
    document.getElementById("loginWelcome").textContent = "Patient Login";
    document.getElementById("loginSubmit").textContent = "PATIENT LOGIN";
    document.getElementById("asanEmail").value = "pat@demo.com";
});
document.getElementById("adminRole").addEventListener("click", () => {
    selectedLoginRole = "Doctor";
    document.getElementById("adminRole").classList.add("active");
    document.getElementById("patientRole").classList.remove("active");
    document.getElementById("loginWelcome").textContent = "Doctor Login";
    document.getElementById("loginSubmit").textContent = "DOCTOR LOGIN";
    document.getElementById("asanEmail").value = "doc@demo.com";
});

// REAL SUPABASE LOGIN
document.getElementById("asanLoginForm").addEventListener("submit", async function(event) {
    event.preventDefault();
    const email = document.getElementById("asanEmail").value.trim();
    const password = document.getElementById("asanPassword").value;
    loginFeedback.textContent = "Authenticating...";

    const { data, error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
        loginFeedback.textContent = "Error: " + error.message;
        return;
    }

    loginFeedback.textContent = "";
    loginModal.classList.remove("open");
    document.body.style.overflow = "";

    document.querySelectorAll("body > *:not(script):not(.portal-page)").forEach(el => el.style.display = "none");
    document.querySelectorAll(".portal-page").forEach(el => el.hidden = true);

    if (data.user.user_metadata.role === 'doctor') {
        document.getElementById("doctorDashboard").hidden = false;
        loadDoctorData();
    } else {
        document.getElementById("patientDashboard").hidden = false;
        loadPatientData(data.user);
    }
});

document.querySelectorAll("[data-logout]").forEach(btn => {
    btn.addEventListener("click", async () => {
        await supabase.auth.signOut();
        document.querySelectorAll(".portal-page").forEach(el => el.hidden = true);
        document.querySelectorAll("body > *:not(script):not(.portal-page)").forEach(el => el.style.display = "");
        window.scrollTo(0,0);
    });
});

// ==========================================
// 4. DOCTOR DASHBOARD LOGIC
// ==========================================
async function loadDoctorData() {
    const { data: patients } = await supabase.from('profiles').select('*').eq('role', 'patient');
    document.getElementById('doc-patient-count').textContent = patients ? patients.length : 0;
    
    const patientList = document.getElementById('doctor-patient-list');
    if (patients && patients.length > 0) {
        patientList.innerHTML = patients.map(p => `
            <tr><td><strong>${p.full_name}</strong></td><td>${p.id.split('-')[0]}...</td><td><span class="portal-status">Active</span></td></tr>
        `).join('');
    } else {
        patientList.innerHTML = `<tr><td colspan="3">No patients found.</td></tr>`;
    }

    const { data: sessions } = await supabase
        .from('sessions')
        .select('*, assignments(*, exercises(*), profiles!patient_id(full_name))')
        .order('created_at', { ascending: false });

    document.getElementById('doc-report-count').textContent = sessions ? sessions.length : 0;

    const reportList = document.getElementById('doctor-report-list');
    if (sessions && sessions.length > 0) {
        reportList.innerHTML = sessions.map(s => `
            <tr>
                <td><strong>${s.assignments.profiles.full_name}</strong></td>
                <td>${s.assignments.exercises.name}</td>
                <td>${s.reps_completed}</td>
                <td><span class="portal-status" style="background:#dcfce7; color:#166534;">${s.accuracy_pct}%</span></td>
                <td>${new Date(s.created_at).toLocaleTimeString()}</td>
            </tr>
        `).join('');
    } else {
        reportList.innerHTML = `<tr><td colspan="5">No reports received yet.</td></tr>`;
    }
}

// REALTIME LISTENER
supabase.channel('live-reports')
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'sessions' }, () => {
        loadDoctorData(); 
    }).subscribe();

// ==========================================
// 5. PATIENT DASHBOARD & PAYMENT LOGIC
// ==========================================
async function loadPatientData(user) {
    const name = user.user_metadata.full_name || "Patient";
    document.getElementById("patientWelcomeName").textContent = `Welcome, ${name}!`;
    document.getElementById("patientWelcomeEmail").textContent = user.email;

    const { data: assignments } = await supabase.from('assignments').select('*, exercises(*)').eq('status', 'pending');
    
    const container = document.getElementById('patient-exercise-list');
    if (assignments && assignments.length > 0) {
        container.innerHTML = assignments.map(a => `
            <article class="portal-tool">
                <div class="portal-tool-icon">♡</div>
                <h3>${a.exercises.name}</h3>
                <p>${a.exercises.description}</p>
                <p style="font-size:12px; color:#899078; margin-top:10px;">Target: ${a.target_reps} reps</p>
                <!-- Changed button to simulate exercise instead of MediaPipe -->
                <button class="portal-action" style="width:100%; margin-top:15px;" onclick="simulateExercise('${a.id}', '${a.exercises.name}', ${a.exercises.target_angle})">Complete Exercise (Demo)</button>
            </article>
        `).join('');
    } else {
        container.innerHTML = `<p style="color:#777;">No exercises assigned yet. Check back later!</p>`;
    }
}

async function processPayment() {
    const user = (await supabase.auth.getUser()).data.user;
    await supabase.from('payments').insert({
        patient_id: user.id,
        amount_cents: 150000,
        description: 'Physio Session - Dr. Sarah',
        method: 'demo',
        status: 'paid'
    });
    alert("Payment of Rs. 1500 Successful! (Demo)");
}

// ==========================================
// 6. SIMULATE EXERCISE (NO MEDIAPIPE)
// ==========================================
async function simulateExercise(assignmentId, exerciseName, targetAngle) {
    const confirmDone = confirm(`Ready to complete your ${exerciseName}?\n\n(MediaPipe camera disabled. Click OK to simulate 10 perfect reps and send the report to the doctor).`);
    
    if (!confirmDone) return;

    // Fake the results that MediaPipe would have generated
    const fakeReps = 10;
    const fakeGoodReps = 10;
    
    await supabase.from('sessions').insert({
        assignment_id: assignmentId,
        reps_completed: fakeReps,
        good_reps: fakeGoodReps,
        best_angle: targetAngle,
        accuracy_pct: 100,
        duration_seconds: 45,
        feedback_summary: `Completed ${fakeReps} simulated reps with perfect form.`
    });

    alert("Report successfully sent to your doctor!");
    
    // Refresh the patient dashboard to update the list
    const user = (await supabase.auth.getUser()).data.user;
    loadPatientData(user);
}
</script>
</body>
</html>okay so like everythings going well i jst need you to start a demo session foe my exercise plan for media piping where the users actions and exercises are taken as inouts and is critised through angles and graphs using a skeletal diagram take camera for input pleaspleaseplease make it work

This project was built with [Lovable](https://lovable.dev).

**Live app**: https://movewell-recovery-studio.lovable.app

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/41f1098f-45b6-5a92-9b73-48fac5e99f0e).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
