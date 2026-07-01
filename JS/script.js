// ドロワーメニューの開閉
jQuery("#js-drawer-button").on("click", function (e) {
  e.preventDefault();
  jQuery("#js-drawer-button").toggleClass("is-checked");
  jQuery("#js-drawer-content").toggleClass("is-checked");
});

// About-Swiper
const aboutSwiper = new Swiper(".about__swiper", {
  loop: true,
  slidesPerView: "auto",
  speed: 4000,
  allowTouchMove: false,
  autoplay: {
    delay: 0,
  },

  spaceBetween: 16,

  breakpoints: {
    900: {
      spaceBetween: 20,
    },
  },
});

// カードモーダル
const syncBodyLock = () => {
  jQuery("body").toggleClass("is-lock", !!jQuery(".modal__card[open]").length);
};

for (let i = 1; i <= 5; i += 1) {
  const $trigger = jQuery(`#js-prize-trigger-${i}`);
  const $dialog = jQuery(`#js-prize-dialog-${i}`);
  const $closeButton = jQuery(`#js-prize-close-${i}`);
  const dialog = $dialog.get(0);

  $trigger.on("click", function () {
    dialog.showModal();
    syncBodyLock();
  });

  $closeButton.on("click", function () {
    dialog.close();
    syncBodyLock();
  });

  $dialog.on("close", syncBodyLock);
}

// Spot-Swiper
const spotSwiper = new Swiper(".spot__swiper", {
  loop: true,
  slidesPerView: "auto",
  speed: 8000,
  allowTouchMove: false,
  autoplay: {
    delay: 0,
    disableOnInteraction: false,
  },

  spaceBetween: 10,

  breakpoints: {
    900: {
      spaceBetween: 32,
      speed: 300,
      allowTouchMove: false,
      autoplay: false,
      navigation: {
        enabled: true,
      },
    },
  },

  navigation: {
    nextEl: ".spot__next",
    prevEl: ".spot__prev",
    enabled: false,
  },
});

// FAQのアコーディオン
jQuery(".js-accordion").on("click", function (e) {
  e.preventDefault();

  const $box = jQuery(this).parent();
  const $body = jQuery(this).next();

  if ($box.hasClass("is-open")) {
    $body.stop(true, true).slideUp(function () {
      $box.removeClass("is-open");
    });
  } else {
    $box.addClass("is-open");
    $body.stop(true, true).hide().slideDown();
  }
});

// --- コンタクトフォーム ---
const form = document.querySelector(".contact__form");
if (form) {
  const updateFieldError = (el) => {
    if (!(el instanceof HTMLElement)) return;
    const field = el.closest(".form-field");
    const wrap = el.closest(".form-field__item");
    if (!wrap || typeof el.checkValidity !== "function") return;
    const hasError = !el.checkValidity();
    wrap.classList.toggle("is-error", hasError);
    if (field) {
      field.classList.toggle("is-error", hasError);
    }
  };

  const markAllFieldErrors = () => {
    const fields = form.querySelectorAll("input, select, textarea");
    fields.forEach((el) => updateFieldError(el));
  };

  form.addEventListener(
    "invalid",
    (e) => {
      updateFieldError(e.target);
    },
    true,
  );

  form.addEventListener("input", (e) => {
    updateFieldError(e.target);
  });

  form.addEventListener("change", (e) => {
    updateFieldError(e.target);
  });

  form.addEventListener("submit", () => form.checkValidity() && alert("送信されました"));

  const submitButton = form.querySelector('[type="submit"]');
  if (submitButton) {
    submitButton.addEventListener("click", () => {
      markAllFieldErrors();
    });
  }
}

// TOPへ戻るボタン
jQuery("#js-top-button").on("click", function () {
  jQuery("html, body").animate({ scrollTop: 0 }, 500);
});

jQuery(window).on("scroll", function () {
  if (jQuery(window).scrollTop() > 300) {
    jQuery("#js-top-button").fadeIn(300);
  } else {
    jQuery("#js-top-button").fadeOut(300);
  }
});

// ページ内リンクのスムーススクロール
jQuery('a[href^="#"]').on("click", function (e) {
  e.preventDefault();
  const speed = 600;
  const id = jQuery(this).attr("href");
  const target = jQuery("#" == id ? "html" : id);
  if (!target.length) return;
  const position = jQuery(target).offset().top - 64;
  jQuery("html,body").animate(
    {
      scrollTop: position,
    },
    speed,
    "swing",
  );
});

jQuery('#js-drawer-content a[href^="#"]').on("click", function () {
  jQuery("#js-drawer-button").removeClass("is-checked");
  jQuery("#js-drawer-content").removeClass("is-checked");
});
