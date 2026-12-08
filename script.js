const menuButton = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const yearElement = document.querySelector("#current-year");
const galleryImage = document.querySelector("#gallery-image");
const galleryCurrent = document.querySelector("#gallery-current");
const galleryThumbs = Array.from(document.querySelectorAll(".gallery-thumb"));
const announcementMessage = document.querySelector(".announcement-message");
const announcementMessages = [
  '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2.5" /><circle cx="12" cy="12" r="2.5" /><path d="M6.5 9.5h.01M17.5 14.5h.01" /></svg><span>COD Available</span>',
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h11v9H3V7Zm11 3h4l3 3v3h-7v-6Z" /><circle cx="7.5" cy="17.5" r="1.5" /><circle cx="17.5" cy="17.5" r="1.5" /></svg><span>Free Delivery</span>'
];
document.querySelector(".announcement").innerHTML = `<span class="announcement-message">${announcementMessages[0]}</span>`;
const cleanAnnouncementMessage = document.querySelector(".announcement-message");
document.querySelectorAll(".announcement").forEach((announcement) => {
  announcement.childNodes.forEach((node) => {
    if (node.nodeType === Node.TEXT_NODE) node.remove();
  });
});

yearElement.textContent = new Date().getFullYear();

let announcementIndex = 0;
setInterval(() => {
  announcementIndex = (announcementIndex + 1) % announcementMessages.length;
  cleanAnnouncementMessage.innerHTML = announcementMessages[announcementIndex];
}, 1000);

function showGalleryImage(index) {
  const selectedThumb = galleryThumbs[index];
  galleryImage.src = selectedThumb.dataset.src;
  galleryImage.alt = selectedThumb.dataset.alt;
  galleryCurrent.textContent = String(index + 1).padStart(2, "0");

  galleryThumbs.forEach((thumb, thumbIndex) => {
    const isActive = thumbIndex === index;
    thumb.classList.toggle("is-active", isActive);
    thumb.setAttribute("aria-pressed", String(isActive));
  });
}

galleryThumbs.forEach((thumb, index) => {
  thumb.addEventListener("click", () => showGalleryImage(index));
});

document.querySelectorAll(".gallery-arrow").forEach((arrow) => {
  arrow.addEventListener("click", () => {
    const currentIndex = galleryThumbs.findIndex((thumb) => thumb.classList.contains("is-active"));
    const direction = Number(arrow.dataset.direction);
    const nextIndex = (currentIndex + direction + galleryThumbs.length) % galleryThumbs.length;
    showGalleryImage(nextIndex);
  });
});

menuButton.addEventListener("click", () => {
  const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isExpanded));
  menuButton.querySelector(".sr-only").textContent = isExpanded
    ? "मेन्यू खोलें"
    : "मेन्यू बंद करें";
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.querySelector(".sr-only").textContent = "मेन्यू खोलें";
    primaryNav.classList.remove("is-open");
  }
});

const bookingForm = document.querySelector("#booking-form");
const orderStatus = document.querySelector("#order-status");

if (bookingForm && orderStatus) {
  const nameInput = bookingForm.elements.customer_full_name;
  const phoneInput = bookingForm.elements.customer_contact;

  nameInput.addEventListener("input", () => {
    nameInput.value = nameInput.value.replace(/[^a-zA-Z\u0900-\u097F\s]/g, "");
  });

  phoneInput.addEventListener("input", () => {
    let digits = phoneInput.value.replace(/\D/g, "");
    digits = digits.replace(/^[0-5]+/, "");
    phoneInput.value = digits.slice(0, 10);
  });

  bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = nameInput.value.trim();
    const phone = phoneInput.value.replace(/\D/g, "");

    if (!name || !/^[a-zA-Z\u0900-\u097F\s]+$/.test(name)) {
      orderStatus.textContent = "कृपया नाम में केवल अक्षर लिखें।";
      orderStatus.classList.add("is-error");
      nameInput.focus();
      return;
    }

    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      orderStatus.textContent = "कृपया 6, 7, 8 या 9 से शुरू होने वाला 10 अंकों का मोबाइल नंबर लिखें।";
      orderStatus.classList.add("is-error");
      phoneInput.focus();
      return;
    }

    orderStatus.classList.remove("is-error");
    orderStatus.textContent = "धन्यवाद! आपका ऑर्डर अनुरोध मिल गया है, हमारी टीम जल्द ही आपसे संपर्क करेगी।";
    bookingForm.reset();
    window.location.href = "thank-you.html";
  });
}

