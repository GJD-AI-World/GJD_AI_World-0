/**
 * Voice Agent & Speech Synthesizer - GJD_AI_World Portfolio
 * Profile: 20-Year-Old Young Indian Male Voice
 * Languages: English (Indian Accent), Telugu (తెలుగు), Hindi (हिन्दी)
 * Narrates his journey from ITI Fitter roots to becoming a Forward Deployed Engineer & Tech Expert.
 */

(function () {
  'use strict';

  const speeches = {
    en: {
      langCode: 'en-IN',
      label: 'Indian English (20yo Male)',
      title: '20-Year-Old Indian Male Voice · English',
      text: "Hello everyone! Welcome to GJD AI World. I am Gaddangi Jaman Dora, 25 years old, from Paderu, Visakhapatnam, Andhra Pradesh. I started my path without a computer science background, earning a 91.3% distinction in my ITI Fitter trade. But I made a bold choice to step into technology and work hard every day to become an elite tech expert. Today, as a proud Forward Deployed Engineer learner at Aarohan Institution, Pedabayalu Campus, with Fynity Innovation, I have built real-world solutions like the YTC Students Attendence portal and the Aarogya Drishti healthcare initiative. Using Python, Django, SQL, and data analytics, I am engineering tools that empower real people. Thank you for visiting my journey!"
    },
    te: {
      langCode: 'te-IN',
      label: 'తెలుగు (Telugu - 20yo Male)',
      title: 'యువ భారతీయుడి వాయిస్ · తెలుగు',
      text: "నమస్కారం! జి.జె.డి ఏ.ఐ వరల్డ్ కి స్వాగతం! నా పేరు గడ్డంకి జమన్ దొర. నేను పాడేరు, విశాఖపట్నం, ఆంధ్రప్రదేశ్‌కు చెందినవాడిని. నేను సాంప్రదాయ సాఫ్ట్‌వేర్ లేదా కంప్యూటర్ సైన్స్ నేపథ్యం నుండి రాలేదు — నా విద్య ఐ.టి.ఐ ఫిట్టర్ ట్రేడ్‌తో ప్రారంభమైంది, అందులో 91.3 శాతం డిస్టింక్షన్‌తో ఉత్తీర్ణుడినయ్యాను. కానీ టెక్నాలజీ వైపు అడుగులు వేసి, భవిష్యత్తులో ఒక అత్యున్నత టెక్ ఎక్స్‌పర్ట్‌గా ఎదగాలనేది నా దృఢ సంకల్పం. ప్రస్తుతం ఆరోహన్ ఇన్స్టిట్యూషన్, పెదబయలు క్యాంపస్‌లో ఫైనిటీ ఇన్నోవేషన్ భాగస్వామ్యంతో ఫార్వర్డ్ డిప్లాయ్డ్ ఇంజనీర్‌గా శిక్షణ పొందుతున్నాను. వై.టి.సి స్టూడెంట్స్ అటెండెన్స్ పోర్టల్ మరియు గ్రామీణ ఆరోగ్య దృష్టి ప్రాజెక్ట్‌లను అభివృద్ధి చేశాను. డేటా అనలిటిక్స్, పైథాన్, జాంగో ద్వారా మన సమాజానికి నిజమైన పరిష్కారాలు అందించడమే నా లక్ష్యం. ధన్యవాదాలు!"
    },
    hi: {
      langCode: 'hi-IN',
      label: 'हिन्दी (Hindi - 20yo Male)',
      title: 'युवा भारतीय पुरुष आवाज · हिन्दी',
      text: "नमस्ते! जीजेडी एआई वर्ल्ड में आपका हार्दिक स्वागत है। मेरा नाम गड्डंगी जमन डोरा है, और मैं पाडेरु, विशाखापट्टनम, आंध्र प्रदेश से हूँ। मेरा बैकग्राउंड कोई पारंपरिक कंप्यूटर साइंस का नहीं था — मैंने आईटीआई फिटर ट्रेड में 91.3 प्रतिशत डिस्टिंक्शन के साथ शुरुआत की थी। लेकिन तकनीक के प्रति मेरी लगन ने मुझे एक नई राह दिखाई, और मेरा सपना भविष्य में एक बेहतरीन टेक एक्सपर्ट बनने का है। आज मैं आरोहण इंस्टिट्यूशन, पेदाबयालु कैंपस में फायनिटी इनोवेशन के साथ फॉरवर्ड डिप्लॉयड इंजीनियर के रूप में सीख रहा हूँ। मैंने वाईटीसी स्टूडेंट्स अटेंडेंस और आरोग्य दृष्टि जैसे प्रैक्टिकल प्रोजेक्ट्स बनाए हैं। डेटा एनालिटिक्स, पायथन, जैंगो और आधुनिक वेब तकनीक से समाज के लिए उपयोगी समाधान बनाना ही मेरा ध्येय है। धन्यवाद!"
    }
  };

  let currentLang = 'en';
  let isSpeaking = false;
  let synth = window.speechSynthesis;
  let currentUtterance = null;
  let availableVoices = [];

  function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    availableVoices = synth.getVoices();
  }

  // Pick specifically a young Indian male voice profile
  function findIndianMaleVoice(langCode) {
    if (!availableVoices || availableVoices.length === 0) {
      loadVoices();
    }

    const shortLang = langCode.split('-')[0].toLowerCase();

    // 1. Check for explicit male Indian voices by name keywords
    const maleNames = ['ravi', 'madhav', 'hemant', 'pradeep', 'kiran', 'male', 'man', 'david', 'mark'];
    const femaleNames = ['heera', 'swara', 'kalpana', 'neerja', 'zira', 'female', 'woman'];

    // Try finding exact language match that is male
    const exactLangVoices = availableVoices.filter(v => v.lang.toLowerCase().startsWith(shortLang) || v.lang.toLowerCase().includes('in'));

    for (const v of exactLangVoices) {
      const vName = v.name.toLowerCase();
      const isFemale = femaleNames.some(f => vName.includes(f));
      const isMale = maleNames.some(m => vName.includes(m));
      if (isMale && !isFemale) {
        return v;
      }
    }

    // Try any Indian voice that is not female
    for (const v of exactLangVoices) {
      const vName = v.name.toLowerCase();
      const isFemale = femaleNames.some(f => vName.includes(f));
      if (!isFemale) {
        return v;
      }
    }

    // Fallback to first available matching language
    return exactLangVoices[0] || availableVoices[0] || null;
  }

  function initVoiceAgent() {
    const speakerBtn = document.getElementById('voice-speaker-btn');
    const langSelect = document.getElementById('voice-lang-select');
    const stopBtn = document.getElementById('voice-stop-btn');
    const captionBanner = document.getElementById('voice-caption-banner');
    const captionText = document.getElementById('voice-caption-text');
    const captionTitle = document.getElementById('voice-caption-title');

    loadVoices();
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    if (!speakerBtn) return;

    if (langSelect) {
      langSelect.addEventListener('change', (e) => {
        currentLang = e.target.value;
        if (isSpeaking) {
          stopSpeaking();
          startSpeaking();
        }
      });
    }

    speakerBtn.addEventListener('click', () => {
      if (isSpeaking) {
        stopSpeaking();
      } else {
        startSpeaking();
      }
    });

    if (stopBtn) {
      stopBtn.addEventListener('click', stopSpeaking);
    }

    function startSpeaking() {
      if (!('speechSynthesis' in window)) {
        alert("Your browser does not support Speech Synthesis. Please try Google Chrome, Microsoft Edge, or a modern browser.");
        return;
      }

      synth.cancel();
      const data = speeches[currentLang] || speeches.en;

      currentUtterance = new SpeechSynthesisUtterance(data.text);
      currentUtterance.lang = data.langCode;

      // 20-Year-Old Indian Male voice tuning:
      // Pitch slightly elevated (1.14) gives youthful, energetic, clear vocal register
      currentUtterance.pitch = 1.14;
      // Confident, energetic cadence
      currentUtterance.rate = currentLang === 'te' ? 0.94 : 1.02;
      currentUtterance.volume = 1.0;

      const matchedVoice = findIndianMaleVoice(data.langCode);
      if (matchedVoice) {
        currentUtterance.voice = matchedVoice;
      }

      isSpeaking = true;
      speakerBtn.classList.add('speaking');
      if (captionBanner) {
        captionBanner.classList.add('visible');
        if (captionTitle) captionTitle.textContent = `${data.title} [Pitch: 1.14 · Young Indian Male]`;
        if (captionText) captionText.textContent = `"${data.text}"`;
      }

      currentUtterance.onend = () => {
        stopSpeaking();
      };

      currentUtterance.onerror = () => {
        stopSpeaking();
      };

      synth.speak(currentUtterance);
    }

    function stopSpeaking() {
      if (synth) synth.cancel();
      isSpeaking = false;
      if (speakerBtn) speakerBtn.classList.remove('speaking');
      if (captionBanner) captionBanner.classList.remove('visible');
    }
  }

  document.addEventListener('DOMContentLoaded', initVoiceAgent);
  if (document.readyState !== 'loading') initVoiceAgent();
})();
