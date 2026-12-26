# Incidenti stradali in Italia – Radar QN

Sei grafici interattivi nello stile Radar QN (skill `radar-dataviz`).

Pagine su GitHub Pages: https://cosimofire.github.io/incidenti-stradali-radar/

- `01-morti-italia/` – Morti sulle strade in Italia e obiettivo europeo: Barre dei morti 2016-2025 con il percorso per dimezzarli entro il 2030.
- `02-morti-europa/` – Morti sulle strade nell’Unione europea: Mappa dei morti per milione di abitanti nei paesi europei.
- `03-province/` – Morti sulle strade, provincia per provincia: Mappa delle 107 province con tasso, indici di mortalità e lesività e tendenze.
- `04-regioni/` – Le regioni italiane e l’obiettivo europeo: Variazione dei morti 2019-2025 e ritmo necessario, regione per regione.
- `05-leggi/` – Le leggi sulla sicurezza stradale in Italia: Timeline delle principali norme nazionali, filtrabile per tema.
- `06-province-2019-2025/` – Province: i morti sulle strade nel 2025 e nel 2019: Mappa delle province con i morti del 2025 rispetto al 2019.
- `07-cause-incidenti/` – Di che cosa si muore per incidente: Bolle dei morti accidentali in Italia nel 2023 per causa (non solo strada).
- `08-morti-incendio/` – Morti da incendio, Italia ed Europa: Linee del tasso 1980-2023, Italia e Ue, con scelta dei Paesi.

## Struttura
- `assets/` – `radar.css`, `radar.js`, `dati.js` (carica i CSV e ricostruisce i dati per i grafici), `embed.min.js` (altezza e tema dell'iframe), `logo/`
- `data/` – CSV con separatore `;` e virgola decimale, UTF-8; confini in GeoJSON
- `snippet-cms.html` e `snippet/` – iframe e script per il CMS (script con origine `https://cosimofire.github.io`)

## Dati (trasformazioni)
- `italia-annuale.csv`: Istat, incidenti con lesioni, morti entro 30 giorni (dataflow 41_269, 41_270), 2016-2025.
- `province-triennali.csv`: per provincia, medie mobili su tre anni (2016-18 … 2023-25; Sardegna dal 2017-19). Indice di mortalità = morti/incidenti×100; lesività = feriti/incidenti×100; gravità = morti/(morti+feriti)×100; tasso = morti ogni 100.000 residenti al 1° gennaio (dataflow 22_289, dal 2019).
- `province-sintesi.csv`: tendenza (stima Theil-Sen, test di Kendall, p<0,10), primo e ultimo triennio, morti per veicolo e per km di rete nel 2023 (Istat, Tavole sezioni 1-2 anno 2023).
- `regioni-obiettivo-ue.csv`: morti 2019 e 2025 per regione (Istat, comunicati regionali); soglia 2030 = metà dei morti 2019, arrotondata per difetto.
- `europa-morti-per-milione.csv`: Eurostat, indicatore `sdg_11_40` (morti ogni 100.000 abitanti, moltiplicato per 10 per ottenere il valore per milione); anni 2019 e 2024.
- `leggi-sicurezza-stradale.csv`: timeline normativa, con riferimento di legge.
- `province-2019-2025.csv`: morti per provincia nel 2019, 2024 e 2025.
- `incidenti-oms-2023.csv`: Oms Europa (HFA-MDB), morti accidentali in Italia nel 2023 per causa, codici Icd-10 V01-X59; "Altri incidenti" è il totale meno le cinque cause distinte.
- `incendi-tassi.csv`: Oms Europa (HFA-MDB), morti accidentali per fumo, fuoco e fiamme (Icd-10 X00-X09) ogni 100.000 abitanti, tasso standardizzato per età, 1980-2023; vuoto se il dato manca. `incendi-morti-italia.csv`: morti in Italia, 2019-2023.
