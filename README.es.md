[🇬🇧 English](README.md) | [🇮🇹 Italiano](README.it.md) | **🇪🇸 Español** | [🇫🇷 Français](README.fr.md) | [🇩🇪 Deutsch](README.de.md)

# ★ Verbali

![Verbali: reunión dentro, acta firmable fuera](docs/screenshot-verbali-es.png)

![Demo Verbali: graba, detecta, asigna, exporta — paso a paso](docs/demo-verbali-es.gif)

Web app, tu **estudio local de actas automáticas**: graba la reunión, dicta en vivo, detecta decisiones y acciones, asigna cada acción a una persona con vencimiento, exporta ICS al calendario y TXT listo para firmar. Todos los datos quedan en tu dispositivo. Funciona en **Mac, PC, iOS y Android**. ★ BoduareLabs ©.

## Funciones

- 🎙️ Reuniones: asistentes, grabación de audio (MediaRecorder) + dictado en vivo (Web Speech)
- 🤖 Detección auto de decisiones/acciones, etiqueta D/A con un toque por frase
- 📅 Acciones con responsable + vencimiento, exportar ICS a cualquier calendario
- 📄 TXT listo para firmar, archivo CSV, búsqueda de texto completo
- 🌐 5 idiomas de interfaz, cero dependencias, instalable, 100% sin conexión

## Inicio rápido

```bash
git clone https://github.com/xil686344-cpu/BoduareLabs-NEW-Verbali.git
cd BoduareLabs-NEW-Verbali
```

1. Abre `index.html` (o `python3 server.py`).
2. Nueva reunión: asunto, asistentes — graba y dicta, guarda.
3. Abre el Editor: Detectar, ajusta D/A, asigna acciones, exporta TXT/ICS.

## Privacidad

Todo queda en tu dispositivo (localStorage + audio de sesión). La documentación interna está en italiano.

## Monterey en Mac Pro 2013 (Trashcan): TIPS y SOLUCIONES

Pensado para este Mac: **Mac Pro 2013 (MacPro6,1, Trashcan) — Xeon de 6 núcleos, 64 GB de RAM, doble AMD FirePro D500 — con macOS Monterey (12.x)**, el último macOS oficial para esta máquina. Catalina sigue siendo compatible: abajo hay notas adicionales para Monterey.

- **Navegador**: en Monterey usa Chrome o Firefox actualizados (Safari 16 vale para lo básico; micrófono y dictado van mejor en Chrome). Todo corre en local: abre `index.html` o `python3 server.py 808X` y ve a http://localhost:808X.
- **Micrófono**: concédelo al navegador en Ajustes del Sistema → Privacidad y Seguridad; el dictado usa la voz integrada del navegador.
- **Instalable y offline**: en iPhone/Android Compartir → Añadir a inicio; en Mac/PC funciona como página offline. Sin cuenta, sin nube.
- **WORKAROUND puertos**: si el puerto está ocupado cámbialo (`python3 server.py 8085`) o cierra la otra app — el Trashcan Pack usa 8081–8098.

## Licencia

**MIT © 2026 BoduareLabs** — texto completo en [`LICENSE`](LICENSE).










<p align="center">BoduareLabs ©</p>
