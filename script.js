// ============================================================
//  DIPESH POUDEL — script.js
//  "Works on my machine." — famous last words
// ============================================================

// ============================================================
//  AWS API GATEWAY CONFIG
//  ─────────────────────────────────────────────────────────
//  SETUP STEPS (all free tier):
//  1. AWS Lambda → create function → paste handler below
//  2. AWS API Gateway → REST API → POST /contact → wire to Lambda
//  3. Enable CORS on the endpoint
//  4. AWS SES → verify iamdpacep@gmail.com as sender
//  5. Replace the placeholder URL below with your real endpoint
//
//  Lambda handler code (Node.js):
//  ─────────────────────────────
//  const AWS = require('aws-sdk');
//  const ses = new AWS.SES();
//  exports.handler = async (event) => {
//    const body = JSON.parse(event.body);
//    await ses.sendEmail({
//      Source: 'iamdpacep@gmail.com',
//      Destination: { ToAddresses: ['iamdpacep@gmail.com'] },
//      Message: {
//        Subject: { Data: `Portfolio Contact: ${body.subject}` },
//        Body: { Text: { Data: `From: ${body.name} <${body.email}>\n\n${body.message}` } }
//      }
//    }).promise();
//    return { statusCode: 200, headers: { 'Access-Control-Allow-Origin': '*' }, body: JSON.stringify({ ok: true }) };
//  };
// ============================================================

const API_ENDPOINT = 'https://9b6e0ol3z1.execute-api.ap-south-1.amazonaws.com/prod/contact';
// Example: 'https://abc123xyz.execute-api.ap-south-1.amazonaws.com/prod/contact'
// Region tip: ap-south-1 (Mumbai) = lowest latency from Nepal

// ============================================================
//  CURSOR
// ============================================================
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');
let mx = 0, my = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left     = mx + 'px';
  cursor.style.top      = my + 'px';
  setTimeout(() => {
    cursorRing.style.left = mx + 'px';
    cursorRing.style.top  = my + 'px';
  }, 90);
});

document.querySelectorAll('a, button, input, textarea').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.classList.add('big'); cursorRing.classList.add('big'); });
  el.addEventListener('mouseleave', () => { cursor.classList.remove('big'); cursorRing.classList.remove('big'); });
});

// ============================================================
//  NAV SCROLL EFFECT
// ============================================================
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 50);
});

// ============================================================
//  HAMBURGER MENU
// ============================================================
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => mobileMenu.classList.toggle('open'));
document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => mobileMenu.classList.remove('open')));

// ============================================================
//  TERMINAL TYPEWRITER
// ============================================================
const terminalCommands = [
  {
    cmd: 'whoami',
    lines: [
      { cls: 'o-text',  txt: 'dipesh-poudel' },
      { cls: 'o-dim',   txt: '// IT Support Specialist. Cloud Learner. DNS Blamer.' }
    ]
  },
  {
    cmd: 'cat experience.txt | grep highlights',
    lines: [
      { cls: 'o-cyan',  txt: '✓ 500+ production issues resolved' },
      { cls: 'o-cyan',  txt: '✓ PowerShell backup automation (AWS S3)' },
      { cls: 'o-cyan',  txt: '✓ Fortinet VPN + VLAN networking' },
      { cls: 'o-dim',   txt: '// 3 companies across Kathmandu' }
    ]
  },
  {
    cmd: 'ping -c 1 opportunity.dp',
    lines: [
      { cls: 'o-text',  txt: 'PING opportunity.dp: 56 data bytes' },
      { cls: 'o-green', txt: '64 bytes: icmp_seq=0 time=18ms  ✅' },
      { cls: 'o-dim',   txt: '// Open for remote roles' }
    ]
  },
  {
    cmd: 'aws sts get-caller-identity',
    lines: [
      { cls: 'o-amber', txt: '{ "Account": "Dipesh",  "Arn": "arn:aws:iam::learner" }' },
      { cls: 'o-dim',   txt: '// AWS SAA cert in progress. Bills in NPR, dreams in U$D.' }
    ]
  },
  {
    cmd: 'sudo systemctl status motivation',
    lines: [
      { cls: 'o-green', txt: '● motivation.service - Active: active (running)' },
      { cls: 'o-text',  txt: '   Main PID: 1 (never stopped)' },
      { cls: 'o-dim',   txt: '// 0 days since last ambitious idea' }
    ]
  }
];

