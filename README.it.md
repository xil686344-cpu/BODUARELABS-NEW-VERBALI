[🇬🇧 English](README.md) | **🇮🇹 Italiano** | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Verbali

![Verbali: riunione dentro, verbale firmabile fuori](docs/screenshot-verbali-it.png)

![Demo Verbali: registra, rileva, assegna, esporta — passo passo](docs/demo-verbali-it.gif)

Web app, il tuo **studio locale per verbali automatici**: registra la riunione, detta dal vivo, rileva decisioni e azioni, assegna ogni azione a una persona con scadenza, esporta ICS per il calendario e TXT pronto da firmare. Tutti i dati restano sul tuo dispositivo. Gira su **Mac, PC, iOS e Android**. ★ BoduareLabs ©.

## Funzioni

- 🎙️ Riunioni: presenti, registrazione audio (MediaRecorder) + dettatura live (Web Speech)
- 🤖 Rilevazione auto di decisioni/azioni, tag D/A in un tap per frase
- 📅 Azioni con responsabile + scadenza, export ICS per qualsiasi calendario
- 📄 TXT pronto da firmare, archivio CSV, ricerca full-text
- 🌐 5 lingue interfaccia, zero dipendenze, installabile, 100% offline

## Avvio rapido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Verbali.git
cd BoduareLabs-NEW-Verbali
```

1. Apri `index.html` (oppure `python3 server.py`).
2. Nuova riunione: oggetto, presenti — registra e detta, salva.
3. Apri l'Editor: Rileva, sistema i tag D/A, assegna le azioni, esporta TXT/ICS.

## Privacy

Tutto resta sul tuo dispositivo (localStorage + audio di sessione).

## Monterey su Mac Pro 2013 (Trashcan): TIPS e WORKAROUND

Pensato per questo Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon 6-core, 64 GB di RAM, doppia AMD FirePro D500 — con macOS Monterey (12.x)**, l'ultimo macOS ufficiale per questa macchina. Catalina resta supportata: sotto trovi note aggiuntive per Monterey.

- **Browser**: su Monterey usa Chrome o Firefox aggiornati (Safari 16 va bene per le funzioni base; microfono e dettatura funzionano meglio su Chrome). Tutto gira in locale: apri `index.html` oppure `python3 server.py 808X` e vai su http://localhost:808X.
- **Microfono**: concedilo al browser in Impostazioni di Sistema → Privacy e Sicurezza; la dettatura usa la voce integrata del browser.
- **Installabile e offline**: su iPhone/Android Condividi → Aggiungi a Home; su Mac/PC funziona come pagina offline. Nessun account, nessun cloud.
- **WORKAROUND porte**: se la porta è occupata cambiala (`python3 server.py 8085`) o chiudi l'altra app — il Trashcan Pack usa 8081–8098.

## Licenza

**MIT © 2026 BoduareLabs** — testo completo in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
