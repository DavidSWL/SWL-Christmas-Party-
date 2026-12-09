// ============================================================
//  SWL Superlatives — settings you can edit
// ============================================================
window.SWL_CONFIG = {

  // 1) Paste your Firebase web app settings here (from Firebase > Project settings > Your apps).
  //    While this is null, the site runs in DEMO mode: it works across tabs on one computer only.
  firebase: {
  apiKey: "AIzaSyBWNrrnNz7AdS_gJuDsaVPC_3yWTvXxzLk",
  authDomain: "swl-party.firebaseapp.com",
  databaseURL: "https://swl-party-default-rtdb.firebaseio.com",
  projectId: "swl-party",
  storageBucket: "swl-party.firebasestorage.app",
  messagingSenderId: "1094602848157",
  appId: "1:1094602848157:web:5e39a0333f1fc8b5c3e174"
};,

  // 2) PIN for the host controls page (host.html). Change it before the party.
  hostPin: "1672",

  // 3) Who people can vote for. Add or remove names here.
  names: [
    "Alfredo Rosas", "David Eufracio", "Jacqui Orlandos", "Jessica Nesci-Mendoza", "Kim Thrall", "Luis Espino",
    "Sebastian Gomez", "Ricardo Gonzalez", "Sydney Smith", "Tanya Soto", "Travis Gillespie", "Yocelin Reynoso Prado", 
    "Casey Silva", "Sandy Hansen", "Paul Hansen", "Dan Hansen", "Bryan Hansen", "Todd Shaw", "Jim Cunningham", "Chris Mello", "Jesus Carrillo", "Aunjenin Andino" 
  ],

  // 4) The rounds: [English, Spanish, short label for the host list]
  questions: [
    ["Most likely to know every plant by name", "Más probable que sepa el nombre de cada planta", "Every plant by name"],
    ["Most likely to turn a 5-minute job into a 3-hour project", "Más probable que convierta un trabajo de 5 minutos en un proyecto de 3 horas", "5-min job, 3-hr project"],
    ["Calmest when everything goes wrong", "Más tranquilo(a) cuando todo sale mal", "Calmest when it goes wrong"],
    ["Most likely to talk a client into a whole new design", "Más probable que convenza a un cliente de un diseño completamente nuevo", "Whole new design"],
    ["Most likely to get lost going to a site they’ve been to 100 times", "Más probable que se pierda yendo a un lugar donde ha ido 100 veces", "Lost going to a site"],
    ["Most likely to redo someone’s edging because it’s “not straight enough”", "Más probable que vuelva a orillar el trabajo de otro porque “no quedó derecho”", "Redo the edging"],
    ["Most likely to train the new guy without being asked", "Más probable que entrene a los nuevos sin que nadie se lo pida", "Train the new guy"],
    ["Most likely to criticize every landscape they drive past", "Más probable que critique cada jardín por el que pasa manejando", "Critique every landscape"],
    ["Most likely to say “I’m 5 minutes away” and show up in 30 mins", "Más probable que diga “ya voy, estoy a 5 minutos” y llegue en 30 minutos", "“5 minutes away”"],
    ["Most likely to give a long answer to a simple yes or no question", "Más probable que dé una respuesta larga a una pregunta simple de sí o no", "Long answer to yes/no"],
    ["Most likely to be in HR’s office", "Más probable que esté en la oficina de Recursos Humanos", "In HR’s office"],
    ["Most likely to eat anything left out in the office", "Más probable que se coma cualquier cosa que quede en la oficina", "Eats anything in the office"]
  ],

  grandPrize: "The Golden Shovels"
};
