// ========================================================
//                        ROUTER
// ========================================================

// --------------------------------------------------------------- 
// IMPORTACIONES
// --------------------------------------------------------------- 
import { layouts } from "../layout/index.js";
import { routes } from "./routes.js";


// --------------------------------------------------------------- 
// FUNCIONES
// --------------------------------------------------------------- 

/**
 * Extrae los parámetros dinámicos de una ruta según un patrón.
 * 
 * @function extractRouteParams
 * @param {string} routePath - Patrón de la ruta (ej: "/user/:id").
 * @param {string} path - Ruta actual (ej: "/user/123").
 * @returns {Object|null} Objeto con parámetros o null si no coincide.
 */
const extractRouteParams = (routePath, path) => {
    const routeSegments = routePath.split('/');
    const pathSegments = path.split('/');
    const params = {};

    if (routeSegments.length !== pathSegments.length) {
        return null;
    }

    for (let i = 0; i < routeSegments.length; i++) {
        const routeSegment = routeSegments[i];
        const pathSegment = pathSegments[i];

        if (routeSegment.startsWith(':')) {
            params[routeSegment.substring(1)] = pathSegment;
        } else if (routeSegment !== pathSegment) {
            return null;
        }
    }
    return params;
};


/**
 * Busca la configuración de la ruta que coincide con el hash actual.
 * 
 * @function findRoute
 * @param {string} path - Hash actual de la URL.
 * @returns {Object} Objeto con la ruta encontrada y sus parámetros.
 */
const findRoute = (path) => {
    for (const route of routes) {
        const params = extractRouteParams(route.path, path);
        if (params != null) {
            return { route, params };
        }
    }
    return { route: null, params: {} };
};


/**
 * Renderiza la vista de la ruta actual y los layouts necesarios.
 * 
 * @async
 * @function render
 * @returns {Promise<void>}
 */
const render = async () => {
    const path = window.location.hash || "#/home";
    const { route, params } = findRoute(path);

    const app = document.querySelector("#app");
    const mainContent = document.querySelector('#main-content');
    const navbarSection = document.querySelector('#navbar-section');
    const navbar = document.querySelector('#navbar');

    if (!navbar) {
        const layout = layouts.find(l => l.id == 'navbar')

        // Renderizado de vista (Soporta asincronia)
        const navbarView = layout.view();
        navbarSection.innerHTML = navbarView instanceof Promise ? await navbarView : navbarView;

        // Inicializacion del controlador
        if (layout.init) layout.init();
    };

    // 404 - Ruta no definida
    if (!route) {
        mainContent.innerHTML = `
        <h2>404 - No se encontro la ruta<h2>`;
        return;
    }

    // ---------------------------------------------------
    //  PINTAR INFORMACION
    // ---------------------------------------------------

    // Renderizado de vista (Soporta asincronia)
    const viewResult = route.view();
    mainContent.innerHTML = viewResult instanceof Promise ? await viewResult : viewResult;

    // Inicializacion del controlador
    if (route.init) route.init(params);
};



/**
 * Inicia el sistema de enrutamiento.
 * 
 * @function initRouter
 */
export const initRouter = () => {
    render();
};