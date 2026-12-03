[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | [🇪🇸 Español](README.es.md) | [🇫🇷 Français](README.fr.md) | **🇩🇪 Deutsch**

# ★ Verbali

![Verbali: Sitzung rein, unterschriftsreifes Protokoll raus](docs/screenshot-verbali-de.png)

![Verbali-Demo: aufnehmen, erkennen, zuweisen, exportieren — Schritt für Schritt](docs/demo-verbali-de.gif)

Web-App, dein **lokales Studio für automatische Protokolle**: Sitzung aufnehmen, live diktieren, Beschlüsse und Aufgaben erkennen, jede Aufgabe einer Person mit Datum zuweisen, als ICS in den Kalender und als TXT unterschriftsreif exportieren. Alle Daten bleiben auf deinem Gerät. Läuft auf **Mac, PC, iOS und Android**. ★ BoduareLabs ©.

## Funktionen

- 🎙️ Sitzungen: Anwesende, Audioaufnahme (MediaRecorder) + Live-Diktat (Web Speech)
- 🤖 Auto-Erkennung von Beschlüssen/Aufgaben, D/A-Tag pro Satz per Fingertipp
- 📅 Aufgaben mit Verantwortlichem + Datum, ICS-Export in jeden Kalender
- 📄 Unterschriftsreifes TXT, CSV-Archiv, Volltextsuche
- 🌐 5 UI-Sprachen, keine Abhängigkeiten, installierbar, 100 % offline

## Schnellstart

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Verbali.git
cd BoduareLabs-NEW-Verbali
```

1. Öffne `index.html` (oder `python3 server.py`).
2. Neue Sitzung: Thema, Anwesende — aufnehmen und diktieren, speichern.
3. Öffne den Editor: Erkennen, D/A korrigieren, Aufgaben zuweisen, als TXT/ICS exportieren.

## Datenschutz

Alles bleibt auf deinem Gerät (localStorage + Session-Audio). Die interne Dokumentation ist auf Italienisch.

## Monterey auf Mac Pro 2013 (Trashcan): TIPPS und WORKAROUNDS

Gedacht für diesen Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — 6-Kern-Xeon, 64 GB RAM, doppelte AMD FirePro D500 — mit macOS Monterey (12.x)**, dem letzten offiziellen macOS für dieses Gerät. Catalina wird weiterhin unterstützt: unten zusätzliche Hinweise für Monterey.

- **Browser**: Auf Monterey aktuelles Chrome oder Firefox (Safari 16 reicht für Basics; Mikro und Diktat laufen auf Chrome am besten). Alles läuft lokal: `index.html` öffnen oder `python3 server.py 808X`, dann http://localhost:808X.
- **Mikrofon**: Im Browser in Systemeinstellungen → Datenschutz & Sicherheit erlauben; Diktat nutzt die Browser-Stimme.
- **Installierbar und offline**: Auf iPhone/Android Teilen → Zum Home-Bildschirm; auf Mac/PC als Offline-Seite. Kein Konto, keine Cloud.
- **WORKAROUND Ports**: Falls der Port belegt ist, ändern (`python3 server.py 8085`) oder die andere App schließen — der Trashcan Pack nutzt 8081–8098.

## Lizenz

**MIT © 2026 BoduareLabs** — vollständiger Text in [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
