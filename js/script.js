let MenuIcon = document.querySelector('.menu-burger')
let LinksItem = document.querySelectorAll('.header__links-item')
let Header = document.querySelector('.header')
var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1, // по умолчанию — 1 слайд для экранов меньше 601px
    loop: true,
    spaceBetween: 10,
    breakpoints: {
        601: {
            slidesPerView: 2  // от 601px и выше — 2 слайда
        },
        701: {
            slidesPerView: 3  // от 701px и выше — 3 слайда
        }
    },
    navigation: {
        nextEl: ".custom-button-next",
        prevEl: ".custom-button-prev",
    },
});


MenuIcon.addEventListener('click', function(){
    MenuIcon.classList.toggle('active')
    Header.classList.toggle('active')
    LinksItem.forEach(item=>item.classList.toggle('active'))
    
})