const policyData = {
  privacy: {
    title: "Privacy Policy",
    badge: "Last updated: June 2026",
    html: `
      <p>GathHeal आपकी personal information की सुरक्षा को सर्वोच्च प्राथमिकता देता है। जब आप order करते हैं तो हम निम्नलिखित जानकारी एकत्र करते हैं:</p>
      <ul>
        <li>नाम, मोबाइल नंबर और delivery address</li>
        <li>Payment details (encrypted और secure)</li>
        <li>Order history और purchase records</li>
      </ul>
      <div class="policy-modal__callout">आपकी जानकारी किसी third-party को नहीं बेची जाती। इसका उपयोग केवल order processing और delivery के लिए किया जाता है।</div>
      <p>हम industry-standard SSL encryption का उपयोग करते हैं। किसी भी privacy concern के लिए हमसे contact करें।</p>
    `
  },
  terms: {
    title: "Terms & Conditions",
    badge: "Please read carefully",
    html: `
      <p>GathHeal का उपयोग करके आप इन terms से सहमत होते हैं:</p>
      <ul>
        <li>Product results व्यक्ति-दर-व्यक्ति अलग हो सकते हैं</li>
        <li>यह product किसी बीमारी का इलाज नहीं है — wellness supplement है</li>
        <li>18 वर्ष से कम आयु के व्यक्ति बिना guardian consent के order न करें</li>
        <li>Fake/fraudulent orders के लिए legal action लिया जा सकता है</li>
        <li>Product images केवल representation के लिए हैं</li>
      </ul>
      <div class="policy-modal__callout">GathHeal किसी भी समय बिना prior notice के prices, offers या terms बदलने का अधिकार रखता है।</div>
    `
  },
  shipping: {
    title: "Shipping Policy",
    badge: "Free Delivery All India",
    html: `
      <p>हम पूरे India में FREE shipping प्रदान करते हैं। Delivery timeline:</p>
      <ul>
        <li>Metro cities (Delhi, Mumbai, Bengaluru): 3–5 business days</li>
        <li>Tier-2 / Tier-3 cities: 5–7 business days</li>
        <li>Remote / rural areas: 7–10 business days</li>
      </ul>
      <div class="policy-modal__callout">Order confirm होने के 24–48 घंटे के अंदर tracking number SMS/WhatsApp पर भेजा जाएगा।</div>
      <ul>
        <li>Delivery attempt 3 बार की जाएगी — उसके बाद order वापस आ जाएगा</li>
        <li>Incorrect address की जिम्मेदारी customer की होगी</li>
      </ul>
    `
  },
  cancellation: {
    title: "Cancellation Policy",
    badge: "7-Day Easy Return",
    html: `
      <p>आप order confirm होने के 24 घंटे के अंदर cancellation request कर सकते हैं।</p>
      <ul>
        <li>Order dispatch होने के बाद cancellation संभव नहीं</li>
        <li>Damaged या wrong product मिलने पर 7 दिन के अंदर complaint करें</li>
        <li>Opened/used products return नहीं किए जाएंगे</li>
        <li>Refund 5–7 business days में original payment method पर</li>
      </ul>
      <div class="policy-modal__callout">Return के लिए product original packaging में होना ज़रूरी है। Unboxing video होने पर claim जल्दी process होता है।</div>
    `
  },
  disclaimer: {
    title: "Legal Disclaimer",
    badge: "Important Notice",
    html: `
      <p>GathHeal एक natural wellness supplement है। इस product के बारे में निम्नलिखित बातें ध्यान में रखें:</p>
      <ul>
        <li>यह product किसी भी बीमारी का diagnosis, treatment, cure या prevention नहीं करता</li>
        <li>Results individual to individual अलग हो सकते हैं</li>
        <li>यह product FSSAI guidelines के अनुसार एक food supplement है, drug नहीं</li>
        <li>किसी भी medical condition में उपयोग से पहले doctor से परामर्श करें</li>
        <li>Pregnant, nursing women या किसी chronic illness वाले व्यक्ति पहले physician से consult करें</li>
      </ul>
      <div class="policy-modal__callout">Website पर दिए गए statements को Food &amp; Drug Administration द्वारा evaluate नहीं किया गया है। यह product किसी disease को diagnose, treat, cure या prevent करने के लिए नहीं है।</div>
      <p>Product की images, descriptions और testimonials केवल illustrative purpose के लिए हैं। GathHeal किसी भी indirect या consequential loss के लिए उत्तरदायी नहीं है। Your information is being collected with your consent. In this form, we only collect your name, mobile number, and basic contact details so our team can contact you and provide guidance about the information/service you requested. We do not ask for any bank details, OTP, card number, UPI PIN, or any kind of financial information. You are sharing this information voluntarily. Your details will be kept secure and used only for contact and service-related purposes.</p>
    `
  }
};

