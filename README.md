# WF MK white 3D

Analógový ciferník so strieborným 3D vzhľadom pre hodinky **Amazfit Active 2 (Square)** so Zepp OS.

*3D-style silver analog watch face for the Amazfit Active 2 (Square), Zepp OS.*

| Hlavný ciferník | Always-on (AOD) |
|---|---|
| <img src="nahlad.png" width="390" alt="Hlavný ciferník"> | <img src="nahlad_aod.png" width="390" alt="Always-on displej"> |

Obrázky sú vykreslené náhľady s ukážkovými hodnotami, nie fotografie hodiniek.

## Čo zobrazuje

- hodinovú, minútovú a sekundovú ručičku s tieňmi
- deň v týždni a dátum na kalendárovom lístku
- kroky s kruhovým ukazovateľom
- stav batérie v percentách s kruhovým ukazovateľom
- aktuálnu teplotu, dennú minimálnu a maximálnu (kruh pri počasí je len ozdobný)
- na AOD: ručičky, kroky a batériu

## Inštalácia

Potrebujete [Node.js](https://nodejs.org), Zeus CLI a aplikáciu Zepp v telefóne so [zapnutým vývojárskym režimom](https://docs.zepp.com/docs/guides/quick-start/).

```
npm i -g @zeppos/zeus-cli
git clone https://github.com/mklimak/WF-MK-white-3D.git
cd WF-MK-white-3D
zeus login
zeus preview
```

Vyberte svoje hodinky a naskenujte QR kód v aplikácii Zepp.

Rozlíšenie je 390 × 450. Vyskúšaná cesta nahrávania je Active 2 NFC (Square); samotný tento ciferník ešte na hodinkách overený nebol.
