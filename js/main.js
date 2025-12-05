
//   < !--اسکریپت راه‌اندازی تایپ-- >
document.addEventListener("DOMContentLoaded", function () {

    const el = document.querySelector('.typed');
    if (!el) return;

    // گرفتن متن‌ها از data-typed-items
    const items = el.getAttribute('data-typed-items');
    const strings = items.split(',').map(s => s.trim());

    // مقداردهی کتابخانه Typed.js
    new Typed('.typed', {
        strings: strings,
        typeSpeed: 70,     // سرعت تایپ
        backSpeed: 40,     // سرعت پاک کردن
        backDelay: 1000,   // مکث بین کلمات
        startDelay: 200,   // تأخیر اولیه
        loop: true,        // تکرار بی‌نهایت
        smartBackspace: true,
        showCursor: true, // چون cursor خودمون داریم
    });

});



AOS.init({
    duration: 800,   // مدت زمان انیمیشن
    once: true,      // فقط یک‌بار اجرا شود (مثل Craftivo)
    easing: 'ease-out-cubic'
});






/**
 * Apply .scrolled class to the body as the page is scrolled down
 */
function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
}

document.addEventListener('scroll', toggleScrolled);
window.addEventListener('load', toggleScrolled);

/**
 * Mobile nav toggle
 */
const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
}
if (mobileNavToggleBtn) {
    mobileNavToggleBtn.addEventListener('click', mobileNavToogle);
}

/**
 * Hide mobile nav on same-page/hash links
 */
document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
        if (document.querySelector('.mobile-nav-active')) {
            mobileNavToogle();
        }
    });

});

/**
 * Toggle mobile nav dropdowns
 */
document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function (e) {
        e.preventDefault();
        this.parentNode.classList.toggle('active');
        this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
        e.stopImmediatePropagation();
    });
})



document.addEventListener('DOMContentLoaded', function () {
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navMenu = document.getElementById('navmenu');

    mobileToggle.addEventListener('click', function () {
        navMenu.classList.toggle('active');
    });

    // Dropdown toggle
    const dropdowns = document.querySelectorAll('.dropdown > a');
    dropdowns.forEach(drop => {
        drop.addEventListener('click', function (e) {
            if (window.innerWidth <= 1199) {
                e.preventDefault();
                const parentLi = drop.parentElement;
                parentLi.classList.toggle('dropdown-active');
                const subMenu = drop.nextElementSibling;
                if (subMenu) subMenu.style.display = parentLi.classList.contains('dropdown-active') ? 'block' : 'none';
            }
        });
    });
});