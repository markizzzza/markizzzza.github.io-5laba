
document.addEventListener('DOMContentLoaded', function () {

    const slides = document.querySelectorAll('.slide');

    const nextButton =
        document.getElementById('next-slide');

    const prevButton =
        document.getElementById('prev-slide');

    if (
        slides.length === 0 ||
        !nextButton ||
        !prevButton
    ) {
        return;
    }

    let currentSlide = 0;
    function showSlide(index) {

        slides.forEach(function (slide) {
            slide.classList.remove('active');
        });

        currentSlide =
            (index + slides.length) % slides.length;

        slides[currentSlide].classList.add('active');
    }
    nextButton.addEventListener('click', function () {

        showSlide(currentSlide + 1);

    });
    prevButton.addEventListener('click', function () {

        showSlide(currentSlide - 1);

    });

    showSlide(0);

});
