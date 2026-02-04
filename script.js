// Меню на мобильных
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    menuToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        menuToggle.innerHTML = navMenu.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });
    
    // Закрытие меню при клике на ссылку
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
    
    // Плавная прокрутка
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Отправка формы (заглушка)
    const contactForm = document.getElementById('contact-form');
    if(contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Спасибо! Я свяжусь с вами в течение 24 часов.');
            this.reset();
        });
    }
    
    // Инициализация демо текста
    initializeDemoText();
});

// Демо перевода
function toggleLanguageDemo() {
    const demo = document.getElementById('language-demo');
    demo.classList.toggle('active');
}

function changeDemoText(lang) {
    const demoText = document.getElementById('demo-text');
    const translations = {
        ru: 'Этот текст изменится на выбранный язык. Профессиональный перевод увеличивает аудиторию в 3 раза.',
        en: 'This text will change to the selected language. Professional translation triples your audience.',
        zh: '此文本将更改为所选语言。专业翻译可将您的受众群体增加三倍。'
    };
    demoText.textContent = translations[lang] || translations.ru;
}

function initializeDemoText() {
    const demoText = document.getElementById('demo-text');
    const defaultText = 'Этот текст изменится на выбранный язык. Профессиональный перевод увеличивает аудиторию в 3 раза.';
    demoText.textContent = defaultText;
}

// Переключение языков (базовый функционал)
const langButtons = document.querySelectorAll('.lang-btn');
langButtons.forEach(btn => {
    btn.addEventListener('click', function() {
        const lang = this.dataset.lang;
        
        // Обновляем активную кнопку
        langButtons.forEach(b => b.classList.remove('active'));
        this.classList.add('active');
        
        // Здесь будет логика перевода всего сайта
        console.log(`Переключаем на язык: ${lang}`);
        // В будущем здесь загрузка переводов из JSON
    });
});

// Параллакс эффект для фигур
window.addEventListener('scroll', function() {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        const speed = 0.3 + (index * 0.1);
        shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.1}deg)`;
    });
});

// Анимация появления элементов при скролле
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if(entry.isIntersecting) {
            entry.target.classList.add('animated');
        }
    });
}, observerOptions);

// Наблюдаем за всеми карточками и секциями
document.querySelectorAll('.service-card, .about-card, .price-card').forEach(card => {
    observer.observe(card);
});
