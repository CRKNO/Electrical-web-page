const menuBtn = document.getElementById("menuBtn");
const closeMenuBtn = document.getElementById('closeMenuBtn');
const sideNavMenu = document.getElementById("sideNavMenu");
const sidebarUl = document.getElementById( 'sidebarUl');



/* menuBtn.addEventListener('click', (e)=> {
    e.currentTarget.classList.toggle('disabled');
    closeMenuBtn.classList.toggle('disabled');
}) */
menuBtn.addEventListener('click', () => {toggleVisibility(sideNavMenu)})
closeMenuBtn.addEventListener('click', () => {toggleVisibility(sideNavMenu)})

sidebarUl.addEventListener('click', (e)=>{

    if(sidebarUl != e.target){
        toggleVisibility(sideNavMenu);
    }
})

document.addEventListener('click', (e)=>{

    const isSideNavMenuOpen = sideNavMenu.classList.contains('sidebar-menu-active');
    const clickedOutside = !sideNavMenu.contains(e.target) && !menuBtn.contains(e.target);
    
    if(isSideNavMenuOpen && clickedOutside){
        toggleVisibility(sideNavMenu);
    }
})
function toggleVisibility(element){
    /* event.currentTarget.classList.toggle('disabled');
    element2.classList.toggle('disabled'); */
    element.classList.toggle('sidebar-menu-active')
}



document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault(); // Evita el comportamiento por defecto

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });

            // Actualiza la URL sin crear un nuevo registro en el historial
            history.replaceState(null, null, targetId);
        }
    });
});