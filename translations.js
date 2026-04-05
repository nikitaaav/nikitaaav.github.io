// Translations
const translations = {
    ru: {
        nav: {
            home: "Главная",
            about: "О себе",
            skills: "Навыки",
            experience: "Опыт",
            contact: "Контакты"
        },
        hero: {
            greeting: "Привет, я",
            name: "Никита Волков",
            description: "Разрабатываю высоконагруженные распределённые системы в RU-CENTER. Строю фундамент для роста до Senior и выше через изучение system design и distributed systems.",
            contact: "Связаться со мной",
            experience: "Мой опыт",
            status: "Открыт к предложениям"
        },
        about: {
            title: "О себе",
            education: {
                title: "Образование",
                description: "Студент 3-го курса Финансового университета при Правительстве РФ",
                detail: "Программная инженерия • С 2023 года"
            },
            experience: {
                title: "Опыт",
                description: "В коммерческой разработке с 2023 года",
                detail: "Go Developer в RU-CENTER • 2025-2026"
            },
            focus: {
                title: "Фокус",
                description: "System Design и Distributed Systems",
                detail: "Путь к Senior уровню и выше"
            },
            stats: {
                age: "Лет",
                experience: "Года опыта",
                english: "Английский"
            }
        },
        skills: {
            title: "Технические навыки"
        },
        interests: {
            title: "Сферы интересов",
            subtitle: "Области, которые меня вдохновляют и мотивируют развиваться",
            highload: {
                title: "Highload Systems",
                description: "Проектирование и разработка высоконагруженных систем, способных обрабатывать миллионы запросов. Оптимизация производительности, масштабирование и работа с большими объемами данных."
            },
            fintech: {
                description: "Финансовые технологии и инновации в банковской сфере. Разработка надежных платежных систем, работа с транзакциями и обеспечение безопасности финансовых операций."
            },
            investments: {
                title: "Инвестиции",
                description: "Изучение финансовых рынков, стратегий инвестирования и анализа активов. Интерес к алгоритмической торговле и применению ML для финансовых прогнозов."
            }
        },
        experience: {
            title: "Опыт работы",
            job1: {
                description: "Разработка высоконагруженных backend-сервисов на Go. Работа с микросервисной архитектурой, Kafka, PostgreSQL, Redis. Настройка мониторинга и observability с Prometheus и Grafana. Деплой и оркестрация приложений в Kubernetes."
            },
            job2: {
                title: "Коммерческая разработка",
                description: "Начало карьеры в коммерческой разработке. Изучение backend-разработки, работа с базами данных, освоение DevOps практик и инструментов."
            }
        },
        hobbies: {
            title: "Увлечения",
            skiing: "Горные лыжи",
            volleyball: "Волейбол",
            cycling: "Велосипед"
        },
        contact: {
            title: "Свяжитесь со мной",
            description: "Открыт к интересным предложениям и новым проектам. Буду рад обсудить возможности сотрудничества!"
        },
        footer: {
            rights: "Все права защищены.",
            made: "Сделано с 💙 и кофе"
        }
    },
    en: {
        nav: {
            home: "Home",
            about: "About",
            skills: "Skills",
            experience: "Experience",
            contact: "Contact"
        },
        hero: {
            greeting: "Hi, I'm",
            name: "Nikita Volkov",
            description: "Developing high-load distributed systems at RU-CENTER. Building a foundation for growth to Senior and beyond through studying system design and distributed systems.",
            contact: "Contact Me",
            experience: "My Experience",
            status: "Open to Opportunities"
        },
        about: {
            title: "About Me",
            education: {
                title: "Education",
                description: "3rd year student at Financial University under the Government of the Russian Federation",
                detail: "Software Engineering • Since 2023"
            },
            experience: {
                title: "Experience",
                description: "In commercial development since 2023",
                detail: "Go Developer at RU-CENTER • 2025-2026"
            },
            focus: {
                title: "Focus",
                description: "System Design and Distributed Systems",
                detail: "Path to Senior level and beyond"
            },
            stats: {
                age: "Years Old",
                experience: "Years of Experience",
                english: "English"
            }
        },
        skills: {
            title: "Technical Skills"
        },
        interests: {
            title: "Areas of Interest",
            subtitle: "Fields that inspire and motivate me to grow",
            highload: {
                title: "Highload Systems",
                description: "Designing and developing high-load systems capable of handling millions of requests. Performance optimization, scaling, and working with large data volumes."
            },
            fintech: {
                description: "Financial technologies and innovations in banking. Development of reliable payment systems, transaction processing, and ensuring security of financial operations."
            },
            investments: {
                title: "Investments",
                description: "Studying financial markets, investment strategies, and asset analysis. Interest in algorithmic trading and applying ML for financial forecasting."
            }
        },
        experience: {
            title: "Work Experience",
            job1: {
                description: "Development of high-load backend services in Go. Working with microservice architecture, Kafka, PostgreSQL, Redis. Setting up monitoring and observability with Prometheus and Grafana. Deploying and orchestrating applications in Kubernetes."
            },
            job2: {
                title: "Commercial Development",
                description: "Beginning of career in commercial development. Learning backend development, working with databases, mastering DevOps practices and tools."
            }
        },
        hobbies: {
            title: "Hobbies",
            skiing: "Skiing",
            volleyball: "Volleyball",
            cycling: "Cycling"
        },
        contact: {
            title: "Get in Touch",
            description: "Open to interesting offers and new projects. I'll be glad to discuss collaboration opportunities!"
        },
        footer: {
            rights: "All rights reserved.",
            made: "Made with 💙 and coffee"
        }
    }
};

// Language switcher functionality
let currentLang = localStorage.getItem('language') || 'ru';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('language', lang);
    document.documentElement.lang = lang;
    
    // Add transition class
    document.body.classList.add('lang-switching');
    
    // Small delay for smooth transition
    setTimeout(() => {
        // Update all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const keys = element.getAttribute('data-i18n').split('.');
            let translation = translations[lang];
            
            keys.forEach(key => {
                translation = translation[key];
            });
            
            if (translation) {
                element.textContent = translation;
            }
        });
        
        // Remove transition class
        setTimeout(() => {
            document.body.classList.remove('lang-switching');
        }, 200);
    }, 100);
    
    // Update active button
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });
}

// Initialize language on page load
document.addEventListener('DOMContentLoaded', () => {
    setLanguage(currentLang);
    
    // Add click listeners to language buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const lang = btn.getAttribute('data-lang');
            setLanguage(lang);
        });
    });
});
