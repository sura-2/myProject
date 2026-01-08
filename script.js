function filterGallery(category, btn) {
    // Butonların rengini güncelle
    let buttons = document.querySelectorAll('#gallery-filters button');
    buttons.forEach(b => {
        b.classList.remove('active', 'btn-dark');
        b.classList.add('btn-outline-dark');
    });
    // Tıklanan butonu aktif yap
    btn.classList.remove('btn-outline-dark');
    btn.classList.add('active', 'btn-dark');

    // Resimleri filtrele
    let items = document.querySelectorAll('.gallery-item-box');
    items.forEach(item => {
        if (category === 'all' || item.getAttribute('data-category') === category) {
            item.style.display = 'block';
            // Animasyon (Fade-in)
            item.style.opacity = '0';
            setTimeout(() => item.style.opacity = '1', 100);
        } else {
            item.style.display = 'none';
        }
    });
}