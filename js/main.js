const menuBtn = document.querySelector(".menu-btn");
const menuIcon = document.querySelector(".menu-btn i");
const navMenu = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    menuIcon.classList.toggle("fa-bars");
    menuIcon.classList.toggle("fa-xmark");

});




//brands slider

$('.product-slider').slick({

    slidesToShow:4,
    slidesToScroll:1,

    infinite:true,

    autoplay:true,
    autoplaySpeed:2500,

    speed:600,

    arrows:true,
    dots:true,

    responsive:[

        {
            breakpoint:992,
            settings:{
                slidesToShow:3
            }
        },

        {
            breakpoint:768,
            settings:{
                slidesToShow:2
            }
        },

        {
            breakpoint:576,
            settings:{
                slidesToShow:1
            }
        }

    ]

});



//stores slider
$('.stores-slider').slick({

    slidesToShow:2,
    slidesToScroll:1,

    infinite:true,

    autoplay:true,
    autoplaySpeed:2500,

    speed:600,

    arrows:true,
    dots:true,

    responsive:[

        {
            breakpoint:1699,
            settings:{
                slidesToShow:2
            }
        },

        // {
        //     breakpoint:992,
        //     settings:{
        //         slidesToShow:2
        //     }
        // },

        {
            breakpoint:576,
            settings:{
                slidesToShow:1
            }
        }

    ]

});
