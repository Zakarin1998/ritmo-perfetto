export function PrivacyDraft() {
  return (
    <>
      <header className="page-header">
        <p className="eyebrow">Bozza · solo per revisione</p>
        <h1>Informativa sul trattamento dei dati</h1>
        <p className="page-lead">
          Come vengono trattati i dati quando visiti Ritmo Perfetto o ci scrivi.
        </p>
      </header>

      <article className="prose" aria-label="Bozza di informativa privacy">
        <p><strong>Questa bozza non è l’informativa definitiva.</strong> Le informazioni tra parentesi quadre vanno confermate prima della pubblicazione.</p>

        <h2>Chi tratta i dati</h2>
        <p>Titolare del trattamento: [identità da confermare]. Recapito per le richieste privacy: [da confermare].</p>

        <h2>Quando visiti il sito</h2>
        <p>
          Il sito è ospitato su Vercel. Per servire le pagine, il servizio riceve dati tecnici
          di connessione, ad esempio l’indirizzo IP. [Campi effettivamente registrati nei log,
          finalità, base giuridica, chi può accedere e tempi di conservazione da verificare.]
        </p>
        <p>
          Il sito carica caratteri tipografici da Google Fonts. Per scaricarli, il browser
          invia a Google l’indirizzo IP e informazioni tecniche sulla richiesta.
          [Base giuridica e condizioni del trattamento da confermare; aggiornare questo
          paragrafo se i caratteri vengono ospitati sul sito.]
        </p>
        <p>
          Vercel Web Analytics e Speed Insights risultano disattivati. Nei controlli svolti
          non sono emersi strumenti di tracciamento; [verificare cookie e memoria del browser
          sui percorsi principali prima della pubblicazione].
        </p>

        <h2>Se ci scrivi o apri Instagram</h2>
        <p>
          Il sito non ha un modulo di contatto. Il link email apre il tuo programma di posta:
          solo se invii il messaggio, chi gestisce la casella riceve il tuo indirizzo, il testo
          e gli eventuali allegati per gestire la richiesta. Non inviare referti o altri dati
          sanitari. [Base giuridica e tempi di conservazione della posta da confermare.]
        </p>
        <p>
          Instagram è un link esterno, non un contenuto incorporato. Se lo apri,
          accedi a un servizio con una propria informativa.
        </p>

        <h2>Destinatari, trasferimenti e conservazione</h2>
        <p>[Completare per ciascun trattamento: destinatari e relativi ruoli, eventuali trasferimenti fuori dallo Spazio economico europeo e relative garanzie, tempi o criteri di conservazione.]</p>

        <h2>I tuoi diritti</h2>
        <p>
          Puoi chiedere accesso, rettifica, cancellazione e limitazione del trattamento.
          Quando ne ricorrono le condizioni, puoi opporti al trattamento o chiedere la
          portabilità dei dati. Se un trattamento si basa sul consenso, puoi revocarlo.
          Puoi inoltre presentare un reclamo al{' '}
          <a href="https://www.garanteprivacy.it/">Garante per la protezione dei dati personali</a>.
        </p>
        <p>[Completare, ove applicabile: obbligatorietà del conferimento e conseguenze del mancato conferimento, eventuali decisioni automatizzate.]</p>
      </article>
    </>
  );
}