let tIdx = 0;
const typedText = document.getElementById('typedText');
const tcCursor  = document.getElementById('tcCursor');
const tcOutput  = document.getElementById('tcOutput');

function typeCmd(cmd, cb) {
  typedText.textContent = '';
  tcCursor.style.display = 'inline';
  let i = 0;
  const iv = setInterval(() => {
    typedText.textContent += cmd[i++];
    if (i >= cmd.length) { clearInterval(iv); tcCursor.style.display = 'none'; setTimeout(cb, 350); }
  }, 55);
}

function showLines(lines, cb) {
  tcOutput.innerHTML = '';
  lines.forEach((l, idx) => {
    setTimeout(() => {
      const d = document.createElement('div');
      d.className = l.cls;
      d.textContent = l.txt;
      d.style.animation = 'fadeIn 0.3s ease';
      tcOutput.appendChild(d);
    }, idx * 220);
  });
  setTimeout(cb, lines.length * 220 + 1800);
}

function runTerminal() {
  const c = terminalCommands[tIdx % terminalCommands.length];
  typeCmd(c.cmd, () => {
    showLines(c.lines, () => {
      tIdx++;
      setTimeout(() => {
        tcOutput.innerHTML = '';
        typedText.textContent = '';
        tcCursor.style.display = 'inline';
        setTimeout(runTerminal, 500);
      }, 700);
    });
  });
}
setTimeout(runTerminal, 1000);

// ============================================================
//  SCROLL REVEAL (IntersectionObserver)
// ============================================================
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

document.querySelectorAll('.reveal').forEach((el, i) => {
  el.style.transitionDelay = (i % 5) * 0.08 + 's';
  observer.observe(el);
});

// Trigger hero immediately on load
document.querySelectorAll('.hero .reveal').forEach((el, i) => {
  setTimeout(() => el.classList.add('visible'), 200 + i * 120);
});

// ============================================================
//  CONTACT FORM → AWS API GATEWAY
// ============================================================
async function handleContactSubmit() {
  const btn     = document.getElementById('formBtn');
  const btnText = document.getElementById('formBtnText');
  const status  = document.getElementById('formStatus');

  const name    = document.getElementById('f-name').value.trim();
  const email   = document.getElementById('f-email').value.trim();
  const subject = document.getElementById('f-subject').value.trim();
  const message = document.getElementById('f-message').value.trim();

  // Basic validation
  if (!name || !email || !message) {
    showStatus('err', '⚠️ name, email and message are required fields');
    return;
  }
  if (!email.includes('@')) {
    showStatus('err', '⚠️ that email address looks sus...');
    return;
  }

  // Loading state
  btn.disabled   = true;
  btnText.textContent = '⏳ sending...';
  status.className = '';
  status.style.display = 'none';

  // Check if endpoint is configured
  if (API_ENDPOINT.includes('YOUR_API_GATEWAY_URL_HERE')) {
    // ──────────────────────────────────────────────────────
    //  PLACEHOLDER MODE
    //  API Gateway not yet configured — simulates success
    //  Replace API_ENDPOINT at the top of this file with
    //  your real AWS API Gateway URL to go live
    // ──────────────────────────────────────────────────────
    console.log('📬 [PLACEHOLDER] Message that would be sent:', { name, email, subject, message });
    setTimeout(() => {
      btnText.textContent = './send_message.sh ↵';
      btn.disabled = false;
      showStatus('ok', '✅ Message received! (placeholder mode — API Gateway not yet wired)');
      clearForm();
    }, 1200);
    return;
  }

  // ────────────────────────────────────────────────────────
  //  LIVE MODE — POST to AWS API Gateway → Lambda → SES
  // ────────────────────────────────────────────────────────
  try {
    const res = await fetch(API_ENDPOINT, {
      method:  'POST',
      headers: { 'Content-Type': 'application/json' },
      body:    JSON.stringify({ name, email, subject, message })
    });

    if (res.ok) {
      btnText.textContent = './send_message.sh ↵';
      btn.disabled = false;
      showStatus('ok', '✅ Message sent! I\'ll reply within 24h. Definitely not DNS delay.');
      clearForm();
    } else {
      throw new Error(`HTTP ${res.status}`);
    }
  } catch (err) {
    console.error('Contact form error:', err);
    btnText.textContent = './send_message.sh ↵';
    btn.disabled = false;
    showStatus('err', `❌ Failed to send (${err.message}). Try emailing iamdpacep@gmail.com directly.`);
  }
}

