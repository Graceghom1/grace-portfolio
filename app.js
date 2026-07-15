/* =============================================
   GRACE GHOMSSI — Portfolio
   Intégrations : EmailJS + Supabase
   ============================================= */

/* ── CONFIG ── */
const EMAILJS_PUBLIC_KEY  = '-4Khzq1VXerEghaBi';
const EMAILJS_SERVICE_ID  = 'service_cq85epo';
const EMAILJS_TEMPLATE_ID = 'template_3kwlxf4';

const SUPABASE_URL = 'https://ermvepkaqnykzzytyrnp.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Ln6YzuitXlo5VRsnclEJ7Q_ydCJgtNv';

/* ── INIT ── */
emailjs.init(EMAILJS_PUBLIC_KEY);
const { createClient } = supabase;
const db = createClient(SUPABASE_URL, SUPABASE_KEY);

/* ── MENU MOBILE ── */
function toggleMenu() {
  document.getElementById('mobile-menu').classList.toggle('open');
}

/* ── ENVOI DU MESSAGE ── */
async function envoyerMessage() {
  const nom     = document.getElementById('c-nom').value.trim();
  const email   = document.getElementById('c-email').value.trim();
  const message = document.getElementById('c-msg').value.trim();
  const btn     = document.getElementById('send-btn');
  const success = document.getElementById('success-msg');
  const error   = document.getElementById('error-msg');

  // Validation
  if (!nom || !email || !message) {
    alert('Veuillez remplir tous les champs.');
    return;
  }
  if (!email.includes('@')) {
    alert('Veuillez entrer un email valide.');
    return;
  }

  // UI loading
  btn.disabled = true;
  btn.innerHTML = '<i class="ti ti-loader"></i> Envoi en cours...';
  success.style.display = 'none';
  error.style.display   = 'none';

  try {
    // 1. Sauvegarder dans Supabase
    const { error: dbError } = await db
      .from('demandes')
      .insert([{ nom, email, message }]);

    if (dbError) throw new Error('Supabase: ' + dbError.message);

    // 2. Envoyer l'email via EmailJS
    await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
      from_name:  nom,
      from_email: email,
      message:    message,
      reply_to:   email
    });

    // Succès
    success.style.display = 'block';
    document.getElementById('c-nom').value   = '';
    document.getElementById('c-email').value = '';
    document.getElementById('c-msg').value   = '';

  } catch (err) {
    console.error('Erreur envoi:', err);
    error.style.display = 'block';
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i class="ti ti-send"></i> Envoyer ma demande';
  }
}

/* ── ANIMATION AU SCROLL ── */
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.service-card, .project-card, .stack-item').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
  observer.observe(el);
});

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.service-card, .project-card, .stack-item').forEach(el => {
    el.classList.add('visible');
  });
});

document.addEventListener('scroll', () => {
  document.querySelectorAll('.service-card, .project-card, .stack-item').forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.style.opacity = '1';
      el.style.transform = 'translateY(0)';
    }
  });
});
