const btn = document.querySelector(".talk");
const content = document.querySelector(".content");
let model;



async function speak(text, lang = "en-US") {
  const text_speak = new SpeechSynthesisUtterance(text);
  text_speak.rate = 1;
  text_speak.volume = 1;
  text_speak.pitch = 1.8;
  text_speak.lang = lang;
  window.speechSynthesis.speak(text_speak);
}

window.speechSynthesis.onvoiceschanged = function () {
  voice = window.speechSynthesis.getVoices();
};

async function wishMe(lang = "en-US") {
  const day = new Date();
  const hour = day.getHours();

  let greeting;
  if (hour >= 0 && hour < 12) {
    greeting =
      lang === "en-US"
        ? "Good Morning Boss..."
        : lang === "hi-IN"
        ? "सुप्रभात बॉस..."
        : "శుభోదయం బాస్...";
  } else if (hour >= 12 && hour < 17) {
    greeting =
      lang === "en-US"
        ? "Good Afternoon Master..."
        : lang === "hi-IN"
        ? "शुभ अपराह्न मास्टर..."
        : "శుభ మధ్యాహ్నం మాస్టర్...";
  } else {
    greeting =
      lang === "en-US"
        ? "Good Evening Sir..."
        : lang === "hi-IN"
        ? "शुभ संध्या सर..."
        : "శుభ సాయంత్రం సార్...";
  }
  await speak(greeting, lang);
}

window.addEventListener("load", () => {
  speak("Initializing ADITYA...");
  wishMe();
  loadModel();
});

const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.interimResults = true;

const wakeWordRecognition = new SpeechRecognition();
wakeWordRecognition.interimResults = true;
wakeWordRecognition.continuous = true;

recognition.onresult = async (event) => {
  const currentIndex = event.resultIndex;
  const transcript = event.results[currentIndex][0].transcript;
  content.textContent = transcript;
  await takeCommand(transcript.toLowerCase());
  wakeWordRecognition.start();
};

wakeWordRecognition.onresult = (event) => {
  const currentIndex = event.resultIndex;
  const transcript = event.results[currentIndex][0].transcript.toLowerCase();

  if (transcript.includes("hey aditya")) {
    wakeWordRecognition.stop();
    speak("Yes, how can I help you?");
    recognition.start();
  }
};

btn.addEventListener("click", () => {
  speak("Welcome to Aditya's personal assistant");
  content.textContent = "Listening...";
  wakeWordRecognition.start();
});


  const data = await response.json();
  return data.reply;


async function detectLanguage(text) {
  const langCode = franc(text);
  const langMap = {
    eng: "en-US",
    hin: "hi-IN",
    tel: "te-IN",
  };
  return langMap[langCode] || "en-US";
}

