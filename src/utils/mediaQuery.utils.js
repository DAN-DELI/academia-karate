// =============================================================== 
//                          MEDIA QUERY
// =============================================================== 

/**
 * Verifica si el dispositivo actual se considera móvil según el ancho de pantalla.
 *
 * @function isMobile
 * @returns {boolean} Retorna true si el ancho de la ventana es 768px o menor, false en caso contrario.
 */
export const isMobile = () => window.matchMedia('(max-width: 768px)').matches;