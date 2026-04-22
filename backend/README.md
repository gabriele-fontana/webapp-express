# repo: webapp-express

## Esercizio
Utilizzando il file in allegato, creiamo un database con MySQL Workbench
Creiamo una nuova applicazione Express
Colleghiamo l’app al db e verifichiamo che tutto funzioni
Prepariamo una rotta index per ottenere la lista dei film
Prepariamo una rotta show per ottenere i dettagli di un singolo film e le sue recensioni

## Bonus

- Inserire le immagini nel progetto express
- Inserire i dati di connessione al database come variabili d’ambiente
- Inserire le vostre API in controller
- Inserire le vostre rotte in un router
- Inserire un middleware per le rotte inesistenti
- Inserire un middleware per la gestione errori


## Workflow
1. Creare un database con MySQL Workbench utilizzando il file `movies.sql`
2. Creare una nuova applicazione Express
3. Installare i pacchetti necessari per collegare l'app al database creando un file `connection.js` per la connessione
4. Creare il router per le rotte INDEX e SHOW
5. Creare i controller per le rotte INDEX e SHOW
6. Testare le rotte con postman
7. inserire middleware per errore 404 e 500