const menuBtn = document.getElementById("menuBtn");
const closeMenuBtn = document.getElementById('closeMenuBtn');
const sideNavMenu = document.getElementById("sideNavMenu");


/* menuBtn.addEventListener('click', (e)=> {
    e.currentTarget.classList.toggle('disabled');
    closeMenuBtn.classList.toggle('disabled');
}) */
menuBtn.addEventListener('click', (e) => {toggleVisibility(e, closeMenuBtn, sideNavMenu)})
closeMenuBtn.addEventListener('click', (e) => {toggleVisibility(e, menuBtn, sideNavMenu)})

function toggleVisibility(event, element2, element3){
    /* event.currentTarget.classList.toggle('disabled');
    element2.classList.toggle('disabled'); */
    element3.classList.toggle('sidebar-menu-active')
}
