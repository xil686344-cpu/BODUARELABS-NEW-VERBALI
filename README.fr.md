[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | **🇫🇷 Français** | [🇩🇪 Deutsch](README.de.md)

# ★ Verbali

![Verbali : réunion dedans, procès-verbal à signer dehors](docs/screenshot-verbali-fr.png)

![Démo Verbali : enregistrez, détectez, attribuez, exportez — pas à pas](docs/demo-verbali-fr.gif)

Web app, votre **studio local de procès-verbaux automatiques** : enregistrez la réunion, dictez en direct, détectez décisions et actions, assignez chaque action à une personne avec échéance, exportez en ICS vers le calendrier et en TXT prêt à signer. Toutes les données restent sur votre appareil. Fonctionne sur **Mac, PC, iOS et Android**. ★ BoduareLabs ©.

## Fonctionnalités

- 🎙️ Réunions : présents, enregistrement audio (MediaRecorder) + dictée en direct (Web Speech)
- 🤖 Détection auto des décisions/actions, étiquette D/A en un geste par phrase
- 📅 Actions avec responsable + échéance, export ICS vers tout calendrier
- 📄 TXT prêt à signer, archive CSV, recherche plein texte
- 🌐 5 langues d’interface, zéro dépendance, installable, 100 % hors ligne

## Démarrage rapide

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Verbali.git
cd BoduareLabs-NEW-Verbali
```

1. Ouvrez `index.html` (ou `python3 server.py`).
2. Nouvelle réunion : objet, présents — enregistrez et dictez, sauvegardez.
3. Ouvrez l’Éditeur : Détecter, ajustez D/A, assignez les actions, exportez en TXT/ICS.

## Confidentialité

Tout reste sur votre appareil (localStorage + audio de session). La documentation interne est en italien.

## Monterey sur Mac Pro 2013 (Trashcan) : TIPS et SOLUTIONS

Pensé pour ce Mac : **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6 cœurs, 64 Go de RAM, double AMD FirePro D500 — sous macOS Monterey (12.x)**, le dernier macOS officiel pour cette machine. Catalina reste pris en charge : ci-dessous des notes pour Monterey.

- **Navigateur** : sur Monterey, Chrome ou Firefox à jour (Safari 16 suffit pour la base ; micro et dictée marchent mieux sur Chrome). Tout tourne en local : ouvre `index.html` ou `python3 server.py 808X`, puis http://localhost:808X.
- **Micro** : autorise-le pour le navigateur dans Réglages Système → Confidentialité et Sécurité ; la dictée utilise la voix intégrée du navigateur.
- **Installable et hors-ligne** : sur iPhone/Android Partager → Ajouter à l'accueil ; sur Mac/PC, page hors-ligne. Sans compte, sans cloud.
- **WORKAROUND ports** : si le port est pris, change-le (`python3 server.py 8085`) ou quitte l'autre app — le Trashcan Pack utilise 8081–8098.

## Licence

**MIT © 2026 BoduareLabs** — texte complet dans [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
