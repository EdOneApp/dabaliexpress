# Dabali Xpress

Site de démonstration pour **Dabali Xpress**, le fast-food à l'ivoirienne : menu avec photos et prix, restaurants sur Google Maps avec statut ouvert/fermé, commande en ligne confirmée sur WhatsApp, histoire, franchise, recrutement, contact.

- Next.js 15 (export statique) · Tailwind 4 · React Three Fiber (loader cuillère-fourchette, assiette de garba 3D) · GSAP · Lenis · Zustand (panier).
- Données éditables sans toucher au design : `src/lib/menu.ts` (plats, prix, disponibilité), `src/lib/restaurants.ts` (adresses, horaires, statuts), `src/lib/site.ts` (contacts).
- `npm run media` : optimise les photos. Crédits dans `CREDITS.md`.
- Déploiement : GitHub Pages (workflow `.github/workflows/deploy.yml`), domaine `dabaliexpress.myoctogone.com`.

Prix, horaires et statuts viennent de sources tierces (Baab, Glovo, presse) et restent à valider avec l'enseigne.
