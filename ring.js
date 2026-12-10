(()=>{
  const nativeSpeak=window.speechSynthesis?.speak?.bind(window.speechSynthesis);
  let audioContext=null;
  function ringBeforeAnswer(){
    try{
      const Ctx=window.AudioContext||window.webkitAudioContext;
      if(!Ctx)return;
      audioContext=new Ctx();
      audioContext.resume();
      const start=audioContext.currentTime;
      // Standard French ringback cadence: 1.5 s tone, 3.5 s pause, twice.
      for(const offset of [0,5]){
        const tone=audioContext.createOscillator(),gain=audioContext.createGain();
        tone.type='sine';tone.frequency.value=440;gain.gain.setValueAtTime(.0001,start+offset);gain.gain.exponentialRampToValueAtTime(.085,start+offset+.04);gain.gain.setValueAtTime(.085,start+offset+1.43);gain.gain.exponentialRampToValueAtTime(.0001,start+offset+1.5);tone.connect(gain);gain.connect(audioContext.destination);tone.start(start+offset);tone.stop(start+offset+1.52);
      }
      setTimeout(()=>{if(audioContext){audioContext.close().catch(()=>{});audioContext=null}},7000);
    }catch{}
  }
  if(nativeSpeak){
    window.speechSynthesis.speak=function(utterance){
      if(/^Connexion\s+établie/i.test(utterance.text.trim())){
        ringBeforeAnswer();
        // Two normal ringback bursts (1.5 s tone + 3.5 s silence), then answer.
        setTimeout(()=>utterance.onend?.(),6500);
        return;
      }
      nativeSpeak(utterance);
    };
  }
  document.getElementById('callButton')?.addEventListener('click',()=>{
    const caller=document.getElementById('callerInput')?.value||'Prediction';
    const number=document.getElementById('numberInput')?.value||'06 23 67 93 48';
    document.getElementById('overlayCaller').textContent=caller;
    let label=document.getElementById('overlayNumber');
    if(!label){label=document.createElement('div');label.id='overlayNumber';label.className='overlay-number';document.getElementById('overlayCaller').after(label)}
    label.innerHTML=`Mobile <strong>${number}</strong>`;
  });
  const content=document.querySelector('.calling-content');
  if(content){
    const actions=document.querySelector('.call-actions');
    if(actions){
      const keypad=document.createElement('button');keypad.id='callKeypadButton';keypad.className='action-circle';keypad.innerHTML='⠿<small>Clavier</small>';
      const more=document.createElement('button');more.id='callMoreButton';more.className='action-circle';more.innerHTML='⋮<small>Plus</small>';
      actions.prepend(keypad);actions.append(more);
      keypad.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6" cy="5" r="1.7"/><circle cx="12" cy="5" r="1.7"/><circle cx="18" cy="5" r="1.7"/><circle cx="6" cy="11" r="1.7"/><circle cx="12" cy="11" r="1.7"/><circle cx="18" cy="11" r="1.7"/><circle cx="6" cy="17" r="1.7"/><circle cx="12" cy="17" r="1.7"/><circle cx="18" cy="17" r="1.7"/><circle cx="12" cy="21" r="1.4"/></svg><small>Clavier</small>';
      more.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.7"/><circle cx="12" cy="12" r="1.7"/><circle cx="12" cy="19" r="1.7"/></svg><small>Plus</small>';
      keypad.addEventListener('click',()=>keypad.classList.toggle('on'));
      more.addEventListener('click',()=>more.classList.toggle('on'));
    }
  }
  const callerInput=document.getElementById('callerInput');
  const mic=document.getElementById('micButton'),speaker=document.getElementById('speakerButton'),hangup=document.querySelector('#hangupButton span');
  if(mic)mic.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3Zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.93V21h2v-3.07A7 7 0 0 0 19 11Z"/></svg><small>Couper<br>micro</small>';
  if(speaker)speaker.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l5 4V5L7 9H3Zm12.5 3a3.5 3.5 0 0 0-2-3.16v6.32a3.5 3.5 0 0 0 2-3.16Zm-2-8v2.06a6.5 6.5 0 0 1 0 11.88V20a8.5 8.5 0 0 0 0-16Z"/></svg><small>Haut-parleur</small>';
  if(hangup)hangup.textContent='☎';
  const avatar=document.querySelector('.suggestion .avatar');
  if(avatar)avatar.textContent='P';const video=document.getElementById('videoCallButton');video?.addEventListener('click',()=>video.classList.toggle('on'));
  if(callerInput&&callerInput.value==='Le Correspondant'){callerInput.value='Prediction';callerInput.dispatchEvent(new Event('input'))}
  const numberInput=document.getElementById('numberInput');
  if(numberInput&&numberInput.value==='+33 9 74 59 20 26'){numberInput.value='06 23 67 93 48';numberInput.dispatchEvent(new Event('input'))}
  const predictionContact=document.querySelector('#suggestions .suggestion');
  if(predictionContact){
    predictionContact.setAttribute('role','button');predictionContact.setAttribute('tabindex','0');predictionContact.setAttribute('aria-label','Appeler Prediction');
    const dial=()=>document.getElementById('callButton')?.click();
    predictionContact.addEventListener('click',dial);
    predictionContact.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();dial()}});
  }
  const searchContact=document.getElementById('predictionSearchResult');
  if(searchContact){
    searchContact.setAttribute('role','button');searchContact.setAttribute('tabindex','0');searchContact.setAttribute('aria-label','Appeler Prediction');
    const dial=()=>document.getElementById('callButton')?.click();
    searchContact.addEventListener('click',dial);
    searchContact.addEventListener('keydown',event=>{if(event.key==='Enter'||event.key===' '){event.preventDefault();dial()}});
  }
})();
