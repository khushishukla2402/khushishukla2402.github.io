// Select Element From DOM
const hamburger = document.querySelector('.hamburger')
const mobileMenuContainer = document.querySelector('.mobile-menu-container')
const closeBg = document.querySelector('.close-bg')
const mobileMenuItem = document.querySelectorAll('.mobile-menu-item')

// Open Menu Function
function openMenu() {
    mobileMenuContainer.classList.add('active-menu')
}

// Add Click Event to Hamburger Icon
hamburger.addEventListener('click', openMenu)

// Close Menu Function
function closeMenu() {
    mobileMenuContainer.classList.remove('active-menu')
}

// Add Click to Close Bg
closeBg.addEventListener('click', closeMenu)

// Add Click Event to All Mobile Menu Item
mobileMenuItem.forEach((item)=> {
    item.addEventListener('click', closeMenu)
})