# 🚀 Личный сайт-визитка Никиты Волкова

Современный и стильный сайт-визитка для Go-разработчика с адаптивным дизайном и анимациями.

## 🎨 Особенности

- **Современный дизайн**: Темная тема с градиентами и плавными анимациями
- **Полностью адаптивный**: Отлично выглядит на всех устройствах
- **Производительность**: Быстрая загрузка и плавные анимации
- **SEO-оптимизация**: Правильные мета-теги и семантическая разметка
- **Интерактивность**: Анимации при прокрутке, hover-эффекты

## 📦 Структура проекта

```
nvolkov/
├── index.html      # Основной HTML файл
├── style.css       # Стили
├── script.js       # JavaScript для интерактивности
└── README.md       # Этот файл
```

## 🚀 Деплой на GitHub Pages

### Шаг 1: Создайте репозиторий

1. Перейдите на [GitHub](https://github.com)
2. Создайте новый репозиторий с именем `yourusername.github.io` (замените `yourusername` на ваше имя пользователя GitHub)
3. Сделайте репозиторий публичным

### Шаг 2: Загрузите файлы

```bash
# Инициализируйте git репозиторий
git init

# Добавьте все файлы
git add .

# Создайте первый коммит
git commit -m "Initial commit: Personal portfolio website"

# Добавьте удаленный репозиторий
git remote add origin https://github.com/yourusername/yourusername.github.io.git

# Загрузите файлы
git branch -M main
git push -u origin main
```

### Шаг 3: Настройте GitHub Pages

1. Перейдите в Settings вашего репозитория
2. Найдите раздел "Pages" в левом меню
3. В разделе "Source" выберите ветку `main` и папку `/ (root)`
4. Нажмите "Save"

Через несколько минут ваш сайт будет доступен по адресу: `https://yourusername.github.io`

## 🎯 Персонализация

### Обновите контактную информацию

Откройте `index.html` и найдите секцию `<!-- Contact Section -->`. Замените placeholder-ссылки на свои:

```html
<a href="mailto:your.email@example.com" class="contact-card">
    <!-- Замените на свой email -->
</a>
<a href="https://github.com/yourusername" target="_blank" class="contact-card">
    <!-- Замените на свой GitHub -->
</a>
<a href="https://t.me/yourusername" target="_blank" class="contact-card">
    <!-- Замените на свой Telegram -->
</a>
<a href="https://linkedin.com/in/yourusername" target="_blank" class="contact-card">
    <!-- Замените на свой LinkedIn -->
</a>
```

### Добавьте свои проекты (опционально)

Вы можете добавить секцию с проектами между разделами Experience и Hobbies:

```html
<!-- Projects Section -->
<section id="projects" class="projects">
    <div class="container">
        <h2 class="section-title">Проекты</h2>
        <!-- Добавьте свои проекты здесь -->
    </div>
</section>
```

## 🎨 Кастомизация дизайна

### Изменение цветовой схемы

Откройте `style.css` и измените CSS-переменные в начале файла:

```css
:root {
    --primary-color: #6366f1;     /* Основной цвет */
    --secondary-color: #8b5cf6;   /* Вторичный цвет */
    --accent-color: #ec4899;       /* Акцентный цвет */
    /* ... */
}
```

### Изменение шрифтов

Текущий шрифт: Inter. Чтобы изменить:

1. Найдите другой шрифт на [Google Fonts](https://fonts.google.com)
2. Замените ссылку в `<head>` в `index.html`
3. Обновите `font-family` в `style.css`

## 📱 Технологии

- **HTML5**: Семантическая разметка
- **CSS3**: Flexbox, Grid, Animations, Custom Properties
- **JavaScript (Vanilla)**: Интерактивность без зависимостей
- **Google Fonts**: Шрифт Inter

## ✨ Фичи

- ✅ Адаптивная навигация с мобильным меню
- ✅ Плавная прокрутка к секциям
- ✅ Анимации при прокрутке страницы
- ✅ Hover-эффекты на всех интерактивных элементах
- ✅ Parallax эффект для hero-секции
- ✅ Индикатор прокрутки
- ✅ Easter egg (Konami Code) 🎮
- ✅ Console приветствие для разработчиков

## 🐛 Известные проблемы

Нет известных проблем. Если найдете баг, пожалуйста, создайте issue в репозитории.

## 📄 Лицензия

MIT License - используйте как хотите!

## 👤 Автор

**Никита Волков**
- Go Developer в RU-CENTER
- GitHub: [@yourusername](https://github.com/yourusername)

---

Сделано с 💙 и кофе