async function takeCommand(message) {
  const detectedLanguage = await detectLanguage(message);

  const responses = {
    hey: {
      "en-US":
        "Nice to speak with you! I am ADITYA, your virtual assistant. How can I help you?",
      "hi-IN":
        "आपसे बात करके अच्छा लगा! मैं ADITYA, आपका वर्चुअल असिस्टेंट हूँ। मैं आपकी कैसे मदद कर सकता हूँ?",
      "te-IN":
        "మీతో మాట్లాడటం ఆనందంగా ఉంది! నేను ADITYA, మీ వర్చువల్ అసిస్టెంట్. నేను మీకు ఎలా సహాయం చేయగలను?",
    },
    "how are you": {
      "en-US": "I am fine, thanks for asking. What about you?",
      "hi-IN": "मैं ठीक हूँ, पूछने के लिए धन्यवाद। और आप?",
      "te-IN": "నేను బాగున్నాను, అడిగినందుకు ధన్యవాదాలు. మీరు?",
    },
    "i love you": {
      "en-US": "Go to hell!",
      "hi-IN": "नरक में जाओ!",
      "te-IN": "నరకానికి వెళ్లు!",
    },
    "who is virat kohli": {
      "en-US": "Virat Kohli is the king of cricket.",
      "hi-IN": "विराट कोहली क्रिकेट के राजा हैं।",
      "te-IN": "విరాట్ కోహ్లీ క్రికెట్ యొక్క రాజు.",
    },
    "who is king": {
      "en-US": "Virat Kohli is the king of cricket.",
      "hi-IN": "विराट कोहली क्रिकेट के राजा हैं।",
      "te-IN": "విరాట్ కోహ్లీ క్రికెట్ యొక్క రాజు.",
    },
    "open spotify": {
      "en-US": "Opening Spotify",
      "hi-IN": "स्पॉटिफाई खोल रहा हूँ",
      "te-IN": "స్పాటిఫై తెరవడం",
    },
    "open google": {
      window.open("https://www.google.com", "_blank");
      "en-US": "Opening Google...",
      "hi-IN": "गूगल खोल रहा हूँ...",
      "te-IN": "గూగుల్ తెరవడం...",
    },
    "open youtube": {
      "en-US": "Opening YouTube...",
      "hi-IN": "यूट्यूब खोल रहा हूँ...",
      "te-IN": "యూట్యూబ్ తెరవడం...",
    },
    "open whatsapp": {
      "en-US": "Opening WhatsApp...",
      "hi-IN": "व्हाट्सएप खोल रहा हूँ...",
      "te-IN": "వాట్సాప్ తెరవడం...",
    },
    "open ibomma": {
      "en-US": "Opening Ibomma",
      "hi-IN": "इबोम्मा खोल रहा हूँ",
      "te-IN": "ఇబోమ్మా తెరవడం",
    },
    "tell me the time": {
      "en-US": `The current time is ${new Date().toLocaleString(undefined, {
        hour: "numeric",
        minute: "numeric",
      })}`,
      "hi-IN": `वर्तमान समय है ${new Date().toLocaleString("hi-IN", {
        hour: "numeric",
        minute: "numeric",
      })}`,
      "te-IN": `ప్రస్తుత సమయం ${new Date().toLocaleString("te-IN", {
        hour: "numeric",
        minute: "numeric",
      })}`,
    },
    "tell me the date": {
      "en-US": `Today's date is ${new Date().toLocaleString(undefined, {
        month: "short",
        day: "numeric",
      })}`,
      "hi-IN": `आज की तारीख है ${new Date().toLocaleString("hi-IN", {
        month: "short",
        day: "numeric",
      })}`,
      "te-IN": `ఈ రోజు తేదీ ${new Date().toLocaleString("te-IN", {
        month: "short",
        day: "numeric",
      })}`,
    },
    calculator: {
      "en-US": "Opening Calculator",
      "hi-IN": "कैलकुलेटर खोल रहा हूँ",
      "te-IN": "క్యాలిక్యులేటర్ తెరవడం",
    },
    "wish me": {
      "en-US": await wishMe(selectedLanguage),
      "hi-IN": await wishMe(selectedLanguage),
      "te-IN": await wishMe(selectedLanguage),
    },
  };

  for (let key in responses) {
    if (message.includes(key)) {
      if (key === "wish me") {
        break;
      }
      const response = responses[key][selectedLanguage];
      await speak(response, selectedLanguage);
      return;
    }
  }

  const fallbackResponse = {
    "en-US": "I didn't understand that. Can you please repeat?",
    "hi-IN": "मैंने वह समझा नहीं। क्या आप कृपया दोहरा सकते हैं?",
    "te-IN": "నేను అర్థం చేసుకోలేకపోయాను. దయచేసి మళ్లీ చెప్పగలరా?",

  };

  // Use TensorFlow.js model for sentiment analysis
  if (model) {
    const sentiment = await analyzeSentiment(message);
    console.log(`Sentiment score: ${sentiment}`);
    if (sentiment > 0.5) {
      speak("You seem to be in a good mood!", detectedLanguage);
    } else if (sentiment < 0.5) {
      speak("You seem to be in a bad mood.", detectedLanguage);
    }
  }

  for (let key in responses) {
    if (message.includes(key)) {
      const response = responses[key][detectedLanguage];
      await speak(response, detectedLanguage);
      return;
    }
  }

  const fallbackResponse = {
    "en-US": "I didn't understand that. Can you please repeat?",
    "hi-IN": "मैंने वह समझा नहीं। क्या आप कृपया दोहरा सकते हैं?",
    "te-IN": "నేను అర్థం చేసుకోలేకపోయాను. దయచేసి మళ్లీ చెప్పగలరా?",
  };

  await speak(fallbackResponse[detectedLanguage], detectedLanguage);
}

