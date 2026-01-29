
//header//

const menu = document.querySelector('.menu')
const closeIcon = document.querySelector('.close')
const list = document.querySelector('.list')

menu.addEventListener('click', showList)

function showList() {
    menu.classList.add('hidden')
    closeIcon.classList.remove('hidden')
    list.style.height = '245px'
}


closeIcon.addEventListener('click', hideList)

function hideList() {
    menu.classList.remove('hidden')
    closeIcon.classList.add('hidden')
    list.style.height = '0'
}


      var swiper = new Swiper(".mySwiper", {
      spaceBetween: 10,
      slidesPerView: 4,
      freeMode: true,
      watchSlidesProgress: true,
    });
    var swiper2 = new Swiper(".mySwiper2", {
      spaceBetween: 10,
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      thumbs: {
        swiper: swiper,
      },
    });