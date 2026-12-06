# Privacy del sito: inventario tecnico

**Stato:** nota tecnica preparatoria, non informativa per i visitatori.
**Ultima verifica:** 6 dicembre 2026. **Ambito:** sito pubblico di produzione.

## Cosa abbiamo verificato

| Flusso | Evidenza | Dati e limiti della verifica |
| --- | --- | --- |
| Hosting Vercel | Il dominio pubblico è servito da Vercel. Il pannello mostra richieste CDN. | Vercel riceve dati tecnici di connessione, come l'indirizzo IP. Il contatore CDN non è un conteggio di persone e non prova quali dati siano conservati nei log. |
| Google Fonts | La home pubblicata carica un foglio di stile da `fonts.googleapis.com` e fa preconnect anche verso `fonts.gstatic.com`. | La visita comporta richieste a Google che espongono l'IP e informazioni tecniche sul browser. Valutare font locali e rimozione dei riferimenti remoti. |
| Email | Il sito espone un link `mailto:`, non un modulo. | Se la persona invia un'email, chi gestisce la casella riceve indirizzo del mittente, testo ed eventuali allegati. L'apertura della pagina non invia un'email. Non invitare a trasmettere referti o dati sanitari. |
| Instagram | Semplice link al profilo, non un feed incorporato nei file controllati. | Instagram è un servizio esterno quando si segue il link. Non includere contenuti incorporati senza ricontrollare le richieste di rete. |
| Analytics e cookie | Web Analytics risulta disattivato nel pannello; Speed Insights disattivato secondo conferma di chi ha accesso al progetto. La home e il bundle controllati non restituivano `Set-Cookie`. | Nessun tracker evidente nei file esaminati. Il test non dimostra l'assenza di cookie, storage o richieste in ogni percorso o configurazione. |

Nei file esaminati non risultano account, commenti, newsletter, pagamenti né moduli per i visitatori.

## Prima di pubblicare l'informativa

- [ ] Confermare chi determina finalità e mezzi per sito, hosting e contatti, e il recapito per esercitare i diritti. Non indicare come titolare chi sviluppa il sito solo in virtù di quel ruolo.
- [ ] Verificare in Vercel tipi di log effettivi (hosting, CDN, sicurezza, eventuali funzioni), campi registrati, accessi, durata e inoltri verso altri servizi (Log Drains). Non dedurre la conservazione dalla finestra del grafico.
- [ ] Confermare per ciascun flusso finalità, base giuridica, categorie di destinatari, eventuali trasferimenti extra SEE e garanzie, e tempi o criteri di conservazione, inclusa la posta.
- [ ] Ripetere la verifica in un profilo browser pulito sulle principali pagine e sul deploy di produzione: rete, cookie e storage; ricontrollare dopo l'eventuale adozione di font locali.
- [ ] Pubblicare una pagina Privacy accessibile dal footer, in linguaggio semplice, con le informazioni applicabili dell'art. 13 GDPR, inclusi diritti e reclamo al Garante. Non aggiungere un banner generico: valutarlo se ci sono strumenti soggetti a consenso. Separare questa informativa da eventuali condizioni d'uso.

## Anteprima della bozza

Avviare `npm run dev` e aprire `/#/privacy`, oppure usare il link **Privacy (bozza)**
nel footer. Pagina e link sono attivi solo in modalità sviluppo Vite: le build di
produzione non li includono. Prima di abilitarli per tutti, completare i punti
della checklist sopra e rivedere il testo della pagina.

## Riferimenti

- [GDPR, artt. 4, 12 e 13](https://eur-lex.europa.eu/legal-content/IT/TXT/?uri=CELEX%3A32016R0679)
- [Garante: cookie e altri strumenti di tracciamento](https://www.garanteprivacy.it/home/docweb/-/docweb-display/docweb/9677876)
- [Vercel: informativa privacy](https://vercel.com/legal/privacy-notice) e [runtime logs](https://vercel.com/docs/logs/runtime)
- [Google Fonts: funzionamento tecnico](https://developers.google.com/fonts/docs/technical_considerations)
