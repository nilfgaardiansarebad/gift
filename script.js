// Данные для сайта
const siteData = {
    poems: [
        "Любовь — это когда два сердца начинают биться в одном ритме, а души танцуют вечный танец...",
        "В ноябрьском тумане судьба протянула им руки, И в смехе, и в шёпоте родились отныне звуки...",
        "Под московским закатом, в сиянии огней, Родилась навеки история двух сердец, двух людей.",
        "Как розы нежные в утренней росе, Так расцветает любовь в ноябрьской красе...",
        "В горах Сочи высоких, где небо близко так, Они нашли друг в друге самый верный знак.",
        "Любовь — это не вздохи на скамейке и не прогулки при луне. Всё будет: слякоть и снег. Главное — чтоб вместе."
    ]
};

// Функция для получения случайного элемента из массива
function getRandomItem(array) {
    return array[Math.floor(Math.random() * array.length)];
}

// Функция для инициализации динамического контента
function initializeDynamicContent() {
    // Случайная цитата при загрузке
    const poemElement = document.getElementById('dynamicPoem');
    if (poemElement) {
        poemElement.textContent = getRandomItem(siteData.poems);
    }
}

// Настройка плавной навигации
function setupNavigation() {
    const navLinks = document.querySelectorAll('#mainNav a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Настройка кнопки подарка
function setupGiftButton() {
    const giftButton = document.getElementById('giftButton');
    
    if (giftButton) {
        giftButton.addEventListener('click', function() {
            // ЗАМЕНИТЕ НА ВАШ REAL Telegram username
            const telegramUsername = 'nilfgaardian_flamengo';
            const message = "Хочу получить подарок! 🎁💕 и вот мой номер карты : ";
            
            // Создаем ссылку для Telegram
            const telegramUrl = `https://t.me/${telegramUsername}?text=${encodeURIComponent(message)}`;
            
            // Открываем Telegram
            window.open(telegramUrl, '_blank');
            
            // Показываем сообщение
            alert("Сейчас откроется Telegram! Просто отправьте готовое сообщение и подвердите что вы настоящие евреи, и я сразу получу уведомление о этом, Шалом! 💌");
        });
    }
}

// Настройка анимаций при скролле
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Наблюдаем за элементами для анимации
    const animatedElements = document.querySelectorAll('.timeline-content, .moment-card, .gallery-item, .wish-card');
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Инициализация при загрузке страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('Сайт начал загружаться...');
    
    // Инициализируем динамический контент
    initializeDynamicContent();
    
    // Убираем прелоадер
    setTimeout(() => {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                console.log('Прелоадер скрыт');
            }, 500);
        }
    }, 1500);

    // Настройка навигации
    setupNavigation();
    
    // Настройка кнопки подарка
    setupGiftButton();
    
    // Добавляем анимации при скролле
    setupScrollAnimations();
    
    console.log('Все функции инициализированы успешно!');
});

// Добавляем обработчик ошибок для изображений
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('error', function() {
            console.log('Ошибка загрузки изображения:', this.src);
        });
    });
});