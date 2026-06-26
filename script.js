const translations = {
  en: {
    pageTitle: "Myanmar Food Picker",
    subtitle: "Pick your mood — get 3 tasty Myanmar food ideas!",
    moodLabel: "How do you feel today?",
    moodPlaceholder: "— Choose a mood —",
    moods: {
      happy: "😊 Happy",
      tired: "😴 Tired",
      rainy: "🌧️ Rainy Day",
      hungry: "🤤 Very Hungry",
      snack: "🍿 Want Snack"
    },
    recommendBtn: "Recommend Food",
    resultsTitle: "Your food picks",
    resultsSubtitle: "3 tasty ideas for your mood!",
    pickAgainBtn: "Pick Again",
    footer: "Made with love for Myanmar food lovers 🇲🇲",
    errorNoMood: "Please choose a mood first!"
  },
  my: {
    pageTitle: "မြန်မာအစားအစာ ရွေးချယ်ရေး",
    subtitle: "ခံစားချက်ရွေးပါ — မြန်မာအစားအစာ စိတ်ကူးသုံးခု ရယူပါ!",
    moodLabel: "ဒီနေ့ ဘယ်လို ခံစားနေလဲ?",
    moodPlaceholder: "— ခံစားချက် ရွေးပါ —",
    moods: {
      happy: "😊 ပျော်ရွှင်",
      tired: "😴 ပင်ပန်း",
      rainy: "🌧️ မိုးရွာနေ့",
      hungry: "🤤 အရမ်းဆာတယ်",
      snack: "🍿 အချိုပွဲစားချင်တယ်"
    },
    recommendBtn: "အစားအစာ အကြံပြုပေးပါ",
    resultsTitle: "ရွေးချယ်ထားသော အစားအစာများ",
    resultsSubtitle: "ခံစားချက်အတွက် အရသာရှိတဲ့ စိတ်ကူးသုံးခု!",
    pickAgainBtn: "ထပ်ရွေးမယ်",
    footer: "မြန်မာအစားအစာ ချစ်သူများအတွက် ချစ်ခြင်းမေတ္တာဖြင့် 🇲🇲",
    errorNoMood: "ခံစားချက် တစ်ခု ရွေးပေးပါ!"
  }
};

