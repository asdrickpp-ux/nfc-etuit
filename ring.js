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
      // Three recognizable telephone ring bursts, then the line is answered.
      for(const offset of [0,.92,1.84]){
        const master=audioContext.createGain();master.gain.setValueAtTime(.0001,start+offset);master.gain.exponentialRampToValueAtTime(.075,start+offset+.035);master.gain.setValueAtTime(.075,start+offset+.52);master.gain.exponentialRampToValueAtTime(.0001,start+offset+.68);master.connect(audioContext.destination);
        for(const frequency of [425,440]){const osc=audioContext.createOscillator();osc.type='sine';osc.frequency.value=frequency;osc.connect(master);osc.start(start+offset);osc.stop(start+offset+.7)}
      }
      setTimeout(()=>{if(audioContext){audioContext.close().catch(()=>{});audioContext=null}},3300);
    }catch{}
  }
  if(nativeSpeak){
    window.speechSynthesis.speak=function(utterance){
      if(/^Connexion\s+établie/i.test(utterance.text.trim())){
        ringBeforeAnswer();
        setTimeout(()=>utterance.onend?.(),1700);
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
    label.innerHTML=`${number}<small>France</small>`;
  });
  const content=document.querySelector('.calling-content');
  if(content){
    const status=document.createElement('div');status.className='android-call-status';status.innerHTML='<span id="callStatusTime"></span><span>◖ &nbsp;▮▮ &nbsp; Wi-Fi &nbsp; <b>77</b></span>';content.prepend(status);
    const updateStatus=()=>{const el=document.getElementById('callStatusTime');if(el)el.textContent=new Date().toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})};updateStatus();setInterval(updateStatus,10000);
    const actions=document.querySelector('.call-actions');
    if(actions){
      const keypad=document.createElement('button');keypad.id='callKeypadButton';keypad.className='action-circle';keypad.innerHTML='⠿<small>Clavier</small>';
      const more=document.createElement('button');more.id='callMoreButton';more.className='action-circle';more.innerHTML='⋮<small>Plus</small>';
      actions.prepend(keypad);actions.append(more);
      keypad.addEventListener('click',()=>keypad.classList.toggle('on'));
      more.addEventListener('click',()=>more.classList.toggle('on'));
    }
  }
  const callerInput=document.getElementById('callerInput');
  const avatar=document.querySelector('.suggestion .avatar');
  if(avatar)avatar.textContent='P';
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
})();