function showStatus(type, msg) {
  const s = document.getElementById('formStatus');
  s.textContent  = msg;
  s.className    = type;
  s.style.display = 'block';
}

function clearForm() {
  ['f-name','f-email','f-subject','f-message'].forEach(id => {
    document.getElementById(id).value = '';
  });
}

// ============================================================
//  SMOOTH SCROLL
// ============================================================
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const t = document.querySelector(a.getAttribute('href'));
    if (t) t.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// ============================================================
//  ACTIVE NAV LINK ON SCROLL
// ============================================================
const sections = document.querySelectorAll('section[id]');
const navLinks  = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(s => {
    if (window.scrollY >= s.offsetTop - 180) current = s.id;
  });
  navLinks.forEach(a => {
    a.style.color = '';
    if (a.getAttribute('href') === `#${current}`) a.style.color = 'var(--cyan)';
  });
});

// ============================================================
//  SKILL CARD GLOW ON HOVER
// ============================================================
document.querySelectorAll('.sk-card').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width)  * 100;
    const y = ((e.clientY - r.top)  / r.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, #0f1a2e, #0d1320)`;
  });
  card.addEventListener('mouseleave', () => card.style.background = '');
});

// ============================================================
//  EASTER EGG #1 — KONAMI CODE  ↑↑↓↓←→←→BA
// ============================================================
const KONAMI = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];
let kIdx = 0;
document.addEventListener('keydown', e => {
  kIdx = (e.key === KONAMI[kIdx]) ? kIdx + 1 : 0;
  if (kIdx === KONAMI.length) { kIdx = 0; easterEgg(); }
});

function easterEgg() {
  const el = document.createElement('div');
  el.style.cssText = `
    position:fixed; top:50%; left:50%;
    transform:translate(-50%,-50%);
    background:#080c14; border:1px solid #00e5ff;
    border-radius:12px; padding:2.5rem 3rem;
    font-family:'JetBrains Mono',monospace;
    text-align:center; z-index:99999;
    box-shadow:0 0 60px rgba(0,229,255,0.2);
    animation:fadeIn .4s ease;
  `;
  el.innerHTML = `
    <div style="font-size:2.5rem;margin-bottom:1rem">🕹️</div>
    <div style="color:#00e5ff;font-size:1rem;font-weight:700;margin-bottom:.5rem">CHEAT CODE UNLOCKED</div>
    <div style="color:#7a90b8;font-size:.8rem;margin-bottom:1rem">↑↑↓↓←→←→BA detected</div>
    <div style="color:#00ff88;font-size:.85rem">You think like an IT person. 🤙</div>
    <div style="color:#3d5080;font-size:.72rem;margin-top:.8rem">// Extra lives not available. JIRA tickets are.</div>
    <div style="color:#3d5080;font-size:.65rem;margin-top:1rem">click to close</div>
  `;
  document.body.appendChild(el);
  el.addEventListener('click', () => el.remove());
  setTimeout(() => el.remove(), 6000);
}

// ============================================================
//  EASTER EGG #2 — CONSOLE
// ============================================================
console.log('%c👋 Hey, DevTools detective!', 'font-size:18px;color:#00e5ff;font-weight:bold');
console.log('%cFound the console. Very IT Support of you. 🤙', 'color:#00ff88;font-size:13px');
console.log('%c// Try the Konami Code on the page: ↑↑↓↓←→←→BA', 'color:#7a90b8;font-size:12px;font-style:italic');
console.log('%cDipesh Poudel | iamdpacep@gmail.com | +977 9869757948', 'color:#79b8ff;font-size:12px');
console.log('%c// This site runs on AWS S3 + CloudFront. Built from scratch.', 'color:#3d5080;font-size:11px');

// ============================================================
//  TIMELINE DOT HIGHLIGHT ON SCROLL
// ============================================================
document.querySelectorAll('.tl-item').forEach(item => {
  const dot = item.querySelector('.tl-dot');
  const io  = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) dot.classList.add('active');
    });
  }, { threshold: 0.5 });
  io.observe(item);
});
