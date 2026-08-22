# AR-Tech — sito statico

Questa stessa cartella è sia il progetto locale sia il sito da pubblicare.

- Per aprirlo in locale: fare doppio clic su `index.html`.
- Per pubblicarlo: caricare il contenuto della cartella nella root del dominio (`public_html`, `www` o equivalente).
- Non servono Node.js, npm, compilazioni o cartelle `dist`.

Il sito usa soltanto HTML, CSS, JavaScript e immagini. I collegamenti interni e le risorse sono relativi, quindi funzionano sia aprendolo dal disco sia su un normale hosting statico o Apache. Il file `.htaccess` configura pagina 404, compressione, cache e intestazioni essenziali sugli hosting compatibili.

## Prima della pubblicazione

Quando sarà scelto il dominio, sostituire `https://ar-tech.local/` nei canonical, nei metadati social, in `robots.txt` e in `sitemap.xml`.
