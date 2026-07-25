// ===============================================================
//                      NAVBAR CONTROLLER
// ===============================================================

// --------------------------------------------------------------- 
// IMPORTACIONES
// --------------------------------------------------------------- 
import { isMobile } from "../../../utils";

// --------------------------------------------------------------- 
// SELECTORES
// --------------------------------------------------------------- 
const getElements = () => ({
    navbar: document.getElementById('navbar'),
    toggleDesktop: document.querySelector('.navbar-toggle'),
    toggleMobile: document.querySelector('.navbar-mobile-toggle'),
    closeBtn: document.querySelector('.navbar-close'),
    backdrop: document.querySelector('.navbar-backdrop'),
    navLinks: document.querySelectorAll('.nav-item'),
    navIconList: document.querySelector('.nav-list-icon'),
    navLabel: document.querySelector('.nav-label')
});

// #region | FUNCIONES

/**
 * Alterna el estado de expansión de la barra de navegación en modo escritorio.
 * Cambia la clase 'expanded' en el navbar y actualiza dinámicamente el icono 
 * de control entre flechas hacia la izquierda y hacia la derecha.
 * 
 * @function toggleDesktopNav
 */
const toggleDesktopNav = () => {
    const { navbar, toggleDesktop } = getElements();
    if (!navbar || !toggleDesktop) return;

    navbar.classList.toggle('expanded');

    const isExpanded = navbar.classList.contains('expanded');
    const icon = toggleDesktop.querySelector('i');

    if (icon) {
        icon.className = isExpanded ? 'fa-solid fa-angles-left' : 'fa-solid fa-angles-right';
    }
};

/**
 * Abre el menú de navegación en dispositivos móviles.
 * Aplica clases visuales al navbar y backdrop, y bloquea el scroll 
 * del documento principal para enfocar la interacción en el drawer.
 * 
 * @function openMobileNav
 */
const openMobileNav = () => {
    const { navbar, backdrop, navLabel } = getElements();
    if (!navbar || !backdrop || !navLabel) return;

    navbar.classList.add('open');
    backdrop.classList.add('active');
    document.body.style.overflow = 'hidden';
};

/**
 * Cierra el menú de navegación en dispositivos móviles.
 * Remueve las clases activas del navbar y backdrop, y restaura 
 * el scroll del documento principal.
 * 
 * @function closeMobileNav
 */
const closeMobileNav = () => {
    const { navbar, backdrop } = getElements();
    if (!navbar || !backdrop) return;

    navbar.classList.remove('open');
    backdrop.classList.remove('active');
    document.body.style.overflow = '';
};


//  #region | CONTROLLER
/**
 * Inicializa todos los eventos de interacción de la barra de navegación.
 * Configura los listeners para el toggle de escritorio, apertura/cierre 
 * del drawer móvil, interacción con el backdrop y cierre automático 
 * al navegar mediante los enlaces del menú.
 * 
 * @function initNavbar
 * @returns {void}
 */
export const initNavbar = () => {
    const { navIconList, toggleDesktop, toggleMobile, closeBtn, backdrop, navLinks } = getElements();

    // Desktop => Ocultar/Expandir navbar
    if (toggleDesktop) {
        toggleDesktop.addEventListener('click', () => {
            toggleDesktopNav();
        }
        );
    }

    // Toggle mobile (abrir)
    if (toggleMobile) {
        toggleMobile.addEventListener('click', openMobileNav);
    }

    // Cerrar mobile (boton X dentro del drawer)
    if (closeBtn) {
        closeBtn.addEventListener('click', closeMobileNav);
    }

    // Cerrar mobile (backdrop)
    if (backdrop) {
        backdrop.addEventListener('click', closeMobileNav);
    }



    // Cerrar mobile al hacer click en un link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (isMobile()) {
                closeMobileNav();
            }
        });
    });

    // EVENTO: Abrir y cerrar navegancion
    if (navIconList) {
        navIconList.addEventListener("click", () => {
            toggleDesktopNav();
        });
    }
};

