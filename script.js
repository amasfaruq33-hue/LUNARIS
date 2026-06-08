// Pengaturan Loading Otomatis 3 Detik (3000 ms)
window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        const loader = document.getElementById('loading-screen');
        const music = document.getElementById("bgMusic");

        // Tutup loading screen
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.visibility = 'hidden';
            }, 500);
        }

        // Jalankan Musik Otomatis sesudah Loading
        if (music) {
            music.play().catch(error => {
                console.log("Autoplay musik ditahan browser. Musik akan aktif begitu area layar diklik.");
                
                // Solusi cadangan pemicu klik pertama pada dokumen
                document.addEventListener('click', () => {
                    music.play();
                }, { once: true });
            });
        }
    }, 3000); // 3 detik
});

// Sistem Ganti Tab Navigasi Halaman
function switchTab(event, tabId) {
    const tabContents = document.getElementsByClassName("tab-content");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("active");
    }

    const navLinks = document.getElementsByClassName("nav-link");
    for (let i = 0; i < navLinks.length; i++) {
        navLinks[i].classList.remove("active");
    }

    document.getElementById(tabId).classList.add("active");
    event.currentTarget.classList.add("active");
}