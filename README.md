# artomatic.fr — Digital Business / Artomatic

Page d'accueil statique (un seul `index.html`), construite avec Vite et déployée sur Vercel.

- `index.html` : page complète (styles et scripts inclus, aucune ressource tierce)
- `public/` : polices, vidéo de démo, image de partage, `privacy.html`, `ethics.html`, sitemap
- Formulaire : POST JSON vers `https://ciaboss.app.n8n.cloud/webhook/artidoc-lead`
  (`prenom, nom, email, telephone, secteur, code_postal, ville, message, website, acceptedTerms`).
  Une demande de PME part avec `secteur: "autre"` et un message préfixé `[PME, Bureau Pilote]`.
  `website` est le champ piège anti-robot. Si l'envoi échoue, le visiteur récupère son message prêt à envoyer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # dist/
```
