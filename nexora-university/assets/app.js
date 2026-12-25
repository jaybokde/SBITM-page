const navItems = [
  ["Home", "index.html"], ["About Us", "about.html"], ["Academics", "academics.html"],
  ["Campus Life", "campus-life.html"], ["Admissions", "admissions.html"], ["Contact", "contact.html"]
];
const current = location.pathname.split("/").pop() || "index.html";
const header = document.getElementById("site-header");
if (header) {
  header.innerHTML = `<header class="site-header"><div class="container nav-wrap">
    <a class="brand" href="index.html" aria-label="Shri Balaji Institute of Technology and Management home"><div class="logo"><img class="brand-logo" src="assets/sbitm-logo.jpeg" alt="SBITM logo"></div><div><h2>SBITM</h2><span>Shri Balaji Institute of Technology &amp; Management</span></div></a>
    <div class="header-logos" aria-label="RGPV and AICTE logos"><img src="assets/rgpv-logo.png" alt="RGPV logo"><img src="assets/aicte-logo.png" alt="AICTE logo"></div>
    <button class="menu-toggle" aria-label="Toggle navigation" aria-expanded="false">☰</button>
    <nav class="main-nav" aria-label="Main navigation">${navItems.map(([label, url]) => `<a href="${url}" class="${current === url ? 'active' : ''}">${label}</a>`).join("")}<a class="nav-apply" href="https://sbitmbetul.edu.in/" target="_blank" rel="noopener noreferrer">Apply Now</a></nav>
  </div></header>`;

  const headerStyle = document.createElement("style");
  headerStyle.textContent = `
    #site-header { position: sticky; top: 0; z-index: 1000; width: 100%; }
    .site-header { height: 82px !important; position: relative !important; top: auto !important; left: auto !important; right: auto !important; background: #fff !important; border-bottom: 1px solid #e2e8f0 !important; backdrop-filter: none !important; box-shadow: 0 3px 15px rgba(0,0,0,.06) !important; }
    .site-header .nav-wrap { height: 82px; display: flex; align-items: center; justify-content: space-between; }
    .site-header .container { width: min(1160px, 90%) !important; }
    .site-header .brand { display: flex !important; align-items: center; gap: 12px; min-width: 0; }
    .site-header .logo { width: 60px !important; height: 60px !important; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
    .site-header .brand-logo { width: 60px !important; height: 60px !important; object-fit: cover; border-radius: 50%; }
    .site-header .brand h2 { font-family: 'Space Grotesk', sans-serif; font-size: 16px !important; font-weight: 700 !important; line-height: 1.35; letter-spacing: -.045em; margin: 0; color: #06366c !important; }
    .site-header .brand > div > span { display: block; color: #64748b !important; font-size: 11px !important; font-weight: 500 !important; line-height: 1.35; margin-top: 3px; }
    .site-header .brand small { display: none; }
    .site-header .header-logos { display: flex; align-items: center; gap: 8px; margin-left: auto; margin-right: 23px; }
    .site-header .header-logos img { width: 44px; height: 44px; object-fit: contain; }
    .site-header .main-nav { display: flex; align-items: center; gap: 23px; }
    .site-header .main-nav a { font-family: 'DM Sans', sans-serif; font-size: 13px !important; font-weight: 600 !important; color: #44566b !important; }
    .site-header .main-nav a:hover, .site-header .main-nav a.active { color: #0756a5 !important; }
    .site-header .main-nav .nav-apply { background: #0756a5 !important; border: 0 !important; border-radius: 6px; color: #fff !important; padding: 12px 18px; }
    @media (max-width: 900px) {
      .site-header { height: 78px !important; }
      .site-header .nav-wrap { height: 78px; }
      .site-header .brand h2 { font-size: 15px !important; }
      .site-header .brand > div > span { font-size: 10px !important; }
      .site-header .header-logos { margin-right: 10px; }
      .site-header .header-logos img { width: 36px; height: 36px; }
      .site-header .menu-toggle { display: block !important; border: 0; background: #eaf4ff; color: #0756a5; padding: 9px 12px; font-size: 23px; border-radius: 6px; cursor: pointer; }
      .site-header .main-nav { display: none; position: absolute; top: 78px; left: 0; right: 0; padding: 18px 5%; background: #fff; border-bottom: 1px solid #e2e8f0; box-shadow: 0 10px 20px rgba(15,45,80,.08); }
      .site-header .main-nav.open { display: grid; gap: 12px; }
      .site-header .main-nav .nav-apply { justify-self: start; }
    }
  `;
  document.head.appendChild(headerStyle);
}
const footer = document.getElementById("site-footer");
if (footer) {
  footer.innerHTML = `<footer class="site-footer"><div class="container footer-top"><div><a class="brand" href="index.html"><img class="brand-logo" src="assets/sbitm-logo.jpeg" alt="SBITM logo"><span>SBITM<small>BETUL</small></span></a><p class="footer-tag">Building skills. Creating futures.</p></div><div class="footer-links"><div><b>EXPLORE</b><a href="about.html">About</a><a href="academics.html">Academics</a><a href="campus-life.html">Campus life</a></div><div><b>INFORMATION</b><a href="admissions.html">Admissions</a><a href="placements.html">Careers</a><a href="contact.html">Contact</a></div></div></div><div class="container footer-bottom"><span>© 2026 SBITM Betul.</span><span>Shri Balaji Institute <i>✳</i></span></div></footer>`;
}
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");
if (toggle && nav) toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
document.querySelectorAll("form").forEach(form => form.addEventListener("submit", event => {
  event.preventDefault();
  if (!form.reportValidity()) return;
  const message = form.querySelector(".form-message");
  if (message) message.textContent = "Thanks — this demo form is working locally. Connect a secure backend to receive real enquiries.";
  form.reset();
}));
const observer = new IntersectionObserver(entries => entries.forEach(entry => {
  if (entry.isIntersecting) { entry.target.classList.add("visible"); observer.unobserve(entry.target); }
}), { threshold: 0.12 });
document.querySelectorAll(".feature-card,.program-card,.life-card,.values-grid article,.career-grid article").forEach(el => {
  el.classList.add("reveal"); observer.observe(el);
});
