const navToggle = document.getElementById('nav-toggle');
const navLinks = document.querySelector('.nav-links');

if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
        const isOpen = navLinks.classList.toggle('is-open');
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });
}

const callbackButton = document.getElementById('request-callback-btn');
if (callbackButton) {
    callbackButton.addEventListener('click', () => {
        window.location.href = 'tel:+18005551234';
    });
}

const directEmailButton = document.getElementById('email-direct-btn');
if (directEmailButton) {
    directEmailButton.addEventListener('click', () => {
        window.location.href = 'mailto:contact@eliterecoverysolutions.com?subject=Service Inquiry';
    });
}

const scrollButtons = document.querySelectorAll('[data-scroll-to]');
scrollButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const targetId = button.getAttribute('data-scroll-to');
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

const serviceButtons = document.querySelectorAll('.service-btn');
const contactMessageField = document.querySelector('textarea[name="message"]');
const contactSection = document.getElementById('contact');
serviceButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const serviceName = button.dataset.service || 'Your service';
        if (contactMessageField) {
            contactMessageField.value = `Hi team, I would like a quote for ${serviceName}.`;
        }
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

const certButtons = document.querySelectorAll('.cert-btn');
const certStatus = document.getElementById('cert-status');
certButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const certId = button.dataset.certId || 'UNKNOWN-CERT';
        if (certStatus) {
            certStatus.textContent = `Certification ${certId} verified successfully (demo mode).`;
        }
    });
});

const faqButtons = document.querySelectorAll('.faq-btn');
faqButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const faqItem = button.closest('.faq-item');
        if (!faqItem) {
            return;
        }
        const isOpen = faqItem.classList.toggle('open');
        button.setAttribute('aria-expanded', String(isOpen));
    });
});

const contactForm = document.getElementById('contact-form');
const formStatus = document.getElementById('form-status');
if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(contactForm);
        const name = String(formData.get('name') || '').trim();
        const email = String(formData.get('email') || '').trim();
        const message = String(formData.get('message') || '').trim();

        if (name.length < 2 || message.length < 8) {
            formStatus.textContent = 'Please provide a valid name and more detail in your message.';
            return;
        }

        const submissions = JSON.parse(localStorage.getItem('ersContactSubmissions') || '[]');
        submissions.push({
            name,
            email,
            message,
            submittedAt: new Date().toISOString()
        });
        localStorage.setItem('ersContactSubmissions', JSON.stringify(submissions));

        formStatus.textContent = 'Thanks. Your request was submitted successfully.';
        contactForm.reset();
    });
}

const applyButtons = document.querySelectorAll('.apply-btn');
applyButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const selectedRole = encodeURIComponent(button.dataset.role || 'Open Position');
        const subject = `Application for ${selectedRole}`;
        const body = encodeURIComponent('Hi Elite Recovery Solutions, I am interested in this role. Please find my resume attached.');
        window.location.href = `mailto:careers@eliterecoverysolutions.com?subject=${subject}&body=${body}`;
    });
});

const jobSearch = document.getElementById('job-search');
const filterButtons = document.querySelectorAll('.filter-btn');
const jobCards = document.querySelectorAll('.job-card');
const jobEmptyState = document.getElementById('job-empty-state');
let activeFilter = 'all';

const applyJobFilter = () => {
    const searchValue = (jobSearch ? jobSearch.value : '').trim().toLowerCase();
    let visibleCount = 0;

    jobCards.forEach((card) => {
        const title = (card.getAttribute('data-title') || '').toLowerCase();
        const type = (card.getAttribute('data-type') || '').toLowerCase();
        const matchesType = activeFilter === 'all' || type === activeFilter;
        const matchesSearch = !searchValue || title.includes(searchValue);
        const isVisible = matchesType && matchesSearch;

        card.style.display = isVisible ? '' : 'none';
        if (isVisible) {
            visibleCount += 1;
        }
    });

    if (jobEmptyState) {
        jobEmptyState.hidden = visibleCount !== 0;
    }
};

if (jobSearch) {
    jobSearch.addEventListener('input', applyJobFilter);
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        filterButtons.forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        activeFilter = button.getAttribute('data-filter') || 'all';
        applyJobFilter();
    });
});

applyJobFilter();
