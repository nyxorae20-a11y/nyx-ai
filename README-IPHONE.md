# NYX'S AI — versione iPhone (PWA)

Questa cartella contiene l'interfaccia mobile installabile come web app. **Non è ancora un servizio AI pubblicato**: per avere risposte AI reali serve un backend HTTPS collegato a un modello AI.

## Installazione su iPhone
1. Pubblica questa cartella su un hosting statico che fornisca HTTPS (ad esempio un servizio di hosting statico).
2. Apri l'indirizzo HTTPS in Safari su iPhone.
3. Tocca Condividi → Aggiungi alla schermata Home → Aggiungi.
4. Avvia NYX dall'icona nella schermata Home.

## Online e offline
- L'interfaccia e la schermata iniziale vengono memorizzate per l'apertura successiva.
- Le risposte AI richiedono Internet e un backend raggiungibile.
- La modalità AI completamente locale su iPhone non è inclusa in questo prototipo; richiede un modello compatibile e una specifica integrazione nell'app.

## Collegamento AI
Il frontend si aspetta un backend HTTPS con endpoint `POST /chat` che riceva JSON `{ "message": "..." }` e restituisca `{ "reply": "..." }`.
L'indirizzo del backend può essere impostato dal browser tramite `localStorage.setItem('nyx_api_url','https://TUO-SERVER')`.
Non inserire chiavi API nel codice frontend: devono restare sul server.

## Sicurezza
Questa versione è un prototipo d'interfaccia. Non effettua operazioni su email, account, file o dispositivo. Prima di aggiungere strumenti reali, il backend dovrà autenticare l'utente, validare le richieste, applicare limiti e chiedere conferma esplicita per ogni azione con effetti esterni.
