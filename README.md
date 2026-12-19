# klaa-raed-portfolio

Le code de mon portfolio : [klaa-raed.netlify.app](https://klaa-raed.netlify.app), en français, et en anglais sous `/en/`.

Fait avec Astro, GSAP pour les animations au scroll et Lenis pour le défilement. Pas de framework CSS, juste des variables CSS et quelques petits fichiers TypeScript. Hébergé sur Netlify, qui reçoit aussi le formulaire de contact.

## Les démos

Dans `src/demos/`, il y a trois petits sites pour des entreprises inventées. Chacun a son propre design et des fonctions qui marchent vraiment (filtres, réservation, panier, paiement), mais rien n'est envoyé nulle part. Ils ont une bannière "démo" et ne sont pas indexés par Google.

- `voyage/` : Darb Voyages, une agence de voyage (circuits et Omra), en français et en anglais
- `sante/` : Itri, un cabinet dentaire avec prise de rendez-vous, en français
- `boutique/` : Wahat, une épicerie fine algérienne qui livre partout, en anglais

## Où sont les choses

Les textes sont dans `src/i18n/fr.ts` et `src/i18n/en.ts`, les adresses des pages dans `src/i18n/routes.ts`. Si une clé manque en anglais, `npm run check` le signale.

## Lancer le projet

Il faut Node 22.12 ou plus.

```
npm install
npm run dev           # localhost:4321
npm run build         # c'est long, à cause des photos en AVIF
npm run check
npm run placeholders  # à relancer après avoir changé une photo de démo
```

## Licence

Le code est là pour être lu. Les textes, les images et les captures de projets clients ne sont pas réutilisables sans accord. Les photos des démos viennent d'Unsplash.
