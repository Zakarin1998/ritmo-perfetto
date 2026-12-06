# Ritmo Perfetto

Ritmo Perfetto è un prototipo di blog divulgativo in italiano su cuore, prevenzione e primo soccorso. Raccoglie introduzioni al funzionamento del cuore, schede sulle malattie e una sezione sui rischi del fumo. I contenuti sono informativi e non sostituiscono il parere di un professionista sanitario.

[Apri la demo su Vercel](https://ritmo-perfetto.vercel.app/)

## Stato e contributo

Ho sviluppato il prototipo e riorganizzato i contenuti del blog originale in pagine tematiche e schede navigabili.

La demo è online; la revisione dei contenuti sanitari è ancora da completare.

## Tecnologie

- React e TypeScript per l’interfaccia.
- Vite per lo sviluppo e la build.
- Framer Motion per le transizioni e Lucide React per le icone.

## Avvio in locale

Requisiti: Node.js 20.19+ (serie 20) oppure 22.12+ e npm.

```sh
npm ci
npm run dev
```

Per generare e provare la build di produzione in locale:

```sh
npm run build
npm run preview
```

## Struttura

- `src/content/`: contenuti del blog.
- `src/pages/`: pagine e schede tematiche.
- `src/components/`: componenti condivisi.

Licenza del codice: [MIT](LICENSE).
