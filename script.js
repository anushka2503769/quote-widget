const quotesCollection = [
  { text: "Someone will remember us, I say, even in another time.", author: "Sappho" },
  { text: "I am no longer accepting the things I cannot change. I am changing the things I cannot accept.", author: "Angela Davis" },
  { text: "The master's tools will never dismantle the master's house.", author: "Audre Lorde" },
  { text: "There is no barrier, no lock, no bolt that you can set upon the freedom of my mind.", author: "Virginia Woolf" },
  { text: "Beware; for I am fearless, and therefore powerful.", author: "Mary Shelley" },
  { text: "I change myself, I change the world.", author: "Gloria E. Anzaldúa" },
  { text: "Caring for myself is not self-indulgence, it is self-preservation, and that is an act of political warfare.", author: "Audre Lorde" },
  { text: "Freedom is not a state; it is an act. It is not some enchanted garden on a distant plateau... Freedom is the continuous action we take.", author: "Angela Davis" },
  { text: "Revolution is not a one-time event.", author: "Audre Lorde" },
  { text: "I am a revolutionary feminist. I cannot reduce my framework to look only at gender without assessing class, race, and sexuality.", author: "bell hooks" },
  { text: "I want to take a string of ruins and make them into a beautiful, wild, loud song.", author: "Andrea Gibson" },
  { text: "They will say you are too loud, too direct, too angry. Do not let them soften your lightning.", author: "Unknown" },
  { text: "The most common way people give up their power is by thinking they don't have any.", author: "Alice Walker" },
  { text: "Nothing can dim the light which shines from within.", author: "Maya Angelou" },
  { text: "You must learn to stand alone, to listen to your own guide, to be a light unto yourself.", author: "Mary Wollstonecraft" },
  { text: "They thought they could bury us. They didn’t know we were seeds.", author: "Mexican Proverb" },
  { text: "I am the master of my fate, I am the captain of my soul.", author: "W.E.B. Du Bois (quoting Henley)" },
  { text: "Radical simply means 'grasping things at the root.'", author: "Angela Davis" },
  { text: "We are the daughters of all the witches you could not burn.", author: "Tish Thawer" },
  { text: "Do not live to fulfill historical expectations. Break them instead.", author: "Unknown" },
  { text: "To love ourselves in a capitalist world that profits off our self-doubt is an outright rebellion.", author: "Malaika Kebede" },
  { text: "I am an artist, a woman, and a radical. My creation is an act of defiance.", author: "After Artemisia Gentileschi" },
  { text: "My heart is a fierce and ancient country, and it will not be ruled by kings.", author: "Poetic Adaptation" },
  { text: "Queer is not about who you sleep with... it is about an entire way of seeing, resisting, and recreating the world.", author: "bell hooks" },
  { text: "To be free is not merely to cast off one's chains, but to live in a way that respects and enhances the freedom of others.", author: "Nelson Mandela" },
  { text: "I want creation to be a wildfire, not a neatly manicured hedge.", author: "Mary Oliver adaptation" },
  { text: "Speak your truth even if your voice shakes.", author: "Maggie Kuhn" },
  { text: "History is not a line. It is a tapestry, and we hold the golden threads to re-weave it.", author: "Unknown" },
  { text: "You do not have to be good. You only have to let the soft animal of your body love what it loves.", author: "Mary Oliver" },
  { text: "We have a right to the beauty of the earth, to art, to rest, and to radical joy.", author: "Bread and Roses Movement" },
  { text: "I am too fragile for this system, but too fierce to let it break me.", author: "Unknown" },
  { text: "If I cannot dance, it is not my revolution.", author: "Emma Goldman" },
  { text: "No one is free until we are all free.", author: "Fannie Lou Hamer" },
  { text: "I want to live my life so that my history cannot be written without mentioning my love.", author: "Unknown Queer Diarist" },
  { text: "They slice our wings and then mock us for not knowing how to fly. Spread them anyway.", author: "Feminist Manifesto" },
  { text: "Let us make our hearts a sanctuary for the dreamers and a fortress against the oppressors.", author: "Unknown" },
  { text: "We must speak our grief, our rage, and our desire, for silence will not save us.", author: "Audre Lorde" },
  { text: "I am my own muse. I am the subject I know best.", author: "Frida Kahlo" },
  { text: "The radical imagination is our greatest shield. Dream of a better world until it exists.", author: "Walidah Imarisha" },
  { text: "Justice is what love looks like in public.", author: "Cornel West" },
  { text: "We deserve poetry, we deserve paintings, we deserve liberation, and we deserve bread.", author: "Leftist Manifesto" },
  { text: "The world is beautiful outside of the castles they built to trap us.", author: "Renaissance Adaptation" },
  { text: "Our existence is our resistance.", author: "Queer Liberation Slogan" },
  { text: "To find beauty in the margins is a gift only the revolutionary possesses.", author: "Unknown" },
  { text: "I hold a universe inside my ribcage, and no empire can conquer it.", author: "Poetic Fragment" },
  { text: "We are fighting for a world where love is not a luxury, and freedom is not a privilege.", author: "Unknown" },
  { text: "The stars do not ask permission to shine, and neither should you.", author: "Unknown" },
  { text: "May my hands remain soft enough to build community, but strong enough to break iron doors.", author: "Unknown" },
  { text: "We are making a new world out of the clay of the old one.", author: "Labor Movement Slogan" },
  { text: "I am fierce, I am soft, I am collective, I am free.", author: "Feminist Affirmation" }
];

function displayRandomQuote() {
  const quoteTextEl = document.getElementById('quote-text');
  const quoteAuthorEl = document.getElementById('quote-author');
  
  if (quotesCollection.length === 0) return;
  
  // Select a random index from the array
  const randomIndex = Math.floor(Math.random() * quotesCollection.length);
  const selectedQuote = quotesCollection[randomIndex];
  
  // Format with classical quotation marks
  quoteTextEl.textContent = `“${selectedQuote.text}”`;
  quoteAuthorEl.textContent = `— ${selectedQuote.author}`;
}

// --- ENSURE INSTANT COMPATIBILITY WITH NOTION'S CANVAS LAYER ---
(function() {
  function matchNotionTheme() {
    try {
      const isDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
      // Forces page background matching to eliminate white flicker bars
      document.body.style.background = isDark ? '#191919' : 'transparent';
      document.documentElement.style.background = isDark ? '#191919' : 'transparent';
    } catch(e) {
      document.body.style.background = 'transparent';
    }
  }

  if (window.matchMedia) {
    window.matchMedia('(prefers-color-scheme: dark)').addListener(matchNotionTheme);
  }
  matchNotionTheme();
})();

// Display quote on startup
displayRandomQuote();
