const boozeSlider = document.getElementById("booze");
const lateSlider = document.getElementById("late");
const messinessSlider = document.getElementById("messiness");
const musicSlider = document.getElementById("music");
const danceSlider = document.getElementById("dance");

const boozeValue = document.getElementById("boozeValue");
const lateValue = document.getElementById("lateValue");
const messinessValue = document.getElementById("messinessValue");
const musicValue = document.getElementById("musicValue");
const danceValue = document.getElementById("danceValue");

const boozeDescription = document.getElementById("boozeDescription");
const lateDescription = document.getElementById("lateDescription");
const messinessDescription = document.getElementById("messinessDescription");
const musicDescription = document.getElementById("musicDescription");
const danceDescription = document.getElementById("danceDescription");

const boozeWords = {
  1: "Essentially sober",
  2: "A polite glass of wine",
  3: "A couple of drinks",
  4: "Socially lubricated",
  5: "Tipsy",
  6: "Noticeably boozy",
  7: "Shots are appearing",
  8: "Questionable decisions",
  9: "Memory gaps likely",
  10: "Utter carnage"
};

const lateWords = {
  1: "Early night",
  2: "Home by nine",
  3: "Still catches the last bus",
  4: "Up a bit later than planned",
  5: "Midnight-ish",
  6: "Officially late",
  7: "Someone checks the time in disbelief",
  8: "Why are we still awake?",
  9: "Birds are starting to sing",
  10: "The party never ends"
};

const messinessWords = {
    1: "Neat freaks welcome",
    2: "Some spills",
    3: "Light clutter",
    4: "Mess developing",
    5: "Moderate chaos",
    6: "People stepping over things",
    7: "Full-on mess",
    8: "Party destruction zone",
    9: "Absolute chaos",
    10: "Epic chaos"
  };
  
  const musicWords = {
    1: "Whispers",
    2: "Background music",
    3: "Noticeable",
    4: "Clearly audible",
    5: "Party volume",
    6: "Loud",
    7: "Really loud",
    8: "Very loud",
    9: "Almost deafening",
    10: "Ear-splitting"
  };
  
  const danceWords = {
    1: "Couch potatoes",
    2: "Foot tapping",
    3: "Some swaying",
    4: "Small dance moves",
    5: "Active dancing",
    6: "Everyone dancing",
    7: "Wild moves",
    8: "Chaotic dancing",
    9: "Insane dancing",
    10: "Dance till dawn"
  };

function updateBooze() {
  const value = boozeSlider.value;
  boozeValue.textContent = value;
  boozeDescription.textContent = boozeWords[value];
}

function updateLate() {
  const value = lateSlider.value;
  lateValue.textContent = value;
  lateDescription.textContent = lateWords[value];
}

function updateMessiness() {
    const value = messinessSlider.value;
    messinessValue.textContent = value;
    messinessDescription.textContent = messinessWords[value];
  }
  
  function updateMusic() {
    const value = musicSlider.value;
    musicValue.textContent = value;
    musicDescription.textContent = musicWords[value];
  }
  
  function updateDance() {
    const value = danceSlider.value;
    danceValue.textContent = value;
    danceDescription.textContent = danceWords[value];
  }



boozeSlider.addEventListener("input", updateBooze);
lateSlider.addEventListener("input", updateLate);
messinessSlider.addEventListener("input", updateMessiness);
musicSlider.addEventListener("input", updateMusic);
danceSlider.addEventListener("input", updateDance);

// Initialize on page load
updateBooze();
updateLate();
updateMessiness();
updateMusic();
updateDance();

const sliders = [
    { id: "booze", words: boozeWords },
    { id: "late", words: lateWords },
    { id: "messiness", words: messinessWords },
    { id: "music", words: musicWords },
    { id: "dance", words: danceWords }
  ];
  
  // Map slider elements and output elements
  sliders.forEach(slider => {
    slider.element = document.getElementById(slider.id);
    slider.valueEl = document.getElementById(slider.id + "Value");
    slider.descEl = document.getElementById(slider.id + "Description");
  
    slider.update = function() {
      const value = this.element.value;
      this.valueEl.textContent = value;
      this.descEl.textContent = this.words[value];
      updateURL();
    };
  
    slider.element.addEventListener("input", () => slider.update());
  });
  
  // ======= Initialize sliders from URL if present =======
  function loadFromURL() {
    const params = new URLSearchParams(window.location.search);
    sliders.forEach(slider => {
      if (params.has(slider.id)) {
        slider.element.value = params.get(slider.id);
      }
      slider.update();
    });
  }
  
  // ======= Update URL without reloading =======
  function updateURL() {
    const params = new URLSearchParams();
    sliders.forEach(slider => {
      params.set(slider.id, slider.element.value);
    });
    const newURL = window.location.pathname + "?" + params.toString();
    window.history.replaceState(null, "", newURL);
  }
  
  // ======= Initialize =======
  loadFromURL();