const policyModal = document.querySelector("#policy-modal");
const policyTitle = document.querySelector("#policy-modal-title");
const policyBadge = document.querySelector("#policy-modal-badge");
const policyBody = document.querySelector("#policy-modal-body");

if (policyModal && policyTitle && policyBadge && policyBody) {
  function closePolicyModal() {
    policyModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-policy]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = policyData[btn.dataset.policy];
      if (!item) return;
      policyTitle.textContent = item.title;
      policyBadge.textContent = item.badge;
      policyBody.innerHTML = item.html;
      policyModal.hidden = false;
      document.body.style.overflow = "hidden";
    });
  });

  policyModal.querySelectorAll("[data-close-modal]").forEach((el) => {
    el.addEventListener("click", closePolicyModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !policyModal.hidden) {
      closePolicyModal();
    }
  });
}

const reviewModal = document.querySelector("#review-modal");
const openReviewBtn = document.querySelector("#open-review-modal");
const reviewForm = document.querySelector("#review-form");
const reviewFormStatus = document.querySelector("#review-form-status");
const reviewsGrid = document.querySelector("#reviews-grid");
const starPickerButtons = Array.from(document.querySelectorAll("#review-star-picker button"));

if (reviewModal && openReviewBtn && reviewForm && reviewsGrid) {
  let selectedRating = 5;

  function updateStars(rating) {
    selectedRating = rating;
    starPickerButtons.forEach((btn) => {
      btn.classList.toggle("is-active", Number(btn.dataset.rating) <= rating);
    });
  }

  function closeReviewModal() {
    reviewModal.hidden = true;
    document.body.style.overflow = "";
  }

  starPickerButtons.forEach((btn) => {
    btn.addEventListener("click", () => updateStars(Number(btn.dataset.rating)));
  });

  openReviewBtn.addEventListener("click", () => {
    reviewFormStatus.textContent = "";
    reviewFormStatus.classList.remove("is-error");
    reviewModal.hidden = false;
    document.body.style.overflow = "hidden";
  });

  reviewModal.querySelectorAll("[data-close-review]").forEach((el) => {
    el.addEventListener("click", closeReviewModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !reviewModal.hidden) {
      closeReviewModal();
    }
  });

  reviewForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const name = reviewForm.elements.reviewer_name.value.trim();
    const city = reviewForm.elements.reviewer_city.value.trim();
    const title = reviewForm.elements.reviewer_title.value.trim();
    const text = reviewForm.elements.reviewer_text.value.trim();

    if (!name) {
      reviewFormStatus.textContent = "कृपया अपना नाम लिखें।";
      reviewFormStatus.classList.add("is-error");
      reviewForm.elements.reviewer_name.focus();
      return;
    }

    if (!text) {
      reviewFormStatus.textContent = "कृपया अपनी समीक्षा लिखें।";
      reviewFormStatus.classList.add("is-error");
      reviewForm.elements.reviewer_text.focus();
      return;
    }

    const card = document.createElement("article");
    card.className = "review-card";

    const body = document.createElement("div");
    body.className = "review-card__body";

    const head = document.createElement("div");
    head.className = "review-card__head";

    const userWrap = document.createElement("div");
    userWrap.className = "review-card__top-user";

    const avatar = document.createElement("span");
    avatar.className = "review-initial-avatar";
    avatar.setAttribute("aria-hidden", "true");
    avatar.textContent = name.charAt(0).toUpperCase();

    const author = document.createElement("div");
    author.className = "review-author";

    const h3 = document.createElement("h3");
    h3.textContent = name;
    author.appendChild(h3);

    const meta = document.createElement("span");
    const today = new Date().toLocaleDateString("en-GB");
    meta.textContent = city ? `📍 ${city} • ${today}` : today;
    author.appendChild(meta);

    userWrap.appendChild(avatar);
    userWrap.appendChild(author);

    const badge = document.createElement("span");
    badge.className = "review-badge";
    badge.textContent = "✓ Verified Buyer";

    head.appendChild(userWrap);
    head.appendChild(badge);
    body.appendChild(head);

    const stars = document.createElement("div");
    stars.className = "review-stars";
    stars.setAttribute("aria-label", `${selectedRating} में से 5 स्टार`);
    stars.textContent = "★".repeat(selectedRating) + "☆".repeat(5 - selectedRating);
    body.appendChild(stars);

    if (title) {
      const titleEl = document.createElement("h4");
      titleEl.className = "review-card__title";
      titleEl.textContent = title;
      body.appendChild(titleEl);
    }

    const quote = document.createElement("p");
    quote.textContent = `“${text}”`;
    body.appendChild(quote);

    card.appendChild(body);
    reviewsGrid.prepend(card);

    reviewForm.reset();
    updateStars(5);
    closeReviewModal();
  });
}
