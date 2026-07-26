// ===============================================================
//                     LAYOUTS DEFINIDOS
// ===============================================================

import { initNavbar, viewNavbar } from "./index.js";



export const layouts = [
    {
        id: 'navbar',
        view: () => viewNavbar(),
        init: () => initNavbar(),
        target: '#app',
        position: 'prepend'
    }
];