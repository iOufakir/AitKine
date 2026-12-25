/* ===================================================================
 * Main JS
 *
 * ------------------------------------------------------------------- */

(function ($) {
  "use strict";

  var cfg = {
    scrollDuration: 800, // smoothscroll duration
    mailChimpURL:
      "https://us12.list-manage.com/contact-form/post?u=2b414299b08ad29f9fc976054&form_id=65c5dfa0979d41360789e69d0047b599",
  };

  // Add the User Agent to the <html>
  // will be used for IE10 detection (Mozilla/5.0 (compatible; MSIE 10.0; Windows NT 6.2; Trident/6.0))
  var doc = document.documentElement;
  doc.setAttribute("data-useragent", navigator.userAgent);

  /* Mobile Menu
   * ---------------------------------------------------- */
  var ssMobileMenu = function () {
    var toggleButton = $(".header-menu-toggle"),
      nav = $("#header-nav-wrap");

    toggleButton.on("click", function (event) {
      event.preventDefault();

      toggleButton.toggleClass("is-clicked");
      nav.slideToggle();
    });

    if (toggleButton.is(":visible")) nav.addClass("mobile");

    $(window).resize(function () {
      if (toggleButton.is(":visible")) nav.addClass("mobile");
      else nav.removeClass("mobile");
    });

    $("#header-nav-wrap")
      .find("a")
      .on("click", function () {
        if (nav.hasClass("mobile")) {
          toggleButton.toggleClass("is-clicked");
          nav.slideToggle();
        }
      });
  };

  /* FitVids
   * ---------------------------------------------------- */
  var ssFitVids = function () {
    $(".fluid-video-wrapper").fitVids();
  };

  /* Owl Carousel
   * ------------------------------------------------------ */
  var ssOwlCarousel = function () {
    const $carousel = $("#weather-slider .owl-carousel");
    $carousel.owlCarousel({
      loop: true,
      nav: false,
      autoHeight: true,
      items: 1,
      animateOut: "fadeOut",
    });

    const $slideViewport = $carousel.find(".owl-stage-outer");
    const slideObserver = new ResizeObserver(() => {
      const $activeSlide = $slideViewport.find(".owl-item.active");
      if ($activeSlide.length) {
        $slideViewport.height($activeSlide.height());
      }
    });
    $carousel.find(".owl-item:not(.cloned)").each((_, slide) => {
      slideObserver.observe(slide);
    });
  };

  /* Smooth Scrolling
   * ------------------------------------------------------ */
  var ssSmoothScroll = function () {
    $(document).scroll(function () {
      $("section").each(function () {
        if (
          $(this).position().top <= $(document).scrollTop() &&
          $(this).position().top + $(this).outerHeight() >
          $(document).scrollTop() + 5
        ) {
          const sectionId = $(this).attr("id");
          document.querySelector(".current").classList.remove("current");
          const active_link = $(
            '.header-main-nav li a[href="#' + sectionId + '"]'
          );
          active_link.parent().addClass("current");
        }
      });
    });

    $(".smoothscroll").on("click", function (e) {
      e.preventDefault();
      e.stopPropagation();

      var target = this;
      $("html, body").animate(
        {
          scrollTop: $(target.hash).offset().top,
        },
        cfg.scrollDuration,
        "swing",
        function () {
          window.location.hash = target.hash;
          document.querySelector(".current").classList.remove("current");
          target.parentElement.classList.add("current");
        }
      );
      window.location.hash = target.hash;
    });
  };

  /* Placeholder Plugin Settings
   * ------------------------------------------------------ */
  var ssPlaceholder = function () {
    $("input, textarea, select").placeholder();
  };

  /* Contact US
   * ------------------------------------------------------ */
  const contactUs = () => {
    const form = document.querySelector("#contact-form");
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = {
        name: document.querySelector("#f-name").value,
        email: document.querySelector("#f-email").value,
        message: document.querySelector("#f-message").value,
      };

      window.open(
        `mailto:01ilyas.dev@gmail.com?from=${data.email}&subject=${data.name} | ${data.email}&body=${data.message}`
      );
    });
  };

  /* Alert Boxes
    ------------------------------------------------------- */
  var ssAlertBoxes = function () {
    $(".alert-box").on("click", ".close", function () {
      $(this).parent().fadeOut(500);
    });
  };

  /* Animate On Scroll
   * ------------------------------------------------------ */
  var ssAOS = function () {
    AOS.init({
      offset: 100,
      duration: 400,
      easing: "ease-in-sine",
      delay: 200,
      once: true,
      disable: "mobile",
    });
  };

  /* Back to Top
   * ------------------------------------------------------ */
  var ssBackToTop = function () {
    var pxShow = 500, // height on which the button will show
      fadeInTime = 400, // how slow/fast you want the button to show
      fadeOutTime = 400, // how slow/fast you want the button to hide
      scrollSpeed = 300, // how slow/fast you want the button to scroll to top. can be a value, 'slow', 'normal' or 'fast'
      goTopButton = $("#go-top");

    // Show or hide the sticky footer button
    $(window).on("scroll", function () {
      if ($(window).scrollTop() >= pxShow) {
        goTopButton.fadeIn(fadeInTime);
      } else {
        goTopButton.fadeOut(fadeOutTime);
      }
    });
  };

  /* Initialize
   * ------------------------------------------------------ */
  (function ssInit() {
    ssMobileMenu();
    ssFitVids();
    ssOwlCarousel();
    ssSmoothScroll();
    ssPlaceholder();
    ssAlertBoxes();
    ssAOS();
    ssBackToTop();
    $("#home").parallax();

    // Gallery
    touchTouch(document.body.querySelectorAll(".item-image"));

    const TIMEZONE = "Africa/Casablanca";
    const $weather = $("#weather-slider");
    let weather;
    let weatherUnavailable = false;
    let weatherLabels = {
      conditions: { Clouds: "Cloudy" },
      loading: "Loading weather…",
      unavailable: "Weather data is unavailable.",
    };
    let dateFormatter;
    let timeFormatter;
    const updateWeatherClock = () => {
      const now = new Date();
      $weather.find(".card__info__date").text(dateFormatter.format(now));
      $weather.find(".card__info__time").text(timeFormatter.format(now));
    };
    const updateWeatherLocale = () => {
      const locale = siteLocales[document.documentElement.lang];
      dateFormatter = new Intl.DateTimeFormat(locale, {
        timeZone: TIMEZONE,
        dateStyle: "full",
      });
      timeFormatter = new Intl.DateTimeFormat(locale, {
        timeZone: TIMEZONE,
        timeStyle: "medium",
      });
      updateWeatherClock();
    };
    const updateWeatherConditions = () => {
      const $status = $weather.find(".card__weather__status");
      if (!weather) {
        $status.text(weatherUnavailable ? weatherLabels.unavailable : weatherLabels.loading);
        return;
      }
      const locale = siteLocales[document.documentElement.lang];
      const temperature = new Intl.NumberFormat(locale, {
        style: "unit",
        unit: "celsius",
        maximumFractionDigits: 0,
      }).format(weather.temperature);
      const condition = Object.hasOwn(weatherLabels.conditions, weather.condition)
        ? weatherLabels.conditions[weather.condition]
        : weather.condition;
      $weather.find(".card__weather__temp").text(temperature);
      $weather.find(".card__weather__description").text(condition);
      $status.prop("hidden", true);
    };
    document.addEventListener("site-language-change", (event) => {
      weatherLabels = event.detail;
      updateWeatherLocale();
      updateWeatherConditions();
    });
    updateWeatherLocale();
    setInterval(updateWeatherClock, 1000);

    fetch(
      "https://api.openweathermap.org/data/2.5/weather?lat=30.0202484&lon=-8.2021836&appid=8daf4c5b477f969fe88a82412b598b68&units=metric",
      { cache: "no-store" }
    )
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Weather request failed (HTTP ${response.status})`);
        }
        return response.json();
      })
      .then((data) => {
        const temperature = data.main?.temp;
        const conditions = data.weather?.[0];
        if (!Number.isFinite(temperature) || typeof conditions?.main !== "string" ||
          typeof conditions.icon !== "string" || !/^\d{2}[dn]$/.test(conditions.icon)) {
          throw new Error("Weather response did not contain valid conditions");
        }
        weather = { temperature, condition: conditions.main };
        $weather.find(".card__weather__icon")
          .attr("src", `https://openweathermap.org/img/wn/${conditions.icon}@2x.png`);
        updateWeatherConditions();
      })
      .catch((error) => {
        console.error("Could not load the weather:", error);
        weatherUnavailable = true;
        updateWeatherConditions();
      });

    contactUs();

    const actionWatchVideo = document.querySelector('#action-watch-video');
    actionWatchVideo.addEventListener('click', () => {
      document.querySelector('#aitkine-video').click();
    });
  })();
})(jQuery);