const moodFoods = {
  happy: [
    {
      emoji: "🍡",
      en: {
        name: "Mont Lone Yay Paw",
        description: "Sweet rice balls floating in coconut milk — a fun treat for celebration days!",
        funMessage: "Sweet treats for happy days! 🎉"
      },
      my: {
        name: "မုန့်လုံးရေပေါ်",
        description: "အုန်းနို့ထဲမှာ မျှော်နေတဲ့ ချိုမုန့် — ပျော်စရာကောင်းတဲ့ အချိုပွဲ!",
        funMessage: "ပျော်ရွှင်တဲ့နေ့တွေအတွက် ချိုမုန့်! 🎉"
      }
    },
    {
      emoji: "🍌",
      en: {
        name: "Banana Fritters",
        description: "Crispy fried banana slices with a golden crunch. Sweet and super satisfying!",
        funMessage: "Golden happiness on a plate! ✨"
      },
      my: {
        name: "ငှက်ပျောကြော်",
        description: "ရွှေရောင်ကြော်ထားတဲ့ ငှက်ပျောအချပ်များ — ချိုပြီး အရသာရှိ!",
        funMessage: "ပန်းပန်ထားသလို ချိုမြိန်တဲ့ ပျော်ရွှင်မှု! ✨"
      }
    },
    {
      emoji: "🥥",
      en: {
        name: "Coconut Noodles",
        description: "Creamy coconut broth with soft noodles. Light, sweet, and full of good vibes.",
        funMessage: "Coconut joy for your smile! 😊"
      },
      my: {
        name: "အုန်းနို့ခေါက်ဆွဲ",
        description: "အုန်းနို့ဟင်းရည်နဲ့ နူးညံ့တဲ့ ခေါက်ဆွဲ — ပေါ့ပါးပြီး ချိုမြိန်!",
        funMessage: "အုန်းနို့ရဲ့ ချိုမြိန်တဲ့ ပျော်ရွှင်မှု! 😊"
      }
    }
  ],
  tired: [
    {
      emoji: "🍲",
      en: {
        name: "Mohinga",
        description: "Myanmar's famous fish noodle soup. Warm, comforting, and full of energy.",
        funMessage: "Warm soup to recharge your batteries! ⚡"
      },
      my: {
        name: "မုန့်ဟင်းခါး",
        description: "မြန်မာနိုင်ငံရဲ့ နာမည်ကြီး ငါးဟင်းခေါက်ဆွဲ — နွေးထွေးပြီး စွမ်းအားပြည့်!",
        funMessage: "နွေးထွေးတဲ့ ဟင်းရည်နဲ့ အားပြန်တင်ပါ! ⚡"
      }
    },
    {
      emoji: "🍜",
      en: {
        name: "Shan Noodles",
        description: "Savory tomato-based noodles with tender meat — perfect comfort food.",
        funMessage: "A cozy bowl to wake you up! 🌟"
      },
      my: {
        name: "ရှမ်းခေါက်ဆွဲ",
        description: "ခရမ်းချဉ်အရသာရှိတဲ့ ခေါက်ဆွဲနဲ့ နူးညံ့တဲ့ အသား — သက်သောင့်သက်သာ!",
        funMessage: "နွေးထွေးတဲ့ ခေါက်ဆွဲတစ်ပန်းကန်နဲ့ အားပြန်ယူပါ! 🌟"
      }
    },
    {
      emoji: "🍚",
      en: {
        name: "Fried Rice",
        description: "A big plate of golden fried rice with egg and veggies. Filling and delicious!",
        funMessage: "Carbs = energy. You got this! 💪"
      },
      my: {
        name: "ထမင်းကြော်",
        description: "ကြက်ဥနဲ့ ဟင်းသီးဟင်းရွက်ပါတဲ့ ရွှေရောင်ထမင်းကြော် — အဆာပြည့်ပြီး အရသာရှိ!",
        funMessage: "ထမင်းကြော်က စွမ်းအား — လုပ်နိုင်ပါတယ်! 💪"
      }
    }
  ],
  rainy: [
    {
      emoji: "🍲",
      en: {
        name: "Mohinga",
        description: "Hot fish noodle soup that warms you from the inside out on wet days.",
        funMessage: "Rain outside, warmth inside! ☔"
      },
      my: {
        name: "မုန့်ဟင်းခါး",
        description: "မိုးရွာနေ့တွေမှာ အတွင်းအပြင် နွေးထွေးစေတဲ့ ငါးဟင်းခေါက်ဆွဲ!",
        funMessage: "အပြင်မှာ မိုး၊ အတွင်းမှာ နွေးထွေး! ☔"
      }
    },
    {
      emoji: "🍜",
      en: {
        name: "Shan Noodles",
        description: "Savory tomato-based noodles with tender meat — perfect comfort food.",
        funMessage: "Cozy noodles for a rainy day! 🌧️"
      },
      my: {
        name: "ရှမ်းခေါက်ဆွဲ",
        description: "ခရမ်းချဉ်အရသာရှိတဲ့ ခေါက်ဆွဲနဲ့ နူးညံ့တဲ့ အသား — မိုးရွာနေ့အတွက် အကောင်းဆုံး!",
        funMessage: "မိုးရွာနေ့အတွက် နွေးထွေးတဲ့ ခေါက်ဆွဲ! 🌧️"
      }
    },
    {
      emoji: "🥗",
      en: {
        name: "Tea Leaf Salad",
        description: "Fermented tea leaves mixed with nuts, garlic, and tomatoes. Bold and tasty!",
        funMessage: "Rainy day, bold flavors! 🍃"
      },
      my: {
        name: "လက်ဖက်သုပ်",
        description: "ဖျော်ထားတဲ့ လက်ဖက်ရွက်နဲ့ အခွံမြှောက်၊ ကြက်သွန်ဖြူ၊ ခရမ်းချဉ်ရည်ပေါင်း — အရသာထူး!",
        funMessage: "မိုးရွာနေ့၊ ထူးခြားတဲ့ အရသာ! 🍃"
      }
    }
  ],
  hungry: [
    {
      emoji: "🍚",
      en: {
        name: "Fried Rice",
        description: "A big plate of golden fried rice with egg and veggies. Filling and delicious!",
        funMessage: "Big portion energy — you need this! 💪"
      },
      my: {
        name: "ထမင်းကြော်",
        description: "ကြက်ဥနဲ့ ဟင်းသီးဟင်းရွက်ပါတဲ့ ရွှေရောင်ထမင်းကြော် — အဆာပြည့်ပြီး အရသာရှိ!",
        funMessage: "ပမာဏကြီးတဲ့ စွမ်းအား — ဒါလိုအပ်တယ်! 💪"
      }
    },
    {
      emoji: "🍲",
      en: {
        name: "Mohinga",
        description: "Myanmar's famous fish noodle soup. A hearty bowl that really fills you up.",
        funMessage: "Hungry? This bowl has your back! 🔥"
      },
      my: {
        name: "မုန့်ဟင်းခါး",
        description: "မြန်မာနိုင်ငံရဲ့ နာမည်ကြီး ငါးဟင်းခေါက်ဆွဲ — အဆာပြည့်အောင် စားလို့ရ!",
        funMessage: "ဆာလို့လား? ဒီပန်းကန်က ကူညီပေးမယ်! 🔥"
      }
    },
    {
      emoji: "🍜",
      en: {
        name: "Shan Noodles",
        description: "A generous serving of savory noodles with meat. Satisfying and full of flavor.",
        funMessage: "Noodle power for big appetites! 🍜"
      },
      my: {
        name: "ရှမ်းခေါက်ဆွဲ",
        description: "အသားပါတဲ့ အရသာပြည့်တဲ့ ခေါက်ဆွဲ — စားလို့ကောင်းပြီး အဆာပြည့်!",
        funMessage: "ဆာတဲ့သူတွေအတွက် ခေါက်ဆွဲစွမ်းအား! 🍜"
      }
    }
  ],
  snack: [
    {
      emoji: "🥟",
      en: {
        name: "Samosa",
        description: "Crispy golden triangles filled with spiced potatoes. Quick and tasty!",
        funMessage: "Quick bite, big flavor! 😋"
      },
      my: {
        name: "စမူဆာ",
        description: "အာလူးခေါက်ဆွဲနဲ့ ပြည့်နေတဲ့ ရွှေရောင်ကြော် — မြန်ပြီး အရသာရှိ!",
        funMessage: "မြန်မြန်စားလို့ရ၊ အရသာကြီးမားတယ်! 😋"
      }
    },
    {
      emoji: "🍌",
      en: {
        name: "Banana Fritters",
        description: "Sweet fried banana slices — the perfect little snack between meals.",
        funMessage: "Small snack, sweet reward! 🍌"
      },
      my: {
        name: "ငှက်ပျောကြော်",
        description: "ချိုမြိန်တဲ့ ငှက်ပျောကြော် — ထမင်းစားချိန်ကြားမှာ စားလို့ကောင်းတဲ့ အချိုပွဲ!",
        funMessage: "အချိုပွဲလေးနဲ့ ချိုမြိန်တဲ့ ဆုလာဘ်! 🍌"
      }
    },
    {
      emoji: "🥗",
      en: {
        name: "Tea Leaf Salad",
        description: "A small plate of tangy tea leaf salad with crunchy nuts. Light but flavorful!",
        funMessage: "Snack time with a Myanmar twist! 🌿"
      },
      my: {
        name: "လက်ဖက်သုပ်",
        description: "ချိုမြိန်တဲ့ လက်ဖက်သုပ်လေးနဲ့ ကြွက်ကြွအခွံမြှောက် — ပေါ့ပါးပြီး အရသာရှိ!",
        funMessage: "မြန်မာစတိုင်နဲ့ အချိုပွဲအချိန်! 🌿"
      }
    }
  ]
};

