// src/lib/speech.js

export function speakExplanation(text) {
  if (!window.speechSynthesis) {
    console.warn("Text-to-speech not supported in this browser.");
    return;
  }

  const synth = window.speechSynthesis;

  // Cancel any ongoing speech
  if (synth.speaking) {
    synth.cancel();
  }

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = 0.95; // Slightly slower, calm pace
  utterance.pitch = 1.0; // Natural pitch

  // Voice selection strategy
  const setVoice = () => {
    const voices = synth.getVoices();
    // Prioritize high-quality voices like "Google US English" or "Samantha"
    const preferredVoice = voices.find(v =>
      v.name.includes('Google US English') ||
      v.name.includes('Samantha') ||
      (v.lang === 'en-US' && v.localService === false) // often higher quality
    ) || voices.find(v => v.lang.startsWith('en'));

    if (preferredVoice) {
      utterance.voice = preferredVoice;
    }

    synth.speak(utterance);
  };

  // Chrome loads voices asynchronously
  if (synth.getVoices().length === 0) {
    synth.addEventListener('voiceschanged', setVoice, { once: true });
  } else {
    setVoice();
  }
}
