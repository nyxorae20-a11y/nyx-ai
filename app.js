const form=document.querySelector('#chatForm'),input=document.querySelector('#prompt'),messages=document.querySelector('#messages'),welcome=document.querySelector('#welcome'),status=document.querySelector('#status');
const approval=document.querySelector('#approval');let pendingText='';
function addMessage(text,role){welcome.style.display='none';const el=document.createElement('div');el.className='message '+role;el.textContent=text;messages.appendChild(el);el.scrollIntoView({behavior:'smooth',block:'end'});}
async function sendMessage(text){addMessage(text,'user');status.textContent='In attesa del server';
 // La chat AI reale si attiva quando viene configurato un backend HTTPS.
 try{const endpoint=localStorage.getItem('nyx_api_url');if(endpoint){const r=await fetch(endpoint.replace(/\/$/,'')+'/chat',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:text})});if(!r.ok)throw new Error('server');const data=await r.json();addMessage(data.reply||'Risposta non disponibile.','assistant');}
 else{addMessage("La schermata NYX è pronta, ma il cervello AI online non è ancora collegato. Per attivarlo serve pubblicare il backend sicuro e configurare il suo indirizzo. Non inserire qui password o chiavi API.",'assistant');}}
 catch{addMessage("Non riesco a raggiungere il backend. Controlla la connessione o l'indirizzo del server configurato.",'assistant');}
 status.textContent='Pronto';}
form.addEventListener('submit',e=>{e.preventDefault();const text=input.value.trim();if(!text)return;input.value='';input.style.height='auto';sendMessage(text);});
input.addEventListener('input',()=>{input.style.height='auto';input.style.height=Math.min(input.scrollHeight,120)+'px';});
document.querySelectorAll('.suggestion').forEach(b=>b.addEventListener('click',()=>sendMessage(b.textContent)));
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
// Impostazione facoltativa per chi amministra il server: da console, mai inserire segreti nell'app.
