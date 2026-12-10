(()=>{
  const field=document.getElementById('scriptInput');
  if(!field)return;
  const defaultScript=[
    'Vous êtes actuellement en présence du magicien Asdrick.',
    '',
    'Il y a quelques instants, vous avez choisi une carte parmi cinquante-deux possibilités.',
    '',
    'Ne prononcez surtout pas le nom de votre carte.',
    'Visualisez votre carte mentalement.',
    '',
    'Concentrez-vous sur sa couleur...',
    '',
    'Intéressant...',
    '',
    'Je commence à percevoir sa valeur.',
    '',
    'Votre carte devient de plus en plus claire.',
    '',
    "Il s'agit du..."
  ].join('\n');
  try{field.value=JSON.parse(localStorage.getItem('asdrickcall:robotText'))??defaultScript}catch{field.value=defaultScript}
  field.addEventListener('input',()=>{try{localStorage.setItem('asdrickcall:robotText',JSON.stringify(field.value))}catch{}});
  const rankWords={As:'as','2':'deux','3':'trois','4':'quatre','5':'cinq','6':'six','7':'sept','8':'huit','9':'neuf','10':'dix',Valet:'valet',Dame:'dame',Roi:'roi'};
  const suitWords={'♥':'cœur','♦':'carreau','♣':'trèfle','♠':'pique'};
  window.asdrickCardSentence=card=>{
    if(!card)return 'Votre carte est le neuf de cœur.';
    const rank=rankWords[card.r]||String(card.r).toLowerCase();
    const suit=suitWords[card.s]||'cœur';
    const phrase=card.r==='As'?`l'as de ${suit}`:card.r==='Dame'?`la dame de ${suit}`:`le ${rank} de ${suit}`;
    return `Votre carte est ${phrase}.`;
  };
  window.asdrickCustomLines=()=>field.value.split(/\r?\n/).map(line=>line.trim()).filter(Boolean);
  window.updateCardReveal=card=>{const target=document.getElementById('generatedCardLine');if(target)target.textContent=window.asdrickCardSentence(card)};
  const refresh=()=>window.updateCardReveal({r:document.getElementById('rankSelect')?.value||'9',s:document.getElementById('suitSelect')?.value||'♥'});
  refresh();
})();
