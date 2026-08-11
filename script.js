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

sidebarUl.addEventListener('click', ()=>{
    toggleVisibility(sideNavMenu)
})
function toggleVisibility(element){
    /* event.currentTarget.classList.toggle('disabled');
    element2.classList.toggle('disabled'); */
    element.classList.toggle('sidebar-menu-active')
}
