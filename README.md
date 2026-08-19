# AR-Tech — sito professionale

Sito statico multipagina costruito con HTML semantico, CSS e JavaScript modulare. Vite viene usato soltanto per sviluppo locale e build di produzione.

La versione italiana utilizza la root del dominio. La versione inglese è disponibile sotto `/en/`. Ogni pagina ha canonical e collegamenti `hreflang` corrispondenti.

## Avvio

```bash
npm install
npm run dev
```

Build di produzione:

```bash
npm run build
```

L'output viene generato in `dist/`.

## Prima della pubblicazione

- sostituire `https://ar-tech.local/` in `index.html` e `public/sitemap.xml` con il dominio definitivo;
- rendere assoluto l'URL `og:image` usando il dominio definitivo;
- inserire email, telefono e WhatsApp reali al posto del dialogo provvisorio;
- completare l'informativa privacy sulla base dei servizi effettivamente collegati;
- sostituire il monogramma nella sezione “Chi sono” con una foto autentica, se desiderato;
- verificare testi, nomi e dettagli dei case study prima della pubblicazione.
