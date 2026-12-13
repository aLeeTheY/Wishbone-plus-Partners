// ! --- BASE IMPORTS
// ! ----------------
// * --- vendors scripts
import AOS from 'aos'
// import { createSnow, showSnow } from 'pure-snow.js'
// * -------------------

// * --- my scripts
/* ... */
// * --------------

// ! --- BASE PAGE UI | STARTS IMMEDIATELY AFTER PAGE LOAD
// ! -----------------------------------------------------
document.addEventListener('DOMContentLoaded', () => {
    // * aos
    AOS.init()

    window.addEventListener('load', () => {
        AOS.refresh()
    })
})
