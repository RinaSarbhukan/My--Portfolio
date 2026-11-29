/**
 * Rina Sarbhukan - Full-Stack Developer Portfolio
 * Micro-interactions, Mobile Navigation, Copy to Clipboard, Form Handling, Scrollspy
 */

document.addEventListener('DOMContentLoaded', () => {
  const typedRole = document.getElementById('hero-role-typed');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (typedRole && !prefersReducedMotion) {
    const phrases = [
      'FULL STACK DEVELOPER',
      'MERN STACK DEVELOPER',
      'PYTHON DEVELOPER',
      'BUILDING RELIABLE WEB APPS'
    ];
    let phraseIndex = 0;
    let characterIndex = 0;
    let isDeleting = false;

    const typeNextCharacter = () => {
      const phrase = phrases[phraseIndex];
      typedRole.textContent = phrase.slice(0, characterIndex);

      if (!isDeleting && characterIndex === phrase.length) {
        isDeleting = true;
        window.setTimeout(typeNextCharacter, 1400);
        return;
      }

      if (isDeleting && characterIndex === 0) {
        isDeleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
        window.setTimeout(typeNextCharacter, 300);
        return;
      }

      characterIndex += isDeleting ? -1 : 1;
      window.setTimeout(typeNextCharacter, isDeleting ? 45 : 85);
    };

    typedRole.textContent = '';
    window.setTimeout(typeNextCharacter, 350);
  }

  // 1. Mobile Menu Toggle
  const mobileToggle = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');

  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      const isExpanded = mobileToggle.getAttribute('aria-expanded') === 'true';
      mobileToggle.setAttribute('aria-expanded', !isExpanded);
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking on a link
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 2. Sticky Header Shadow on Scroll
  const siteHeader = document.getElementById('site-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 20) {
      siteHeader?.classList.add('scrolled');
    } else {
      siteHeader?.classList.remove('scrolled');
    }
  });

  // 3. Scrollspy: Active Nav Link Highlight for All Sections
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-menu a');

  const highlightNav = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNav);

  // 4. One-Click Copy Email to Clipboard
  const copyBtn = document.getElementById('copy-email-btn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'rinasarbhukan31@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
        const originalText = copyBtn.innerText;
        copyBtn.innerText = 'Copied! ✓';
        copyBtn.style.backgroundColor = '#10b981';
        copyBtn.style.borderColor = '#10b981';
        copyBtn.style.color = '#ffffff';

        setTimeout(() => {
          copyBtn.innerText = originalText;
          copyBtn.style.backgroundColor = '';
          copyBtn.style.borderColor = '';
          copyBtn.style.color = '';
        }, 2200);
      } catch (err) {
        prompt('Copy email:', email);
      }
    });
  }

  // 5. Contact Form Submission Handling
  const contactForm = document.getElementById('contact-form');
  const successBanner = document.getElementById('form-success-banner');
  const errorBanner = document.getElementById('form-error-banner');

  if (contactForm && successBanner && errorBanner) {
    contactForm.addEventListener('submit', async (e) => {
      e.preventDefault();

      const nameInput = document.getElementById('contact-name');
      const emailInput = document.getElementById('contact-email');
      const messageInput = document.getElementById('contact-message');

      if (!nameInput.value.trim() || !emailInput.value.trim() || !messageInput.value.trim()) {
        alert('Please fill out all required fields before sending.');
        return;
      }

      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending Message...</span>';
      submitBtn.disabled = true;
      successBanner.style.display = 'none';
      errorBanner.style.display = 'none';

      try {
        const formData = Object.fromEntries(new FormData(contactForm).entries());
        const response = await fetch('https://formsubmit.co/ajax/rinasarbhukan31@gmail.com', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify(formData)
        });
        const result = await response.json();

        if (!response.ok || (result.success !== true && result.success !== 'true')) {
          throw new Error(result.message || 'FormSubmit did not accept the message.');
        }

        contactForm.reset();
        successBanner.style.display = 'flex';
        setTimeout(() => {
          successBanner.style.display = 'none';
        }, 6000);
      } catch (error) {
        console.error('Contact form submission failed:', error);
        errorBanner.style.display = 'block';
      } finally {
        submitBtn.innerHTML = originalBtnHTML;
        submitBtn.disabled = false;
      }
    });
  }

  // 6. Interactive Mock Chart Animation for Enclave
  const chartBars = document.querySelectorAll('.mock-chart-bar');
  if (chartBars.length > 0) {
    chartBars.forEach(bar => {
      bar.addEventListener('mouseenter', () => {
        bar.style.transform = 'scaleY(1.08)';
        bar.style.transition = 'transform 0.15s ease';
      });
      bar.addEventListener('mouseleave', () => {
        bar.style.transform = 'scaleY(1)';
      });
    });
  }
});
