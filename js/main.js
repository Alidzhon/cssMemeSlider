 // Находим элементы на странице
    const wrapper = document.querySelector('.slider__top-wrapper');
    const texts = document.querySelectorAll('.slider-text');
    const dots = document.querySelectorAll('.slider__btm-dot');

    // Функция переключения слайда по индексу (0, 1, 2, 3)
    function showSlide(index) {
        // Сдвигаем ленту с картинками. Каждая картинка занимает 100% ширины.
        wrapper.style.transform = `translateX(-${index * 100}%)`;

        // Переключаем класс active для текста
        texts.forEach((text, i) => {
            if (i === index) {
                text.style.display = 'block'; // Показываем текущий текст
            } else {
                text.style.display = 'none';  // Скрываем остальные
            }
        });

        // Переключаем ваш класс .slider__btm-dot-active для точек
        dots.forEach((dot, i) => {
            dot.classList.toggle('slider__btm-dot-active', i === index);
        });
    }

    // Навешиваем клик на каждую точку
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            showSlide(index);
        });
    });

    // Делаем первый слайд активным при старте
    showSlide(0);