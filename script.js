/**
 * Lagos Prime Foods - Interactive Website Script (Vanilla JavaScript)
 *
 * Beginner Tip:
 * All code runs after the HTML page finishes loading ('DOMContentLoaded').
 * You can change the placeholder WhatsApp number in ONE place below.
 */

const SITE_CONFIG = {
  // PLACEHOLDER WHATSAPP NUMBER:
  // Replace '2348000000000' with your real Nigerian WhatsApp number
  // in international format without '+' or spaces (e.g. '2348031234567').
  whatsappNumber: '2348000000000',
  businessName: 'Lagos Prime Foods',
};

document.addEventListener('DOMContentLoaded', () => {
  initFooterYear();
  syncWhatsAppLinks();
  initMobileNav();
  initProductFilters();
  initProductEnquiryButtons();
  initEnquiryForm();
});

/**
 * Builds a properly encoded WhatsApp URL using the configured number.
 * @param {string} messageText
 * @returns {string}
 */
function buildWhatsAppUrl(messageText) {
  const cleanNumber = SITE_CONFIG.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(messageText)}`;
}

/**
 * Keeps all WhatsApp links in sync with SITE_CONFIG.whatsappNumber.
 */
function syncWhatsAppLinks() {
  const productLinks = document.querySelectorAll('.js-product-wa');
  productLinks.forEach((link) => {
    const productName = link.dataset.product || 'wholesale staples';
    const message = `Hello ${SITE_CONFIG.businessName}, I would like to enquire about ${productName}.`;
    link.href = buildWhatsAppUrl(message);
  });

  const generalLinks = document.querySelectorAll('[data-whatsapp-link]');
  generalLinks.forEach((link) => {
    const message = `Hello ${SITE_CONFIG.businessName}, I would like to request a wholesale price list.`;
    link.href = buildWhatsAppUrl(message);
  });
}

/**
 * Updates the copyright year automatically.
 */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Handles responsive mobile menu open/close and keyboard Escape support.
 */
function initMobileNav() {
  const toggleBtn = document.getElementById('nav-toggle');
  const navMenu = document.getElementById('primary-navigation');
  const siteHeader = document.querySelector('.site-header');

  if (!toggleBtn || !navMenu) return;

  function setMenuState(isOpen) {
    navMenu.classList.toggle('is-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    toggleBtn.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation menu' : 'Open navigation menu'
    );
  }

  toggleBtn.addEventListener('click', () => {
    const isCurrentlyOpen = navMenu.classList.contains('is-open');
    setMenuState(!isCurrentlyOpen);
  });

  // Close menu after clicking a link on tablet/mobile
  navMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuState(false));
  });

  // Close menu when clicking outside the header
  document.addEventListener('click', (event) => {
    if (
      navMenu.classList.contains('is-open') &&
      siteHeader &&
      !siteHeader.contains(event.target)
    ) {
      setMenuState(false);
    }
  });

  // Close menu with Escape key for accessibility
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && navMenu.classList.contains('is-open')) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });

  // Reset mobile drawer state when resizing back to desktop (> 1024px)
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1024 && navMenu.classList.contains('is-open')) {
      setMenuState(false);
    }
  });
}

/**
 * Filters product cards when the user clicks category pills.
 */
function initProductFilters() {
  const filterButtons = document.querySelectorAll('.filter-btn');
  const productCards = document.querySelectorAll('.product-card');

  if (!filterButtons.length || !productCards.length) return;

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const selectedCategory = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle('is-active', isActive);
        btn.setAttribute('aria-pressed', String(isActive));
      });

      productCards.forEach((card) => {
        const matches =
          selectedCategory === 'all' || card.dataset.category === selectedCategory;
        card.classList.toggle('is-hidden', !matches);
      });
    });
  });
}

/**
 * Pre-fills the contact form when a user clicks "Enquire Now" on any product card.
 */
function initProductEnquiryButtons() {
  const enquireButtons = document.querySelectorAll('.js-enquire-btn');
  const productSelect = document.getElementById('product-select');
  const contactSection = document.getElementById('contact');
  const nameInput = document.getElementById('full-name');

  if (!enquireButtons.length || !productSelect || !contactSection) return;

  enquireButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const productName = button.dataset.product;
      if (productName) {
        productSelect.value = productName;
        // Clear any previous validation error on the product dropdown
        const productError = document.getElementById('error-product');
        setFieldError(productSelect, productError, '');
      }

      contactSection.scrollIntoView({ behavior: 'smooth' });
      showToast(`Selected "${productName}" in the enquiry form below.`);

      if (nameInput) {
        window.setTimeout(() => {
          nameInput.focus({ preventScroll: true });
        }, 450);
      }
    });
  });
}

/**
 * Displays a brief, accessible toast notification at the bottom-right.
 * @param {string} message
 */
let toastTimerId = null;
function showToast(message) {
  const toastEl = document.getElementById('enquiry-toast');
  if (!toastEl) return;

  toastEl.textContent = message;
  toastEl.hidden = false;

  if (toastTimerId) {
    window.clearTimeout(toastTimerId);
  }

  toastTimerId = window.setTimeout(() => {
    toastEl.hidden = true;
  }, 4000);
}

/**
 * Shows or clears an inline field validation message.
 * @param {HTMLElement} inputEl
 * @param {HTMLElement|null} errorEl
 * @param {string} message
 */
function setFieldError(inputEl, errorEl, message) {
  const hasError = Boolean(message);
  inputEl.classList.toggle('is-invalid', hasError);
  inputEl.setAttribute('aria-invalid', String(hasError));
  if (errorEl) {
    errorEl.textContent = message;
  }
}

/**
 * Validates the wholesale enquiry form locally and displays a clear demo confirmation.
 */
function initEnquiryForm() {
  const form = document.getElementById('enquiry-form');
  const feedbackEl = document.getElementById('form-feedback');

  if (!form || !feedbackEl) return;

  const fields = {
    fullName: {
      input: document.getElementById('full-name'),
      error: document.getElementById('error-full-name'),
      validate: (value) =>
        value.trim().length >= 2 ? '' : 'Please enter your full name (at least 2 characters).',
    },
    phone: {
      input: document.getElementById('phone'),
      error: document.getElementById('error-phone'),
      validate: (value) => {
        const digitsOnly = value.replace(/\D/g, '');
        return digitsOnly.length >= 7
          ? ''
          : 'Please enter a valid phone or WhatsApp number (at least 7 digits).';
      },
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('error-email'),
      validate: (value) => {
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailPattern.test(value.trim())
          ? ''
          : 'Please enter a valid email address (e.g. name@example.com).';
      },
    },
    product: {
      input: document.getElementById('product-select'),
      error: document.getElementById('error-product'),
      validate: (value) =>
        value.trim() !== '' ? '' : 'Please choose a staple product from the list.',
    },
    quantity: {
      input: document.getElementById('quantity'),
      error: document.getElementById('error-quantity'),
      validate: (value) => {
        const num = Number(value);
        return Number.isFinite(num) && num >= 1
          ? ''
          : 'Please enter an estimated quantity of 1 or more.';
      },
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('error-message'),
      validate: (value) =>
        value.trim().length >= 8
          ? ''
          : 'Please enter your Lagos delivery area or notes (at least 8 characters).',
    },
  };

  // Clear individual errors as the user corrects each field
  Object.values(fields).forEach(({ input, error, validate }) => {
    if (!input) return;
    const eventType = input.tagName === 'SELECT' ? 'change' : 'input';
    input.addEventListener(eventType, () => {
      if (input.classList.contains('is-invalid')) {
        setFieldError(input, error, validate(input.value));
      }
    });
  });

  form.addEventListener('submit', (event) => {
    // Stop the browser from reloading the page (no backend server is connected)
    event.preventDefault();

    let firstInvalidInput = null;
    let isFormValid = true;

    Object.values(fields).forEach(({ input, error, validate }) => {
      if (!input) return;
      const errorMessage = validate(input.value);
      setFieldError(input, error, errorMessage);
      if (errorMessage && isFormValid) {
        firstInvalidInput = input;
        isFormValid = false;
      }
    });

    if (!isFormValid) {
      renderFeedback(feedbackEl, {
        type: 'error',
        title: 'Please check the highlighted fields',
        body: 'Some required enquiry details are missing or invalid. Fix the highlighted inputs above and try again.',
      });
      if (firstInvalidInput) {
        firstInvalidInput.focus();
      }
      return;
    }

    // Collect validated form values
    const businessInput = document.getElementById('business-name');
    const summaryData = {
      fullName: fields.fullName.input.value.trim(),
      businessName: businessInput ? businessInput.value.trim() : '',
      phone: fields.phone.input.value.trim(),
      email: fields.email.input.value.trim(),
      product: fields.product.input.value.trim(),
      quantity: fields.quantity.input.value.trim(),
      message: fields.message.input.value.trim(),
    };

    const whatsappSummary = [
      `Hello ${SITE_CONFIG.businessName},`,
      `Name: ${summaryData.fullName}`,
      summaryData.businessName ? `Business: ${summaryData.businessName}` : null,
      `Phone: ${summaryData.phone}`,
      `Email: ${summaryData.email}`,
      `Product: ${summaryData.product}`,
      `Quantity: ${summaryData.quantity}`,
      `Notes: ${summaryData.message}`,
    ]
      .filter(Boolean)
      .join('\n');

    renderFeedback(feedbackEl, {
      type: 'success',
      title: 'Demo Validation Successful (No Server Submission)',
      body: `Thank you, ${summaryData.fullName}. Your enquiry for ${summaryData.quantity}x ${summaryData.product} passed browser validation. Because this is a frontend-only demo site, no data was sent to a server.`,
      whatsappUrl: buildWhatsAppUrl(whatsappSummary),
    });

    form.reset();
  });
}

/**
 * Safely renders the form feedback alert box using DOM nodes (prevents XSS).
 * @param {HTMLElement} container
 * @param {{type: 'success'|'error', title: string, body: string, whatsappUrl?: string}} options
 */
function renderFeedback(container, options) {
  container.className = `form-feedback form-feedback--${options.type}`;
  container.textContent = '';

  const heading = document.createElement('h4');
  heading.textContent = options.title;
  container.appendChild(heading);

  const paragraph = document.createElement('p');
  paragraph.textContent = options.body;
  container.appendChild(paragraph);

  if (options.whatsappUrl) {
    const waLink = document.createElement('a');
    waLink.className = 'btn btn--whatsapp btn--sm';
    waLink.href = options.whatsappUrl;
    waLink.target = '_blank';
    waLink.rel = 'noopener noreferrer';
    waLink.textContent = 'Preview Summary in WhatsApp (Placeholder)';
    container.appendChild(waLink);
  }

  container.hidden = false;
}
