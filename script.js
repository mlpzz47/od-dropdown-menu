const dropdownBtn = document.querySelector('.btn');
const dropdownMenu = document.querySelector('.dropdown-menu');

function toggleDropdownMenu (menu, btn) {
    if (!btn.classList.contains('active')) {
        btn.classList.add('active');
        menu.classList.remove('hidden');
    } else {
        btn.classList.remove('active');
        menu.classList.add('hidden');
    }
}

dropdownBtn.addEventListener('click', ()=>{toggleDropdownMenu(dropdownMenu, dropdownBtn)})