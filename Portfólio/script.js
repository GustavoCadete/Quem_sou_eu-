document.querySelectorAll('.carrossel-container').forEach(container => {
    const track = container.querySelector('.carrossel-track');
    const prevBtn = container.querySelector('.prev');
    const nextBtn = container.querySelector('.next');

    nextBtn.addEventListener('click', () => {
        track.scrollBy({ left: track.clientWidth, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
        track.scrollBy({ left: -track.clientWidth, behavior: 'smooth' });
    });
});
