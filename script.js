// Koyu/Açık Tema Değiştirici Mantığı
const themeSlider = document.getElementById('themeSlider');
const currentTheme = localStorage.getItem('theme') || 'light';

// Sayfa ilk yüklendiğinde kullanıcının tercih ettiği temayı hatırla
if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    themeSlider.innerHTML = '<i class="fas fa-sun"></i>';
} else {
    document.documentElement.setAttribute('data-theme', 'light');
    themeSlider.innerHTML = '<i class="fas fa-moon"></i>';
}

// Butona tıklandığında temalar arası geçiş yap
themeSlider.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    
    if (theme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
        themeSlider.innerHTML = '<i class="fas fa-moon"></i>';
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
        themeSlider.innerHTML = '<i class="fas fa-sun"></i>';
    }
});