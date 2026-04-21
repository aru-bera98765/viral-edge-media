(function ($) {
  $.fn.responsiveMenu = function (options) {
    // Default settings
    let settings = $.extend(
      {
        responsiveWidth: 1024,
        breadcrumb: true, // Enable or disable breadcrumbs
        animationSpeed: 300, // Speed of submenu transitions
      },
      options
    );

    return this.each(function () {
      const menu = $(this);
      const body = $("body");
      const mainMenu = menu.find(".menu__wrap > ul");
      const menuIcon = $(".hm-menu .menu-icon");
      const closeButton = $(".action--close");

      let breadcrumb;

      function isMobileMode() {
        return $(window).width() <= settings.responsiveWidth;
      }

      function resetMenu() {
        if (isMobileMode()) {
          mainMenu.css("transform", "translateX(0)");
          menu.find(".submenu").css("transform", "translateX(100%)");
          $(".menu-breadcrumb").remove(); // ❌ Remove breadcrumb when back to main menu
          menu.find(".menu__wrap").removeClass("submenu-active"); // ❌ Remove class when back to main menu
        } else {
          menu.find(".submenu, .menu__wrap > ul").css("transform", "none");
        }
      }

      function toggleMobileMenu() {
        body.toggleClass("menu-open");
        if (!body.hasClass("menu-open")) {
          resetMenu();
        } else if (settings.breadcrumb && $(".menu-breadcrumb").length === 0) {
          breadcrumb = $("<div>")
            .addClass("menu-breadcrumb")
            .prependTo(menu.find(".menu__wrap"));
          breadcrumb.html(""); // Reset breadcrumb when reopening the menu
        }
      }

      menuIcon.on("click", function (event) {
        if (isMobileMode()) {
          toggleMobileMenu();
          event.stopPropagation();
        }
      });

      closeButton.on("click", function () {
        body.removeClass("menu-open");
        resetMenu();
      });

      $(document).on("click", function (event) {
        if (
          !menu.is(event.target) &&
          !menuIcon.is(event.target) &&
          menu.has(event.target).length === 0
        ) {
          body.removeClass("menu-open");
          resetMenu();
        }
      });

      menu.find("li").each(function () {
        let menuItem = $(this);
        let submenu = menuItem.children("ul");

        if (submenu.length) {
          menuItem.addClass("has-submenu");

          let menuLink = menuItem.children("a");
          let toggleSpan = $("<span>").addClass("submenu-toggle");
          menuLink.append(toggleSpan);

          let backButton = $("<li>").html(`
            <a href="#" class="submenu-back">
              <i class="fa-solid fa-arrow-left"></i> Back
            </a>`);
          submenu.prepend(backButton);

          submenu.addClass("submenu").hide();

          // Mobile: Click to Open Submenu
          toggleSpan.on("click", function (e) {
            e.preventDefault();
            if (isMobileMode()) {
              menuItem.closest("ul").css("transform", "translateX(-100%)");
              submenu.css("transform", "translateX(0)");
              updateBreadcrumb(menuItem);
              menu.find(".menu__wrap").addClass("submenu-active"); // ✅ Add class when submenu is open
            }
          });

          // Mobile: Back Button
          backButton.on("click", function (e) {
            e.preventDefault();
            if (isMobileMode()) {
              submenu.css("transform", "translateX(100%)");
              menuItem.closest("ul").css("transform", "translateX(0)");
              removeLastBreadcrumb();
              if ($(".menu-breadcrumb").find(".breadcrumb-item").length === 0) {
                menu.find(".menu__wrap").removeClass("submenu-active"); // ✅ Remove when back to main menu
              }
            }
          });

          // Desktop: Hover to Show Submenu
          menuItem.hover(
            function () {
              if (!isMobileMode()) {
                submenu.stop(true, true).slideDown(settings.animationSpeed);
              }
            },
            function () {
              if (!isMobileMode()) {
                submenu.stop(true, true).slideUp(settings.animationSpeed);
              }
            }
          );
        }
      });

      function applyResponsiveStyles() {
        if (isMobileMode()) {
          menu
            .find(".submenu, .menu__wrap > ul")
            .css("transition", "transform 0.3s ease-in-out");
          menu.find(".submenu-back").show();
        } else {
          menu.find(".menu__wrap > ul").css("transform", "none");
          menu.find(".submenu-back").hide();
          body.removeClass("menu-open");
          $(".menu-breadcrumb").remove();
          menu.find(".menu__wrap").removeClass("submenu-active"); // ✅ Remove class in desktop mode
        }
      }

      function updateBreadcrumb(menuItem) {
        if (!settings.breadcrumb) return;

        let currentText = menuItem.children("a").text();
        if ($(".menu-breadcrumb").length === 0) {
          breadcrumb = $("<div>")
            .addClass("menu-breadcrumb")
            .prependTo(menu.find(".menu__wrap"));
        }

        breadcrumb.find(".breadcrumb-item").removeClass("active");
        let newCrumb = `<span class="breadcrumb-item active">${currentText} <span class="separator">></span></span>`;
        breadcrumb.append(newCrumb);
      }

      function removeLastBreadcrumb() {
        if (!settings.breadcrumb) return;

        let items = $(".menu-breadcrumb").find(".breadcrumb-item");
        if (items.length > 1) {
          items.last().remove();
          $(".menu-breadcrumb")
            .find(".breadcrumb-item")
            .last()
            .addClass("active");
        } else {
          $(".menu-breadcrumb").remove();
          menu.find(".menu__wrap").removeClass("submenu-active"); // ✅ Remove when fully back to main menu
        }
      }

      applyResponsiveStyles();
      $(window).on("resize", applyResponsiveStyles);
    });
  };
})(jQuery);