let currentLang = "en";

let moodSelect;
let recommendBtn;
let resultsSection;
let foodCardsContainer;
let pickAgainBtn;
let errorEl;


function getFoodsForMood(mood) {
  return moodFoods[mood].map(function (food) {
    return {
      emoji: food.emoji,
      name: food[currentLang].name,
      description: food[currentLang].description,
      funMessage: food[currentLang].funMessage
    };
  });
}

function setLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "my" ? "my" : "en";
  document.body.classList.toggle("lang-my", lang === "my");

  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  const t = translations[lang];
  document.title = t.pageTitle;
  document.getElementById("app-title").textContent = t.pageTitle;
  document.getElementById("app-subtitle").textContent = t.subtitle;
  document.getElementById("mood-label").textContent = t.moodLabel;
  document.getElementById("recommend-btn-text").textContent = t.recommendBtn;
  document.getElementById("results-title").textContent = t.resultsTitle;
  document.getElementById("results-subtitle").textContent = t.resultsSubtitle;
  document.getElementById("pick-again-btn-text").textContent = t.pickAgainBtn;
  document.getElementById("app-footer").textContent = t.footer;

  const savedMood = moodSelect.value;
  moodSelect.options[0].textContent = t.moodPlaceholder;
  moodSelect.options[1].textContent = t.moods.happy;
  moodSelect.options[2].textContent = t.moods.tired;
  moodSelect.options[3].textContent = t.moods.rainy;
  moodSelect.options[4].textContent = t.moods.hungry;
  moodSelect.options[5].textContent = t.moods.snack;
  moodSelect.value = savedMood;

  if (!errorEl.classList.contains("hidden")) {
    showError(t.errorNoMood);
  }

  if (!resultsSection.classList.contains("hidden") && savedMood) {
    showResults(getFoodsForMood(savedMood));
  }

  try {
    localStorage.setItem("mfp-lang", lang);
  } catch (e) {
    // localStorage not available — ignore
  }
}

