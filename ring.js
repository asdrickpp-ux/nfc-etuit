(()=>{'use strict';
  const synth=window.speechSynthesis;
  if(!synth||typeof synth.speak!=='function')return;
  const nativeSpeak=synth.speak.bind(synth),handled=new WeakSet();
  function playRingback(){try{const Ctx=window.AudioContext||window.webkitAudioContext;if(!Ctx)return;const ctx=new Ctx();ctx.resume();const start=ctx.currentTime;for(const offset of [0,5]){const tone=ctx.createOscillator(),gain=ctx.createGain();tone.type='sine';tone.frequency.value=440;gain.gain.setValueAtTime(.0001,start+offset);gain.gain.exponentialRampToValueAtTime(.085,start+offset+.04);gain.gain.setValueAtTime(.085,start+offset+1.43);gain.gain.exponentialRampToValueAtTime(.0001,start+offset+1.5);tone.connect(gain);gain.connect(ctx.destination);tone.start(start+offset);tone.stop(start+offset+1.52)}setTimeout(()=>ctx.close().catch(()=>{}),7000)}catch{}}
  synth.speak=function(utterance){if(utterance&&/^Connexion\s+établie/i.test(String(utterance.text||'').trim())&&!handled.has(utterance)){handled.add(utterance);playRingback();setTimeout(()=>utterance.onend?.(),6500);return}nativeSpeak(utterance)};
})();
