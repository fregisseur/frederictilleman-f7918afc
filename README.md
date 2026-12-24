# Frederic Tilleman — website

Live: https://frederictilleman.be (Netlify).

## Publicatie

- `website.tar.gz`: statische website, inclusief HTML, CSS, JavaScript en afbeeldingen.
- `video.tar.gz`: lokale videobestanden.
- `netlify.toml`: pakt beide archieven uit in `website/` en publiceert die map.

De website wordt lokaal onderhouden. GitHub bewaart de publicatiebundels; Netlify bouwt en publiceert vanaf `main`. Er is geen React-, Vite- of Lovable-build meer nodig.

Bij wijzigingen: maak een aparte branch, upload de nieuwe bundel(s), controleer de Netlify Deploy Preview en voeg pas na een geslaagde test samen met `main`. Bewaar een vorige werkende versie.

De oude Lovable-code blijft beschikbaar in de Git-geschiedenis.
