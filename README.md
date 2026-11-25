[EN] Please find English version just below.

[FR] La version française est plus bas, il faut scroller un peu 👇

# Welcome to Electronic&nbsp;Tales !

[electronictales.io](https://www.electronictales.io)

Thanks to the popularization of bootcamps, more and more profiles that are not "born to be dev" are entering the world of programming. And that's good 👏

But once in the company, these people often face a "glass wall" from their colleagues from more traditional backgrounds, built on cultural or technical references they don't have. The consequences? Workplace discomfort, career abandonment... and impostor syndrome, a widespread problem in the tech world.

Let's get rid of the impostor syndrome together!

Electronic&nbsp;Tales intends to be a safe learning space for and by devs, focused on kindness and inclusion. It aims to close the gap between bootcampers/self-starters and engineers by talking about everything short courses don't teach 💾 🔋 🕹️

_The repo you are on is the **presentation** site of the project : Electronic&nbsp;Tales Presents_.

## Installation

The site is built with [Astro](https://astro.build) and hosted for free on Cloudflare Pages. You need Node.js 22+.

```bash
git clone https://github.com/OfficierAzarov/electronic-tales-presents.git
cd electronic-tales-presents
npm install
npm run dev
```

The site opens on http://localhost:4321 (French on `/`, English on `/en/`).

### Editing content

All the content lives in `src/content/` as YAML files (one `fr:` and one `en:` key per file): events in `events/`, team members in `team/`, page texts in `pages/home.yaml`, socials in `settings/site.yaml`.

Non-devs can edit everything from the back office at [electronictales.io/admin](https://www.electronictales.io/admin/) (Sveltia CMS, GitHub login). Each save is a commit on `main` and the site redeploys in about a minute.

### Newsletter signup

`functions/api/subscribe.ts` is a Cloudflare Pages Function that adds the email to Mailchimp (double opt-in). To try it locally, copy `.dev.vars.example` to `.dev.vars`, then `npm run build && npm run preview`.

## License

MIT](https://choosealicense.com/licenses/mit/)


# Bienvenue chez Electronic&nbsp;Tales !

[electronictales.io](https://www.electronictales.io)

Grâce à la popularisation des bootcamps, les profils qui ne sont pas « nés pour être dev » sont de plus en plus nombreux à intégrer le monde de la programmation. Et c'est tant mieux 👏

Mais une fois en entreprise, ces personnes se confrontent souvent à un « mur de verre » de la part de leurs collègues issu·e·s de formations plus traditionnelles, bâti sur des références culturelles ou techniques qu'ils n'ont pas. Les conséquences ? Mal-être au travail, abandon de carrière... et syndrome de l'imposteur, problème répandu dans le milieu de la tech.

Dégommons le syndrome de l'imposteur ensemble !

Electronic&nbsp;Tales entend être un safe-space d'apprentissage pour et par les dévs, axé sur la bienveillance et l'inclusion. Il vise à réduire le gap entre les bootcampeurs·euses/autodidactes et les ingénieur·e·s en parlant de tout ce que les formations courtes n'enseignent pas 💾 🔋 🕹️

_Le repo sur lequel vous êtes est le site de **présentation** du projet : Electronic&nbsp;Tales Presents_.

## Installation

Le site est fait avec [Astro](https://astro.build) et hébergé gratuitement sur Cloudflare Pages. Il faut Node.js 22+.

```bash
git clone https://github.com/OfficierAzarov/electronic-tales-presents.git
cd electronic-tales-presents
npm install
npm run dev
```

Le site s'ouvre sur http://localhost:4321 (français sur `/`, anglais sur `/en/`).

### Modifier le contenu

Tout le contenu est dans `src/content/` en YAML (une clé `fr:` et une clé `en:` par fichier) : les événements dans `events/`, l'équipe dans `team/`, les textes dans `pages/home.yaml`, les réseaux sociaux dans `settings/site.yaml`.

Sans toucher au code, on peut tout éditer depuis le back office [electronictales.io/admin](https://www.electronictales.io/admin/) (Sveltia CMS, connexion GitHub). Chaque enregistrement crée un commit sur `main` et le site se redéploie en une minute environ.

### Inscription newsletter

`functions/api/subscribe.ts` est une Cloudflare Pages Function qui inscrit l'email sur Mailchimp (double opt-in). Pour la tester en local : copier `.dev.vars.example` en `.dev.vars`, puis `npm run build && npm run preview`.

## License

[MIT](https://choosealicense.com/licenses/mit/)
