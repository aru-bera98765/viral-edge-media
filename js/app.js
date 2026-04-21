$(document).ready(function () {
    $(".menu").responsiveMenu({
        responsiveWidth: 1199, // Change mobile breakpoint
        breadcrumb: true, // Enable breadcrumb navigation
        animationSpeed: 300, // Change animation speed
    });

    setTimeout(function () {
        $("body").addClass("new-class");
    }, 800);


    $('.hm_sec3 .counter').each(function () {
        let $this = $(this);
        let countTo = $this.attr('data-count');
        let suffix = $this.attr('data-suffix');

        $({ countNum: $this.text() }).animate(
            { countNum: countTo },
            {
                duration: 2000,
                easing: 'linear',
                step: function () {
                    $this.text(Math.floor(this.countNum) + suffix);
                },
                complete: function () {
                    $this.text(this.countNum + suffix);
                }
            }
        );
    });

    $(".accordian li h4").click(function () {
        $(this).parent().siblings().removeClass("active").find(".content").slideUp();
        $(this).parent().toggleClass("active").find(".content").slideToggle();

    }); a

});



document.addEventListener("DOMContentLoaded", () => {
    const marquee = document.querySelector(".marquee-inner");
    const speed = 1; // Scrolling Speed
    let scrollAmount = 0;
    let isHovered = false;

    // Duplicates the content
    const marqueeContent = marquee.innerHTML;
    marquee.innerHTML += marqueeContent;

    const startScrolling = () => {
        if (!isHovered) {
            scrollAmount -= speed;
            if (Math.abs(scrollAmount) >= marquee.scrollWidth / 2) {
                scrollAmount = 0;
            }
            marquee.style.transform = `translateX(${scrollAmount}px)`;
        }
        requestAnimationFrame(startScrolling);
    };

    marquee.addEventListener("mouseover", () => {
        isHovered = true;
    });

    marquee.addEventListener("mouseout", () => {
        isHovered = false;
    });

    startScrolling();
});
