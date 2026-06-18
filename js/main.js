$(document).ready(function () {

  // Autosize
  autosize($('textarea'));

  // Open nav for mobile
  $('.navbar-toggle').on('click', function() {
    $(this).toggleClass('active');
    $('.nav').slideToggle(200, function() {});
  });

  // Open form Feedback two
  $('.open-form-two').on('click', function(e) {
    e.preventDefault();
    $('.form--feedback--two').fadeToggle();
  });

  // Modal feedback
  $('.open-modal-feedback').on('click', function(e) {
    e.preventDefault();
    $('.modal--feedback').fadeIn();
    $('body').addClass('no-scroll');
  });

  // Modal thanks
  $('.open-modal-thanks').on('click', function(e) {
    e.preventDefault();
    $('.modal--thanks').fadeIn();
    $('body').addClass('no-scroll');
  });

  // Modal work
  $('.open-modal-work').on('click', function(e) {
    e.preventDefault();
    $('.modal--work').fadeIn();
    $('body').addClass('no-scroll');
  });

  // Modal video
  $('.open-modal-video').on('click', function(e) {
    e.preventDefault();
    $('.modal').fadeOut();
    $('.modal--video').fadeIn();
    $('body').addClass('no-scroll');
  });

  $('.open-modal-video').on('click', function() {
    var dataYoutube = $(this).attr('data-youtube');
    $('.modal__video').html('<iframe src="https://www.youtube.com/embed/'+ dataYoutube +'?autoplay=1" frameborder="0" allowfullscreen></iframe>')
  });

  // Modal close
  $('.modal__close--js').on('click', function(e) {
    e.preventDefault();
    $('.modal').fadeOut();
    $('body').removeClass('no-scroll');
    $('.modal__video').html('')
  });

  $('.modal').mouseup(function (e) {
    let modalContent = $(".modal__box");
    if (!modalContent.is(e.target) && modalContent.has(e.target).length === 0) {
      $(this).fadeOut();
      $('body').removeClass('no-scroll');
      $('.modal__video').html('')
    }
  });

  // Mailto
  $('a[href^=mailto]').addClass('mailto-link');

  var mailto = $('.mailto-link');
  var messageCopy = 'Click to copy email address';
  var messageSuccess = 'Email copied';
  
  mailto.append('<span class="mailto-message"></span>');
  $('.mailto-message').append(messageCopy);
  
  // Disable opening your email client. yuk.
  $('a[href^=mailto]').click(function() {
      return false; 
  })
  
  // On click, get href and remove 'mailto:' from value
  // Store email address in a variable.
  mailto.click(function() {
    var href = $(this).attr('href');
    var email = href.replace('mailto:', '');
    copyToClipboard(email);
    $('.mailto-message').empty().append(messageSuccess);
    setTimeout(function() {
    $('.mailto-message').empty().append(messageCopy);}, 2000); 
  });


  function copyToClipboard(text) {
    var dummy = document.createElement("input");
    document.body.appendChild(dummy);
    dummy.setAttribute('value', text);
    dummy.select();
    document.execCommand('copy');
    document.body.removeChild(dummy);
    dummy.focus();
  }

  // Accardion
  var accordion = function() {
    var data = $('.accordion').attr('data-accordion')
    $('.accordion-header').on('click', function(){
      $(this).next('.accordion-body').not(':animated').slideToggle()
    })
    $('.accordion-header').click(function () {
      $(this).parent('.accordion li').toggleClass('active');
    });
  }
  accordion();

  // Approach sl nav top
  var swiper = new Swiper(".slider__nav", {
    loop: false,
    spaceBetween: 2,
    slidesPerView: 5,
    allowTouchMove: false,
  });

  // Approach sl
  var swiper1 = new Swiper(".approach__sl", {
    loop: true,
    spaceBetween: 5,
    slidesPerView: 1,
    autoHeight: true,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
    },
    thumbs: {
      swiper: swiper,
    },
  });

});