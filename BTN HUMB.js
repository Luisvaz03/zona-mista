document.addEventListener('DOMContentLoaded', () => {

    // 1. ELEMENTOS DO MENU HAMBÚRGUER
    const btnHamburguer = document.getElementById('btn-hamburguer');
    const sideMenu = document.getElementById('side-menu');
    const overlay = document.getElementById('overlay');
    const btnClose = document.getElementById('btn-close');

    // Abrir o Menu Lateral
    if (btnHamburguer && sideMenu && overlay) {
        btnHamburguer.addEventListener('click', (e) => {
            e.stopPropagation();
            sideMenu.classList.add('active');
            overlay.classList.add('active');
        });
    }

    // Fechar o Menu Lateral (Clique no X ou na sombra overlay)
    function closeSideMenu() {
        if (sideMenu) sideMenu.classList.remove('active');
        if (overlay) overlay.classList.remove('active');
    }

    if (btnClose) btnClose.addEventListener('click', closeSideMenu);
    if (overlay) overlay.addEventListener('click', closeSideMenu);

    // Abrir / Fechar Submenus internos
    const toggles = document.querySelectorAll('.submenu-toggle');
    toggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const submenu = toggle.nextElementSibling;
            if (submenu) {
                submenu.classList.toggle('open');
            }
        });
    });

    // 2. CONTROLO DO MENU DE PERFIL
    const btnPerfil = document.getElementById('btn-perfil');
    const dropdownPerfil = document.getElementById('dropdown-perfil');

    if (btnPerfil && dropdownPerfil) {
        btnPerfil.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownPerfil.classList.toggle('active');
        });
    }

    // Fechar dropdown do perfil ao clicar fora
    document.addEventListener('click', (e) => {
        if (dropdownPerfil && !dropdownPerfil.contains(e.target) && btnPerfil && !btnPerfil.contains(e.target)) {
            dropdownPerfil.classList.remove('active');
        }
    });

});

// 3. SISTEMA DE VOTAÇÃO (ARGENTINA X CABO VERDE)
const resultadosVotacao = {
    argentina: 65,
    empate: 10,
    caboverde: 25
};

