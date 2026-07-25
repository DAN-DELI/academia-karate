// ===============================================================
//                          NAVBAR VIEW
// ===============================================================
// Renderiza el HTML completo del layout de navegacion.
// Incluye sidebar vertical (desktop) y top bar (mobile).
// ---------------------------------------------------------------

// ---------------------------------------------------------------
// IMPORTACIONES
// ---------------------------------------------------------------
import { buildNavItems, buildSocialItems } from '../../../utils/index.js';


// --------------------------------------------------------------- 
// DATA DE NAVEGACION
// --------------------------------------------------------------- 
const NAV_ITEMS = [
  {
    id: 'home',
    label: 'Home',
    icon: 'fa-solid fa-house',
    route: '#/home',
    public: true,
    order: 1
  },
  {
    id: 'tienda',
    label: 'Tienda',
    icon: 'fa-solid fa-shop',
    route: '#/tienda',
    public: true,
    order: 2
  }
];

// --------------------------------------------------------------- 
// DATA DE REDES SOCIALES
// --------------------------------------------------------------- 
const SOCIAL_ITEMS = [
  {
    id: 'instagram',
    label: 'Instagram',
    icon: 'fa-brands fa-instagram',
    url: 'https://instagram.com',
    public: true
  },
  {
    id: 'facebook',
    label: 'Facebook',
    icon: 'fa-brands fa-facebook',
    url: 'https://facebook.com',
    public: true
  }
];


// #region | VIEW

/**
 * Genera el HTML completo para el layout de navegación de la aplicación.
 * Construye la estructura del sidebar (desktop) y la top bar (mobile),
 * inyectando dinámicamente los elementos de navegación y redes sociales
 * a partir de las configuraciones definidas.
 * 
 * @function viewNavbar
 * @returns {string} El marcado HTML necesario para renderizar el navbar, 
 * el backdrop de fondo y el encabezado móvil.
 */
export const viewNavbar = () => {
  const navItemsHtml = buildNavItems(NAV_ITEMS);
  const socialItemsHtml = buildSocialItems(SOCIAL_ITEMS);

  return `
    <aside id="navbar" class="navbar">
      <div class="navbar-header">
        <span class="navbar-brand">𝗤𝘂𝗲𝘁𝘇𝗮𝗹 𝗞𝗮𝗶</span>
        
        <button class="navbar-toggle" aria-label="Alternar navegacion">
          <i class="fa-solid fa-list-ul"></i>
        </button>

        <button class="navbar-close" aria-label="Cerrar menu">
          <i class="fa-solid fa-xmark"></i>
        </button>
      </div>

      <nav class="navbar-nav">
        ${navItemsHtml}
      </nav>

      <div class="navbar-footer">
        ${socialItemsHtml}
      </div>
    </aside>

    <div class="navbar-backdrop"></div>

    <header class="navbar-mobile-header">
      <button class="navbar-mobile-toggle" aria-label="Abrir menu">
        <i class="fa-solid fa-list-ul"></i>
      </button>
      <span class="navbar-mobile-brand">𝗤𝘂𝗲𝘁𝘇𝗮𝗹 𝗞𝗮𝗶</span>
    </header>
  `;
};
