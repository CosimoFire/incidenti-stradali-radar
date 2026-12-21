/* Carica i CSV in data/ (separatore ;, virgola decimale) e ricostruisce
   gli oggetti che usano i grafici. Percorsi relativi alla cartella del grafico. */
(function () {
  var R = window.Radar, N = R.num, DATA = "../data/";
  function csv(name) { return R.loadCSV(DATA + name); }
  function by(rows, key) { var o = {}; rows.forEach(function (r) { (o[r[key]] = o[r[key]] || []).push(r); }); return o; }
  window.Dati = {
    italia: function () {
      return csv("italia-annuale.csv").then(function (r) {
        return { naz: { anni: r.map(function (x) { return N(x.anno); }), morti: r.map(function (x) { return N(x.morti); }),
          inc: r.map(function (x) { return N(x.incidenti); }), fer: r.map(function (x) { return N(x.feriti); }) } };
      });
    },
    europa: function () {
      return Promise.all([csv("europa-morti-per-milione.csv"), d3.json(DATA + "europa.geojson")]).then(function (a) {
        return { eu: { geo: a[1].features, rows: a[0].map(function (x) {
          return { c: x.codice, n: x.paese, eu: x.ue27 === "1", p19: N(x.morti_per_milione_2019), p24: N(x.morti_per_milione_2024),
            m19: N(x.morti_2019), m24: N(x.morti_2024), v: N(x.variazione_per_milione_pct), vm: N(x.variazione_morti_pct) };
        }) } };
      });
    },
    province: function () {
      return Promise.all([csv("province-triennali.csv"), csv("province-sintesi.csv"), csv("italia-triennali.csv"),
        csv("italia-annuale.csv"), csv("italia-riferimenti-2023.csv"), d3.json(DATA + "province.geojson")]).then(function (a) {
        var tri = by(a[0], "codice"), win = a[2].map(function (x) { return x.finestra; }), nat = a[2], it = a[4][0];
        function col(rows, k) { return rows.map(function (x) { return N(x[k]); }); }
        var prov = a[1].map(function (s) {
          var t = tri[s.codice], t0 = t[0];
          return { c: s.codice, n: t0.provincia, reg: t0.regione, area: t0.area,
            inc: col(t, "incidenti"), mor: col(t, "morti"), fer: col(t, "feriti"), im: col(t, "indice_mortalita"),
            il: col(t, "indice_lesivita"), ig: col(t, "indice_gravita"), tk: col(t, "morti_100mila_abitanti"),
            tm: s.trend_mortalita, tl: s.trend_lesivita, f0: s.prima_finestra, m0: N(s.im_prima), m1: N(s.im_ultima),
            l0: N(s.il_prima), l1: N(s.il_ultima), pv: N(s.morti_100mila_veicoli_2023), pkm: N(s.morti_per_km_2023),
            m23: N(s.morti_2023), veic: N(s.veicoli_2023), km: N(s.km_rete), pab: N(s.morti_100mila_abitanti_2023), dens: N(s.abitanti_per_km2) };
        });
        return { win: win, prov: prov, geo: a[5],
          nat: { im: col(nat, "indice_mortalita"), il: col(nat, "indice_lesivita"), ig: col(nat, "indice_gravita"), tk: col(nat, "morti_100mila_abitanti") },
          naz: (function () { var r = a[3]; return { anni: col(r, "anno"), morti: col(r, "morti"), inc: col(r, "incidenti"), fer: col(r, "feriti") }; })(),
          den: { it: { morti: N(it.morti_2023), ab: N(it.morti_100mila_abitanti), vei: N(it.morti_100mila_veicoli), km: N(it.morti_per_km) } } };
      });
    },
    regioni: function () {
      return csv("regioni-obiettivo-ue.csv").then(function (r) {
        return { ue: r.map(function (x) { return { r: x.regione, m0: N(x.morti_2019), m1: N(x.morti_2025), v: N(x.variazione_pct), soglia: N(x.soglia_2030) }; }) };
      });
    },
    leggi: function () {
      return Promise.all([csv("leggi-sicurezza-stradale.csv"), csv("leggi-temi.csv")]).then(function (a) {
        return { cats: a[1].map(function (x) { return { id: x.id, n: x.nome, c: x.colore }; }),
          tl: a[0].map(function (x) { return { s: N(x.anno), y: x.etichetta_anno, t: x.titolo, d: x.descrizione, r: x.riferimento, c: x.tema }; }) };
      });
    },
    province2019: function () {
      return Promise.all([csv("province-2019-2025.csv"), d3.json(DATA + "province.geojson")]).then(function (a) {
        return { prov: a[0].map(function (x) { return { c: x.codice, n: x.provincia, reg: x.regione, m19: N(x.morti_2019), m24: N(x.morti_2024), m25: N(x.morti_2025) }; }), geo: a[1] };
      });
    }
  };
})();
