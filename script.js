/* ==========================================================================
   NIGHTWATCH Security Operations Center - Frontend Script
   Top-Tier Agency Interactions & Preloader
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Sleek Agency Preloader
  const preloader = document.getElementById("preloader");
  const fill = document.getElementById("preloaderFill");
  const counter = document.getElementById("preloaderCounter");
  const label = document.getElementById("preloaderLabel");

  if (preloader) {
    let progress = 0;
    const stages = [
      { at: 25, text: "CONNECTING TO DHAKA SOC" },
      { at: 55, text: "ENCRYPTING VIDEO TUNNEL" },
      { at: 85, text: "SYSTEM DIAGNOSTICS: OPTIMAL" },
      { at: 100, text: "COMMAND CENTER READY" }
    ];

    const timer = setInterval(() => {
      progress += Math.floor(Math.random() * 8) + 4;
      if (progress >= 100) {
        progress = 100;
        clearInterval(timer);
        
        if (fill) fill.style.width = "100%";
        if (counter) counter.textContent = "100%";
        if (label) label.textContent = "SYSTEM ACTIVE";

        setTimeout(() => {
          preloader.classList.add("fade-out");
        }, 400);
      } else {
        if (fill) fill.style.width = `${progress}%`;
        if (counter) counter.textContent = `${progress}%`;
        
        const currentStage = stages.find(s => progress <= s.at);
        if (currentStage && label) {
          label.textContent = currentStage.text;
        }
      }
    }, 35);
  }

  // 2. Mobile Navigation
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });

    document.querySelectorAll(".nav-menu .nav-item, .nav-menu .nav-btn").forEach(link => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("active");
      });
    });
  }

  // 3. Live BST Clock
  const clockEl = document.getElementById("liveClock");
  function updateLiveClock() {
    if (!clockEl) return;
    const now = new Date();
    const timeStr = now.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true
    });
    clockEl.textContent = `${timeStr} BST`;
  }
  setInterval(updateLiveClock, 1000);
  updateLiveClock();

  // 4. Interactive Console Channel Switcher
  const channelPills = document.querySelectorAll(".channel-pill");
  const reticle = document.getElementById("aiReticle");
  const logContent = document.getElementById("logContent");
  const viewportFeedImg = document.getElementById("viewportFeedImg");

  const channelData = {
    "01": {
      img: "cctv_wall.jpg",
      box: { left: "45%", top: "28%", width: "140px", height: "115px" },
      reticleLabel: "AI শনাক্তকরণ: মানুষ ৯৮.৪%",
      log: "তাত্ক্ষণিক অডিও ওয়ার্নিং প্রস্তুত"
    },
    "02": {
      img: "cctv_fire.jpg",
      box: { left: "28%", top: "35%", width: "145px", height: "105px" },
      reticleLabel: "AI থার্মাল সতর্কবার্তা: ধোঁয়া ও আগুন ৯৭.৮%",
      log: "থার্মাল সেন্সর ও ফায়ার অ্যালার্ম ট্র্যাকিং"
    },
    "03": {
      img: "cctv_theft.jpg",
      box: { left: "38%", top: "22%", width: "135px", height: "125px" },
      reticleLabel: "AI শনাক্তকরণ: মুখোশধারী অনুপ্রবেশ ৯৯.২%",
      log: "ক্লায়েন্ট ও স্থানীয় থানায় তাত্ক্ষণিক কল রেসপন্স"
    }
  };

  channelPills.forEach(pill => {
    pill.addEventListener("click", () => {
      channelPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");

      const ch = pill.getAttribute("data-channel");
      const d = channelData[ch];

      if (d && reticle) {
        if (viewportFeedImg && d.img) {
          viewportFeedImg.src = d.img;
        }

        reticle.style.left = d.box.left;
        reticle.style.top = d.box.top;
        reticle.style.width = d.box.width;
        reticle.style.height = d.box.height;
        
        const labelEl = reticle.querySelector(".ai-reticle-label");
        if (labelEl) labelEl.textContent = d.reticleLabel;

        if (logContent) logContent.textContent = d.log;
      }
    });
  });

  // 5. Clean Interactive Pricing Estimator
  const camSlider = document.getElementById("calcCamRange");
  const camDisplay = document.getElementById("calcCamVal");
  const durationRadios = document.querySelectorAll('input[name="calcDuration"]');
  const planTitle = document.getElementById("calcPlanTitle");
  const priceDisplay = document.getElementById("calcPrice");
  const bulletDisplay = document.getElementById("calcBullet");
  const ctaBtn = document.getElementById("calcCtaBtn");
  const formCamInput = document.getElementById("clientCamCount");
  const formReqInput = document.getElementById("clientRequirement");

  function toBengaliDigits(n) {
    const bDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return n.toString().replace(/\d/g, d => bDigits[d]);
  }

  function updateEstimator() {
    if (!camSlider || !priceDisplay) return;

    const count = parseInt(camSlider.value, 10);
    const selectedDuration = document.querySelector('input[name="calcDuration"]:checked');
    const hours = selectedDuration ? parseInt(selectedDuration.value, 10) : 8;

    if (camDisplay) {
      camDisplay.textContent = `${toBengaliDigits(count)} টি ক্যামেরা`;
    }

    let name = "নাইট বেসিক (Night Basic)";
    let price = 4999;
    let bullet = "✓ ৮টি ক্যামেরা পর্যন্ত দক্ষ অপারেটরের লাইভ অডিট ও কল অ্যালার্ট";

    if (hours === 8) {
      if (count <= 8) {
        name = "নাইট বেসিক (Night Basic)";
        price = 4999;
        bullet = "✓ ৮টি ক্যামেরা পর্যন্ত দক্ষ অপারেটরের নজরদারি ও ফোন অ্যালার্ট";
      } else if (count <= 16) {
        name = "বিজনেস প্লাস (Business Plus)";
        price = 8999;
        bullet = "✓ ১৬টি ক্যামেরা, AI ট্রিপওয়্যার ও টু-ওয়ে অডিও ওয়ার্নিং সাপোর্ট";
      } else if (count <= 24) {
        name = "বিজনেস প্রো (Business Pro)";
        price = 13499;
        bullet = "✓ ২৪টি ক্যামেরা, টু-ওয়ে মাইকিং ও উইকলি ভিডিও ব্যাকআপ অডিট";
      } else {
        name = "কমান্ড এন্টারপ্রাইজ (Enterprise)";
        price = 17999;
        bullet = "✓ ৩২+ ক্যামেরা, প্রায়োরিটি এসকেলেশন ও ডেডিকেটেড অপারেটর";
      }
    } else if (hours === 12) {
      if (count <= 8) {
        name = "ইভনিং + নাইট বেসিক (১২ ঘণ্টা)";
        price = 6999;
        bullet = "✓ সন্ধ্যা ৭টা থেকে সকাল ৭টা পর্যন্ত বর্ধিত ১২ ঘণ্টার নজরদারি";
      } else if (count <= 16) {
        name = "বিজনেস এক্সটেন্ডেড (১২ ঘণ্টা)";
        price = 12499;
        bullet = "✓ ১২ ঘণ্টা কভারেজ, AI ফিল্টারিং ও সক্রিয় টু-ওয়ে অডিও সাইরেন";
      } else if (count <= 24) {
        name = "কমার্শিয়াল প্রো (১২ ঘণ্টা)";
        price = 18999;
        bullet = "✓ ২৪টি ক্যামেরা, ১২ ঘণ্টার সার্বক্ষণিক সেন্ট্রাল মনিটরিং";
      } else {
        name = "এন্টারপ্রাইজ এক্সটেন্ডেড (১২ ঘণ্টা)";
        price = 24999;
        bullet = "✓ ৩২+ ক্যামেরা, কাস্টম এসওপি ও জরুরি পুলিশ এসকেলেশন";
      }
    } else {
      if (count <= 8) {
        name = "২৪/৭ সার্বক্ষণিক কভারেজ";
        price = 10999;
        bullet = "✓ দিন-রাত ২৪ ঘণ্টা সার্বক্ষণিক লাইভ ক্যামেরা মনিটরিং";
      } else if (count <= 16) {
        name = "২৪/৭ বিজনেস শিল্ড";
        price = 19999;
        bullet = "✓ সার্বক্ষণিক ২৪/৭ কভারেজ, ডেডিকেটেড এসওপি ও ফুল অডিট";
      } else if (count <= 24) {
        name = "২৪/৭ ফ্যাক্টরি ও ওয়্যারহাউস শিল্ড";
        price = 29999;
        bullet = "✓ ২৪টি ক্যামেরা, ২৪/৭ দিন-রাত রিমোট কমান্ড ও তাৎক্ষণিক রেসপন্স";
      } else {
        name = "২৪/৭ মেগা এন্টারপ্রাইজ";
        price = 39999;
        bullet = "✓ আনলিমিটেড সাইট ও ক্যামেরা, ২৪/৭ ডেডিকেটেড অফিসার";
      }
    }

    if (planTitle) planTitle.textContent = name;
    if (priceDisplay) priceDisplay.textContent = toBengaliDigits(price.toLocaleString('en-US'));
    if (bulletDisplay) bulletDisplay.textContent = bullet;
  }

  if (camSlider) {
    camSlider.addEventListener("input", updateEstimator);
  }

  durationRadios.forEach(radio => {
    radio.addEventListener("change", updateEstimator);
  });

  updateEstimator();

  if (ctaBtn) {
    ctaBtn.addEventListener("click", () => {
      const count = camSlider ? camSlider.value : 8;
      const selectedDuration = document.querySelector('input[name="calcDuration"]:checked');
      const hours = selectedDuration ? selectedDuration.value : 8;
      const name = planTitle ? planTitle.textContent : "পছন্দের প্যাকেজ";

      if (formCamInput) formCamInput.value = count;
      if (formReqInput) {
        formReqInput.value = `পছন্দের প্যাকেজ: ${name} (${hours} ঘণ্টা মনিটরিং, ${count}টি ক্যামেরা)`;
      }
    });
  }

  // 6. Clean FAQ Accordion
  const faqButtons = document.querySelectorAll(".faq-btn");
  faqButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const isOpen = btn.classList.contains("open");
      faqButtons.forEach(b => b.classList.remove("open"));
      if (!isOpen) {
        btn.classList.add("open");
      }
    });
  });

  // 7. Lead Form Submission & Toast
  const leadForm = document.getElementById("leadForm");
  const toast = document.getElementById("cleanToast");

  if (leadForm) {
    leadForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(leadForm);
      console.log("Lead Form Submitted:", Object.fromEntries(formData.entries()));

      if (toast) {
        toast.classList.add("show");
        setTimeout(() => {
          toast.classList.remove("show");
        }, 5000);
      }

      leadForm.reset();
      updateEstimator();
    });
  }

  // 8. Dynamic Footer Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
});
