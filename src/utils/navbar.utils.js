// ===============================================================
//                HELPERS DE RENDERIZADO // NAVBAR
// ===============================================================

/**
 * Genera el HTML de los elementos de navegación.
 * Filtra los items públicos y los ordena según su propiedad order.
 * 
 * @function buildNavItems
 * @param {Array<Object>} NAV_ITEMS - Lista de objetos de navegación.
 * @returns {string} HTML de los enlaces de navegación.
 */
export const buildNavItems = (NAV_ITEMS) => {
  const items = NAV_ITEMS
    .filter(item => item.public)
    .sort((a, b) => a.order - b.order);

  return items.map(item => `
    <a href="${item.route}" class="nav-item" data-id="${item.id}">
      <i class="${item.icon}"></i>
      <span class="nav-label">${item.label}</span>
    </a>
  `).join('');
};



/**
 * Genera el HTML de los elementos de redes sociales.
 * Filtra solo los elementos marcados como públicos.
 * 
 * @function buildSocialItems
 * @param {Array<Object>} SOCIAL_ITEMS - Lista de objetos de redes sociales.
 * @returns {string} HTML de los enlaces de redes sociales.
 */
export const buildSocialItems = (SOCIAL_ITEMS) => {
  const items = SOCIAL_ITEMS.filter(item => item.public);

  return items.map(item => `
    <a href="${item.url}" target="_blank" rel="noopener noreferrer" class="nav-item social-item" data-id="${item.id}">
      <i class="${item.icon}"></i>
      <span class="nav-label">${item.label}</span>
    </a>
  `).join('');
};