function showError(message) {
  errorEl.textContent = message;
  errorEl.classList.remove("hidden");
}

function hideError() {
  errorEl.classList.add("hidden");
}

function buildFoodCard(food, index) {
  const card = document.createElement("article");
  card.className = "food-card";
  card.style.animationDelay = index * 0.1 + "s";

  card.innerHTML =
    '<span class="food-card-number">' + (index + 1) + "</span>" +
    '<div class="food-card-emoji">' + food.emoji + "</div>" +
    "<h3 class=\"food-card-name\">" + food.name + "</h3>" +
    '<p class="food-card-description">' + food.description + "</p>" +
    '<p class="food-card-fun">' + food.funMessage + "</p>";

  return card;
}

function showResults(foods) {
  foodCardsContainer.innerHTML = "";

  foods.forEach(function (food, index) {
    foodCardsContainer.appendChild(buildFoodCard(food, index));
  });

  resultsSection.classList.remove("hidden");
}

function hideResults() {
  resultsSection.classList.add("hidden");
  foodCardsContainer.innerHTML = "";
}

function initApp() {
  moodSelect = document.getElementById("mood-select");
  recommendBtn = document.getElementById("recommend-btn");
  resultsSection = document.getElementById("results-section");
  foodCardsContainer = document.getElementById("food-cards");
  pickAgainBtn = document.getElementById("pick-again-btn");

  const langToggle = document.querySelector(".lang-toggle");

  if (!moodSelect || !recommendBtn || !resultsSection || !foodCardsContainer || !pickAgainBtn || !langToggle) {
    return;
  }

  errorEl = document.getElementById("error-message");
  if (!errorEl) {
    errorEl = document.createElement("p");
    errorEl.id = "error-message";
    errorEl.className = "error-message hidden";
    recommendBtn.insertAdjacentElement("afterend", errorEl);
  }

  langToggle.addEventListener("click", function (event) {
    const btn = event.target.closest(".lang-btn");
    if (!btn) {
      return;
    }

    const lang = btn.getAttribute("data-lang");
    if (lang === "en" || lang === "my") {
      setLanguage(lang);
    }
  });

  recommendBtn.addEventListener("click", function () {
    const selectedMood = moodSelect.value;

    if (!selectedMood) {
      hideResults();
      showError(translations[currentLang].errorNoMood);
      return;
    }

    hideError();
    showResults(getFoodsForMood(selectedMood));
  });

  pickAgainBtn.addEventListener("click", function () {
    hideResults();
    hideError();
    moodSelect.value = "";
  });

  let savedLang = "en";
  try {
    const stored = localStorage.getItem("mfp-lang");
    if (stored === "en" || stored === "my") {
      savedLang = stored;
    }
  } catch (e) {
    // ignore
  }
  setLanguage(savedLang);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}
