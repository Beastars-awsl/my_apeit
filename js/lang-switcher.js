const langBtn = document.getElementById('langSwitcherBtn');
const langDropdown = document.getElementById('langDropdown');
const langLabel = langBtn.querySelector('.lang-label');

function updateLabel() {
    langLabel.textContent = window.i18n.lang === 'zh' ? 'ZH' : 'EN';
}

function updateActive() {
    for (const opt of langDropdown.querySelectorAll('.lang-option')) {
        opt.classList.toggle('active', opt.dataset.lang === window.i18n.lang);
    }
}

function open() {
    langDropdown.classList.add('show');
    langBtn.parentElement.classList.add('open');
    langBtn.setAttribute('aria-expanded', 'true');
}

function close() {
    langDropdown.classList.remove('show');
    langBtn.parentElement.classList.remove('open');
    langBtn.setAttribute('aria-expanded', 'false');
}

langBtn.addEventListener('click', () => {
    if (langDropdown.classList.contains('show')) {
        close();
    } else {
        open();
    }
});

langDropdown.addEventListener('click', (e) => {
    const opt = e.target.closest('.lang-option');
    if (!opt) return;
    const lang = opt.dataset.lang;
    window.i18n.setLang(lang);
    close();
});

document.addEventListener('click', (e) => {
    if (!langBtn.parentElement.contains(e.target)) {
        close();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        close();
    }
});

document.addEventListener('languagechange', () => {
    updateLabel();
    updateActive();
});

updateLabel();
updateActive();
