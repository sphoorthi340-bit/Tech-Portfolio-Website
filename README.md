# Shashank Sphoorthi — engineering portfolio

A static HTML, CSS and JavaScript portfolio for an Electronics and Communication Engineering undergraduate pursuing embedded systems, hardware validation, digital systems, IoT and intelligent engineering applications.

## Local review

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Open `http://127.0.0.1:4173/`. No build step or application dependencies. Google Fonts is optional; system font fallbacks remain available. JavaScript adds a scroll effect and content reveal, while navigation and content work without it. Reduced-motion preferences disable decorative animation.

## Project evidence

Descriptions were checked against current repository READMEs on 2026-12-17:

- [Sahayak-v2.0](https://github.com/sphoorthi340-bit/Sahayak-v2.0): LoRa firmware, telemetry and deterministic routing/failure scenarios. Physical radio coverage, energy and route-recovery measurements remain pending.
- [ESP32 secure communication](https://github.com/sphoorthi340-bit/esp32-secure-communication): authenticated AES-GCM / ChaCha20-Poly1305 protocol, host reference vectors and build instructions. Earlier cipher timings do not describe the current protocol.
- [Signal conditioning](https://github.com/sphoorthi340-bit/opamp-signal-conditioning): calibrated ADC conversion and corrected non-inverting gain; bench calibration remains pending.
- [Rebuild](https://github.com/sphoorthi340-bit/Rebuild-Transformation-Tracker): Flutter tracking screens with Firebase setup required. No measured frame-rate claim.
- [Related SAHAYAK prototype](https://github.com/sphoorthi340-bit/sahayak): ESP-NOW / AI dashboard software; distinct from the LoRa project.

Do not add awards, comparative costs, field results, publications or performance metrics without traceable evidence. Hardware photographs show earlier prototypes and are not current-protocol test evidence.

## Review checks

- `node --check script.js`
- Chromium at 320, 390, 768 and 1440px, with JavaScript enabled and disabled.
- Verify primary navigation stays visible, skip link moves keyboard focus into main, content remains readable, and no horizontal overflow occurs.
- Check reduced motion, heading order, external links and project validation limits.

Changes in this programme are held on a review branch. Publishing or merging requires owner approval. Do not treat a pushed PR as deployment.
