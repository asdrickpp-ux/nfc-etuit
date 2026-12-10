(()=>{
  const button=document.getElementById('installApp');
  if(!button)return;
  const installed=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  let promptEvent=null;
  button.hidden=installed;
  window.addEventListener('beforeinstallprompt',event=>{
    event.preventDefault();promptEvent=event;button.hidden=false;
  });
  button.addEventListener('click',async()=>{
    if(!promptEvent){
      alert('Pour installer ASDRICK CALL : ouvre le menu ⋮ de Chrome, puis choisis « Installer l’application » ou « Ajouter à l’écran d’accueil ».');
      return;
    }
    promptEvent.prompt();
    await promptEvent.userChoice;
    promptEvent=null;button.hidden=true;
  });
  window.addEventListener('appinstalled',()=>{button.hidden=true;});
})();
