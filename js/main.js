(function ($) {
    "use strict";

    /*------------------------------------------------------------------
    [Table of contents]
    1. Preloader
    2. WOW JS
    3. MeanMenu
    4. Nice Select
    5. Owl Carousel
    -------------------------------------------------------------------*/

    /*------------------------------------------------------------------
    [1. Preloader]
    -------------------------------------------------------------------*/
    $(window).on('load', function () {
        $('#status').fadeOut();
        $('#preloader').delay(350).fadeOut('slow');
        $('body').delay(350).css({
            'overflow': 'visible'
        });
    });

    $(document).ready(function () {

        /*------------------------------------------------------------------
        [2. WOW JS]
        -------------------------------------------------------------------*/
        if ($('.wow').length) {
            new WOW().init();
        }

        /*------------------------------------------------------------------
        [3. MeanMenu]
        -------------------------------------------------------------------*/
        $('.mean-menu').meanmenu({
            meanScreenWidth: "991",
            meanMenuContainer: '.acavo-responsive-menu',
            meanMenuClose: "<i class='las la-times'></i>",
            meanMenuOpen: "<i class='las la-bars'></i>",
            meanRevealPosition: "right"
        });

        /*------------------------------------------------------------------
        [4. Nice Select]
        -------------------------------------------------------------------*/
        $('select').niceSelect();

        /*------------------------------------------------------------------
        [5. Owl Carousel]
        -------------------------------------------------------------------*/
        $('.testimonial-carousel-1').owlCarousel({
            loop: true,
            margin: 30,
            nav: false,
            dots: true,
            autoplay: true,
            responsive: {
                0: {
                    items: 1
                },
                600: {
                    items: 2
                },
                1000: {
                    items: 3
                }
            }
        });

    });

})(jQuery);
