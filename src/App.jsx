import React, { useState, useMemo } from "react";
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from "recharts";
import logo from "./logo.svg";

// ---------------------------------------------------------------------------
// Huisstijl Cijferdokter
// ---------------------------------------------------------------------------
const ROZEROOD = "#D31549";
const DONKERGRIJS = "#495663";
const LICHTGRIJS = "#92A8BD";

// ---------------------------------------------------------------------------
// Maanddata (Alpha Vantage, slotkoersen in USD, vanaf 2015-01)
// Relatief gebruikt, dus de valuta valt weg in de berekening.
// ---------------------------------------------------------------------------
const PRICES = {
  btc: {"2015-01":217.8,"2015-02":254.274,"2015-03":244.14,"2015-04":235.997,"2015-05":229.968,"2015-06":263.107,"2015-07":284.501,"2015-08":230.18,"2015-09":236.083,"2015-10":314.036,"2015-11":377.327,"2015-12":430.538,"2016-01":368.661,"2016-02":438.156,"2016-03":416.779,"2016-04":448.223,"2016-05":531.433,"2016-06":674.039,"2016-07":625.039,"2016-08":575.329,"2016-09":609.67,"2016-10":701.018,"2016-11":745.715,"2016-12":963.599,"2017-01":970.555,"2017-02":1179.74,"2017-03":1071.45,"2017-04":1347.91,"2017-05":2289.12,"2017-06":2483.7,"2017-07":2872.31,"2017-08":4704.98,"2017-09":4312.82021287,"2017-10":6443.11817384,"2017-11":10273.82556986,"2017-12":14033.56799337,"2018-01":10236.67506893,"2018-02":10412.02400787,"2018-03":6955.12451754,"2018-04":9240.33567949,"2018-05":7504.03858698,"2018-06":6376.56485532,"2018-07":7752.14449181,"2018-08":7018.26404986,"2018-09":6619.48081249,"2018-10":6298.83750111,"2018-11":4030.04449364,"2018-12":3746.12395254,"2019-01":3447.81276865,"2019-02":3845.2583128,"2019-03":4202.58839816,"2019-04":5305.98448213,"2019-05":8606.2786154,"2019-06":10912.25593404,"2019-07":10080.08612115,"2019-08":9609.78764737,"2019-09":8269.02868158,"2019-10":9154.92364847,"2019-11":7548.61348304,"2019-12":7202.62425073,"2020-01":9336.13288471,"2020-02":8569.46778472,"2020-03":6431.26241287,"2020-04":8607.32983212,"2020-05":9449.86091408,"2020-06":9145.560607,"2020-07":11334.58546549,"2020-08":11655.99869868,"2020-09":10766.81409456,"2020-10":13795.5265476,"2020-11":19721.87473021,"2020-12":28977.96181814,"2021-01":33136.13947086,"2021-02":44986.74483459,"2021-03":58719.4543697,"2021-04":57758.64693121,"2021-05":37303.7500887,"2021-06":35060.42896638,"2021-07":41700.99674168,"2021-08":47225.2696,"2021-09":43797.59220008,"2021-10":61339.97564069,"2021-11":57030.12565284,"2021-12":46304.9495942,"2022-01":38472.00623586,"2022-02":43181.1437,"2022-03":45540.82638714,"2022-04":37660.45292214,"2022-05":31852.83438319,"2022-06":19816.74635993,"2022-07":23314.4296,"2022-08":20046.9471,"2022-09":19449.60773627,"2022-10":20504.46022827,"2022-11":17188.63467961,"2022-12":16538.3479,"2023-01":23153.2004,"2023-02":23139.07679412,"2023-03":28467.19662927,"2023-04":29310.54,"2023-05":27225.77,"2023-06":30492.03,"2023-07":29225.93,"2023-08":25936.45,"2023-09":26967.11,"2023-10":34650.03,"2023-11":37715.02,"2023-12":42224.09,"2024-01":42611.24,"2024-02":61256.01,"2024-03":71216.98,"2024-04":60761.95,"2024-05":67576.21,"2024-06":62849.53,"2024-07":64665.98,"2024-08":58965.98,"2024-09":63290,"2024-10":70340.01,"2024-11":96436.01,"2024-12":93354.22,"2025-01":102411.26,"2025-02":84297.73,"2025-03":82534.32,"2025-04":94182.54,"2025-05":104645.87,"2025-06":107173.21,"2025-07":115761.13,"2025-08":108247.95,"2025-09":114067.71,"2025-10":109555.27,"2025-11":90369.51,"2025-12":87497.94,"2026-01":78648,"2026-02":66967.85,"2026-03":68221.85,"2026-04":76305.78,"2026-05":73575.17,"2026-06":62703.25},
  sp500: {"2015-01":165.0248,"2015-02":174.3,"2015-03":171.5556,"2015-04":173.2427,"2015-05":175.4699,"2015-06":171.9429,"2015-07":175.7511,"2015-08":164.9697,"2015-09":160.8471,"2015-10":174.5652,"2015-11":175.2032,"2015-12":172.1934,"2016-01":163.6204,"2016-02":163.4853,"2016-03":174.4785,"2016-04":175.1661,"2016-05":178.146,"2016-06":178.769,"2016-07":185.2889,"2016-08":185.5108,"2016-09":185.5253,"2016-10":182.3088,"2016-11":189.0248,"2016-12":192.8588,"2017-01":196.31,"2017-02":204.0233,"2017-03":204.28,"2017-04":206.3077,"2017-05":209.2193,"2017-06":210.5529,"2017-07":214.8806,"2017-08":215.5076,"2017-09":219.8481,"2017-10":225.0286,"2017-11":231.9068,"2017-12":234.7098,"2018-01":247.9379,"2018-02":238.9227,"2018-03":232.3726,"2018-04":233.5735,"2018-05":239.2515,"2018-06":240.6284,"2018-07":249.5428,"2018-08":257.5082,"2018-09":259.0399,"2018-10":241.1392,"2018-11":245.6121,"2018-12":224.0139,"2019-01":241.9497,"2019-02":249.7927,"2019-03":254.3087,"2019-04":264.6979,"2019-05":247.8178,"2019-06":265.064,"2019-07":269.0716,"2019-08":264.5665,"2019-09":269.7199,"2019-10":275.682,"2019-11":285.6612,"2019-12":293.955,"2020-01":293.8362,"2020-02":270.5745,"2020-03":236.8494,"2020-04":266.9253,"2020-05":279.6431,"2020-06":284.6098,"2020-07":301.3711,"2020-08":322.4058,"2020-09":310.3483,"2020-10":302.6103,"2020-11":335.5273,"2020-12":347.9639,"2021-01":344.418,"2021-02":353.9947,"2021-03":370.0679,"2021-04":389.6483,"2021-05":392.2068,"2021-06":401.0207,"2021-07":410.8106,"2021-08":423.0363,"2021-09":403.3333,"2021-10":431.6326,"2021-11":428.1645,"2021-12":447.9835,"2022-01":424.3562,"2022-02":411.8305,"2022-03":427.297,"2022-04":389.7936,"2022-05":390.6735,"2022-06":358.4549,"2022-07":391.4641,"2022-08":375.4916,"2022-09":340.79,"2022-10":368.4879,"2022-11":388.9727,"2022-12":366.5773,"2023-01":389.6304,"2023-02":379.834,"2023-03":393.9353,"2023-04":400.2285,"2023-05":402.076,"2023-06":428.1362,"2023-07":442.1505,"2023-08":434.9647,"2023-09":414.3503,"2023-10":405.3553,"2023-11":442.382,"2023-12":462.5823,"2024-01":469.9496,"2024-02":494.4748,"2024-03":510.6559,"2024-04":490.0664,"2024-05":514.8539,"2024-06":533.0203,"2024-07":539.4747,"2024-08":552.0798,"2024-09":563.6786,"2024-10":558.6485,"2024-11":591.9627,"2024-12":577.6966,"2025-01":593.2114,"2025-02":585.6807,"2025-03":553.046,"2025-04":548.251,"2025-05":582.7058,"2025-06":612.6532,"2025-07":626.7635,"2025-08":639.6244,"2025-09":662.3992,"2025-10":678.1891,"2025-11":679.5115,"2025-12":680.0358,"2026-01":690.058,"2026-02":684.0946,"2026-03":650.34,"2026-04":718.66,"2026-05":756.48,"2026-06":737.11},
  world: {"2015-01":56.8664,"2015-02":60.6673,"2015-03":59.7964,"2015-04":60.8626,"2015-05":61.1231,"2015-06":59.4671,"2015-07":61.032,"2015-08":57.0209,"2015-09":54.9947,"2015-10":58.8246,"2015-11":58.9894,"2015-12":57.9508,"2016-01":54.4121,"2016-02":54.0957,"2016-03":57.7593,"2016-04":58.3754,"2016-05":58.85,"2016-06":58.4104,"2016-07":60.8368,"2016-08":61.039,"2016-09":61.2159,"2016-10":59.9185,"2016-11":60.921,"2016-12":62.1878,"2017-01":63.9152,"2017-02":65.5916,"2017-03":66.2639,"2017-04":67.3786,"2017-05":68.7827,"2017-06":69.0647,"2017-07":70.7412,"2017-08":70.8014,"2017-09":72.2974,"2017-10":73.8364,"2017-11":75.2808,"2017-12":76.4659,"2018-01":80.432,"2018-02":76.9259,"2018-03":75.6154,"2018-04":76.1795,"2018-05":76.6829,"2018-06":76.8051,"2018-07":79.1147,"2018-08":80.0192,"2018-09":80.6163,"2018-10":74.8643,"2018-11":75.7074,"2018-12":69.9224,"2019-01":75.3215,"2019-02":77.5645,"2019-03":78.717,"2019-04":81.6426,"2019-05":76.9173,"2019-06":81.7945,"2019-07":82.5493,"2019-08":80.7341,"2019-09":82.4774,"2019-10":84.5803,"2019-11":86.9527,"2019-12":89.5964,"2020-01":88.644,"2020-02":81.3334,"2020-03":70.6848,"2020-04":78.3311,"2020-05":82.2676,"2020-06":84.4148,"2020-07":88.5467,"2020-08":94.3276,"2020-09":91.176,"2020-10":88.4367,"2020-11":99.8063,"2020-12":103.7305,"2021-01":102.8815,"2021-02":105.4469,"2021-03":109.341,"2021-04":114.0657,"2021-05":115.9021,"2021-06":117.7206,"2021-07":119.8226,"2021-08":122.7896,"2021-09":117.6183,"2021-10":124.4823,"2021-11":121.9339,"2021-12":126.8374,"2022-01":120.2762,"2022-02":116.7706,"2022-03":120.1262,"2022-04":110.0595,"2022-05":110.5469,"2022-06":101.0669,"2022-07":109.2843,"2022-08":104.282,"2022-09":94.5138,"2022-10":101.5775,"2022-11":109.1613,"2022-12":104.0604,"2023-01":111.4518,"2023-02":108.5657,"2023-03":112.0805,"2023-04":114.0998,"2023-05":112.9663,"2023-06":119.7597,"2023-07":123.626,"2023-08":120.8945,"2023-09":115.576,"2023-10":112.6329,"2023-11":122.895,"2023-12":129.0016,"2024-01":130.146,"2024-02":136.0423,"2024-03":140.5324,"2024-04":134.9658,"2024-05":141.3083,"2024-06":144.1999,"2024-07":146.6246,"2024-08":150.7407,"2024-09":153.4098,"2024-10":150.3007,"2024-11":157.5454,"2024-12":153.0788,"2025-01":158.1584,"2025-02":157.5087,"2025-03":150.7949,"2025-04":151.8778,"2025-05":160.7672,"2025-06":168.0161,"2025-07":169.7223,"2025-08":174.4638,"2025-09":180.0981,"2025-10":183.5401,"2025-11":184.165,"2025-12":185.77,"2026-01":189.63,"2026-02":190.84,"2026-03":180.02,"2026-04":196.55,"2026-05":204.93,"2026-06":200.34},
  gold: {"2015-01":123.45,"2015-02":116.16,"2015-03":113.66,"2015-04":113.47,"2015-05":114.1,"2015-06":112.37,"2015-07":104.93,"2015-08":108.82,"2015-09":106.86,"2015-10":109.3,"2015-11":101.92,"2015-12":101.46,"2016-01":106.9492,"2016-02":118.64,"2016-03":117.64,"2016-04":123.65,"2016-05":116.06,"2016-06":126.47,"2016-07":128.98,"2016-08":124.78,"2016-09":125.64,"2016-10":121.94,"2016-11":111.75,"2016-12":109.61,"2017-01":115.55,"2017-02":119.23,"2017-03":118.72,"2017-04":120.77,"2017-05":120.62,"2017-06":118.02,"2017-07":120.75,"2017-08":125.82,"2017-09":121.58,"2017-10":120.67,"2017-11":121.1,"2017-12":123.65,"2018-01":127.65,"2018-02":125,"2018-03":125.79,"2018-04":124.59,"2018-05":123.1,"2018-06":118.65,"2018-07":115.99,"2018-08":113.51,"2018-09":112.76,"2018-10":115.15,"2018-11":115.54,"2018-12":121.25,"2019-01":124.75,"2019-02":123.99,"2019-03":122.01,"2019-04":121.2,"2019-05":123.33,"2019-06":133.2,"2019-07":133.21,"2019-08":143.75,"2019-09":138.87,"2019-10":142.43,"2019-11":137.86,"2019-12":142.9,"2020-01":149.33,"2020-02":148.38,"2020-03":148.05,"2020-04":158.8,"2020-05":162.91,"2020-06":167.37,"2020-07":185.43,"2020-08":184.83,"2020-09":177.12,"2020-10":176.2,"2020-11":166.67,"2020-12":178.36,"2021-01":172.61,"2021-02":161.81,"2021-03":159.96,"2021-04":165.66,"2021-05":178.38,"2021-06":165.63,"2021-07":169.82,"2021-08":169.69,"2021-09":164.22,"2021-10":166.65,"2021-11":165.5,"2021-12":170.96,"2022-01":168.09,"2022-02":178.38,"2022-03":180.65,"2022-04":176.91,"2022-05":171.14,"2022-06":168.46,"2022-07":164.1,"2022-08":159.27,"2022-09":154.67,"2022-10":151.91,"2022-11":164.81,"2022-12":169.64,"2023-01":179.41,"2023-02":169.78,"2023-03":183.22,"2023-04":184.8,"2023-05":182.32,"2023-06":178.27,"2023-07":182.35,"2023-08":180.02,"2023-09":171.45,"2023-10":184.09,"2023-11":188.75,"2023-12":191.17,"2024-01":188.45,"2024-02":189.31,"2024-03":205.72,"2024-04":211.87,"2024-05":215.3,"2024-06":215.01,"2024-07":226.55,"2024-08":231.29,"2024-09":243.06,"2024-10":253.51,"2024-11":245.59,"2024-12":242.13,"2025-01":258.56,"2025-02":263.27,"2025-03":288.14,"2025-04":303.77,"2025-05":303.6,"2025-06":304.83,"2025-07":302.96,"2025-08":318.07,"2025-09":355.47,"2025-10":368.12,"2025-11":387.88,"2025-12":396.31,"2026-01":444.95,"2026-02":483.75,"2026-03":430.29,"2026-04":423.66,"2026-05":417.12,"2026-06":390.77},
  silver: {"2015-01":16.54,"2015-02":15.87,"2015-03":15.93,"2015-04":15.43,"2015-05":15.99,"2015-06":15.03,"2015-07":14.08,"2015-08":13.99,"2015-09":13.87,"2015-10":14.8,"2015-11":13.44,"2015-12":13.19,"2016-01":13.59,"2016-02":14.2,"2016-03":14.68,"2016-04":16.98,"2016-05":15.19,"2016-06":17.865,"2016-07":19.35,"2016-08":17.72,"2016-09":18.2,"2016-10":16.97,"2016-11":15.66,"2016-12":15.11,"2017-01":16.63,"2017-02":17.37,"2017-03":17.25,"2017-04":16.3,"2017-05":16.39,"2017-06":15.71,"2017-07":15.9,"2017-08":16.65,"2017-09":15.74,"2017-10":15.79,"2017-11":15.51,"2017-12":15.99,"2018-01":16.35,"2018-02":15.46,"2018-03":15.41,"2018-04":15.38,"2018-05":15.46,"2018-06":15.15,"2018-07":14.61,"2018-08":13.65,"2018-09":13.73,"2018-10":13.41,"2018-11":13.32,"2018-12":14.52,"2019-01":15.05,"2019-02":14.63,"2019-03":14.18,"2019-04":14.02,"2019-05":13.65,"2019-06":14.33,"2019-07":15.21,"2019-08":17.15,"2019-09":15.92,"2019-10":16.92,"2019-11":15.92,"2019-12":16.68,"2020-01":16.82,"2020-02":15.53,"2020-03":13.05,"2020-04":13.98,"2020-05":16.66,"2020-06":17.01,"2020-07":22.65,"2020-08":26.23,"2020-09":21.64,"2020-10":21.99,"2020-11":21.05,"2020-12":24.57,"2021-01":24.99,"2021-02":24.66,"2021-03":22.7,"2021-04":24.01,"2021-05":25.9,"2021-06":24.22,"2021-07":23.63,"2021-08":22.14,"2021-09":20.52,"2021-10":22.09,"2021-11":21.06,"2021-12":21.51,"2022-01":20.8,"2022-02":22.62,"2022-03":22.88,"2022-04":21.04,"2022-05":19.84,"2022-06":18.64,"2022-07":18.7,"2022-08":16.58,"2022-09":17.5,"2022-10":17.62,"2022-11":20.43,"2022-12":22.02,"2023-01":21.83,"2023-02":19.22,"2023-03":22.12,"2023-04":23,"2023-05":21.61,"2023-06":20.89,"2023-07":22.69,"2023-08":22.39,"2023-09":20.34,"2023-10":20.98,"2023-11":23.13,"2023-12":21.78,"2024-01":20.91,"2024-02":20.73,"2024-03":22.75,"2024-04":24.05,"2024-05":27.76,"2024-06":26.57,"2024-07":26.39,"2024-08":26.35,"2024-09":28.41,"2024-10":29.81,"2024-11":27.92,"2024-12":26.33,"2025-01":28.51,"2025-02":28.31,"2025-03":30.99,"2025-04":29.6,"2025-05":30,"2025-06":32.81,"2025-07":33.32,"2025-08":36.19,"2025-09":42.37,"2025-10":44.01,"2025-11":51.21,"2025-12":64.42,"2026-01":75.44,"2026-02":84.99,"2026-03":68.14,"2026-04":66.66,"2026-05":68.33,"2026-06":58.99},
};

// CBS consumentenprijzen, gemiddelde jaarinflatie Nederland (%).
// 2026 is een lopende schatting.
const INFLATIE = {
  2015: 0.6, 2016: 0.3, 2017: 1.4, 2018: 1.7, 2019: 2.6,
  2020: 1.3, 2021: 2.7, 2022: 10.0, 2023: 3.8, 2024: 3.3,
  2025: 3.3, 2026: 2.7,
};

// Portfolioweging volgens 40/30/20/10.
const WEGING = { btc: 0.40, sp500: 0.15, world: 0.15, gold: 0.10, silver: 0.10, cash: 0.10 };

const ALLE_MAANDEN = Object.keys(PRICES.btc).sort();
const LAATSTE = ALLE_MAANDEN[ALLE_MAANDEN.length - 1];

// Maandelijkse koopkrachtfactor afgeleid van de jaarinflatie.
function maandInflatie(maand) {
  const jaar = Number(maand.slice(0, 4));
  const jaarInfl = INFLATIE[jaar] ?? 2.5;
  return Math.pow(1 + jaarInfl / 100, 1 / 12);
}

function maandenVanaf(start) {
  return ALLE_MAANDEN.filter((m) => m >= start);
}

const euro = (n) =>
  "\u20ac " + Math.round(n).toLocaleString("nl-NL");

// ---------------------------------------------------------------------------
// Kernberekening
// ---------------------------------------------------------------------------
function bereken({ startBedrag, maandInleg, startMaand }) {
  const maanden = maandenVanaf(startMaand);
  if (maanden.length === 0) return null;

  let eenheden = { btc: 0, sp500: 0, world: 0, gold: 0, silver: 0 };
  let cash = 0;
  let nettoInleg = 0;
  let spaarNominaal = 0;

  const reeks = [];

  const koop = (bedrag, maand) => {
    for (const asset of ["btc", "sp500", "world", "gold", "silver"]) {
      const deel = bedrag * WEGING[asset];
      eenheden[asset] += deel / PRICES[asset][maand];
    }
    cash += bedrag * WEGING.cash;
  };

  maanden.forEach((maand, i) => {
    if (i === 0 && startBedrag > 0) {
      koop(startBedrag, maand);
      nettoInleg += startBedrag;
      spaarNominaal += startBedrag;
    }
    if (maandInleg > 0) {
      koop(maandInleg, maand);
      nettoInleg += maandInleg;
      spaarNominaal += maandInleg;
    }

    let waarde = cash;
    for (const asset of ["btc", "sp500", "world", "gold", "silver"]) {
      waarde += eenheden[asset] * PRICES[asset][maand];
    }

    reeks.push({
      maand,
      portfolio: Math.round(waarde),
      inleg: Math.round(nettoInleg),
      spaargeld: Math.round(spaarNominaal),
    });
  });

  // Koopkracht: elke storting veroudert vanaf zijn eigen inlegmaand.
  let reeleSpaar = 0;
  const reeksMetReeel = reeks.map((punt, i) => {
    if (i > 0) reeleSpaar = reeleSpaar / maandInflatie(punt.maand);
    const stortingDezeMaand = punt.spaargeld - (i > 0 ? reeks[i - 1].spaargeld : 0);
    reeleSpaar += stortingDezeMaand;
    return { ...punt, koopkracht: Math.round(reeleSpaar) };
  });

  const eind = reeksMetReeel[reeksMetReeel.length - 1];
  const koopkrachtVerlies = eind.spaargeld - eind.koopkracht;
  return {
    reeks: reeksMetReeel,
    nettoInleg: eind.inleg,
    portfolioWaarde: eind.portfolio,
    winst: eind.portfolio - eind.inleg,
    winstPct: eind.inleg > 0 ? ((eind.portfolio - eind.inleg) / eind.inleg) * 100 : 0,
    spaargeldNominaal: eind.spaargeld,
    koopkracht: eind.koopkracht,
    koopkrachtVerlies,
    koopkrachtVerliesPct: eind.spaargeld > 0 ? (koopkrachtVerlies / eind.spaargeld) * 100 : 0,
  };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------
export default function App() {
  const [modus, setModus] = useState("beide");
  const [startBedrag, setStartBedrag] = useState(10000);
  const [maandInleg, setMaandInleg] = useState(250);
  const [startJaar, setStartJaar] = useState(2018);
  const [startMaandNr, setStartMaandNr] = useState(1);

  const sb = modus === "maandelijks" ? 0 : startBedrag;
  const mi = modus === "eenmalig" ? 0 : maandInleg;
  const startMaand = `${startJaar}-${String(startMaandNr).padStart(2, "0")}`;

  const res = useMemo(
    () => bereken({ startBedrag: sb, maandInleg: mi, startMaand }),
    [sb, mi, startMaand]
  );

  const jaren = [];
  const laatsteJaar = Number(LAATSTE.slice(0, 4));
  for (let j = 2015; j <= laatsteJaar; j++) jaren.push(j);

  const MAANDNAMEN = [
    "januari", "februari", "maart", "april", "mei", "juni",
    "juli", "augustus", "september", "oktober", "november", "december",
  ];

  const geldigeMaanden = MAANDNAMEN.map((naam, idx) => {
    const nr = idx + 1;
    const ym = `${startJaar}-${String(nr).padStart(2, "0")}`;
    const geldig = ym >= "2015-01" && ym < LAATSTE;
    return { nr, naam, geldig };
  });

  const grafiekData = res
    ? res.reeks.map((p) => ({
        maand: p.maand,
        Portfolio: p.portfolio,
        "Netto inleg": p.inleg,
        "Spaargeld (koopkracht)": p.koopkracht,
      }))
    : [];

  function maakTicks(maxWaarde) {
    if (!maxWaarde || maxWaarde <= 0) return [0];
    const doelAantal = 5;
    const ruweStap = maxWaarde / doelAantal;
    const macht = Math.pow(10, Math.floor(Math.log10(ruweStap)));
    const genormaliseerd = ruweStap / macht;
    let mooi;
    if (genormaliseerd <= 1) mooi = 1;
    else if (genormaliseerd <= 2) mooi = 2;
    else if (genormaliseerd <= 2.5) mooi = 2.5;
    else if (genormaliseerd <= 5) mooi = 5;
    else mooi = 10;
    const stap = mooi * macht;
    const top = Math.ceil(maxWaarde / stap) * stap;
    const ticks = [];
    for (let t = 0; t <= top + 1; t += stap) ticks.push(Math.round(t));
    return ticks;
  }

  const maxWaarde = grafiekData.reduce(
    (m, p) => Math.max(m, p.Portfolio, p["Netto inleg"], p["Spaargeld (koopkracht)"]),
    0
  );
  const yTicks = maakTicks(maxWaarde);
  const yMax = yTicks[yTicks.length - 1];

  const kiesJaar = (j) => {
    setStartJaar(j);
    const ym = `${j}-${String(startMaandNr).padStart(2, "0")}`;
    if (ym >= LAATSTE) setStartMaandNr(1);
  };

  const wrap = {
    fontFamily: "Arial, sans-serif",
    color: DONKERGRIJS,
    maxWidth: 920,
    margin: "0 auto",
    padding: 20,
  };

  const card = {
    background: "#fff",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 2px 16px rgba(0,0,0,0.06)",
    marginBottom: 16,
  };

  const segBtn = (active) => ({
    flex: 1,
    padding: "10px 8px",
    border: "none",
    borderRadius: 8,
    fontFamily: "Arial, sans-serif",
    fontWeight: "bold",
    fontSize: 14,
    cursor: "pointer",
    background: active ? ROZEROOD : "#eef1f4",
    color: active ? "#fff" : DONKERGRIJS,
  });

  const label = { fontWeight: "bold", fontSize: 13, display: "block", marginBottom: 6 };
  const input = {
    width: "100%",
    padding: 10,
    fontSize: 15,
    border: "1px solid #cfd8dc",
    borderRadius: 8,
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  };

  return (
    <div style={{ background: "#f4f6f8", minHeight: "100vh", padding: "20px 0" }}>
      <div style={wrap}>
        <div style={{ marginBottom: 16 }}>
          <img
            src={logo}
            alt="Cijferdokter"
            style={{ height: 30, width: "auto", display: "block", marginLeft: "auto", marginBottom: 12 }}
          />
          <h1 style={{ color: ROZEROOD, margin: "0 0 4px", fontSize: 26 }}>
            Koopkracht-tijdmachine
          </h1>
          <p style={{ color: LICHTGRIJS, margin: 0, fontSize: 15 }}>
            Wat had je geld gedaan sinds {MAANDNAMEN[startMaandNr - 1]} {startJaar}?
          </p>
        </div>

        <div style={card}>
          <p style={{ margin: "0 0 10px", fontSize: 14, lineHeight: 1.6 }}>
            Vul in welk bedrag je had: een eenmalig startbedrag, een vast bedrag per
            maand, of allebei. Kies vanaf welke maand. De tool toont wat dat geld zou
            zijn geworden, verdeeld volgens de Cijferdokter-verdeling, en zet daar
            tegenover wat hetzelfde geld op een spaarrekening aan koopkracht verloor.
          </p>
          <p style={{ margin: "0 0 10px", fontSize: 14, lineHeight: 1.6 }}>
            Geld op de spaarrekening voelt veilig, maar het wordt elk jaar stilletjes
            minder waard. Inflatie vreet aan je koopkracht, terwijl je rente dat verlies
            niet bijhoudt. Een gespreid portfolio doet het tegenovergestelde: het laat
            je geld groeien in plaats van krimpen. De Cijferdokter-verdeling spreidt over
            40% Bitcoin, 30% aandelen (15% S&amp;P 500 en 15% wereldwijd), 20% edelmetaal
            (10% goud en 10% zilver) en 10% cash. Niet alles op een kaart, maar een mix
            die schokken opvangt en meebeweegt met de markt. Zet hieronder zelf de cijfers
            naast elkaar en zie het verschil tussen sparen en spreiden.
          </p>
          <p style={{ margin: 0, fontSize: 12, color: LICHTGRIJS, lineHeight: 1.5 }}>
            Rendement uit het verleden is geen garantie voor de toekomst.
          </p>
        </div>

        <div style={card}>
          <div style={{ display: "flex", gap: 8, marginBottom: 18 }}>
            <button style={segBtn(modus === "eenmalig")} onClick={() => setModus("eenmalig")}>
              Eenmalig bedrag
            </button>
            <button style={segBtn(modus === "maandelijks")} onClick={() => setModus("maandelijks")}>
              Maandelijkse inleg
            </button>
            <button style={segBtn(modus === "beide")} onClick={() => setModus("beide")}>
              Beide
            </button>
          </div>

          <div style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            {modus !== "maandelijks" && (
              <div style={{ flex: "1 1 200px" }}>
                <label style={label}>Eenmalig startbedrag</label>
                <input
                  style={input}
                  type="number"
                  min={0}
                  step={500}
                  value={startBedrag}
                  onChange={(e) => setStartBedrag(Math.max(0, Number(e.target.value)))}
                />
              </div>
            )}
            {modus !== "eenmalig" && (
              <div style={{ flex: "1 1 200px" }}>
                <label style={label}>Maandelijkse inleg</label>
                <input
                  style={input}
                  type="number"
                  min={0}
                  step={50}
                  value={maandInleg}
                  onChange={(e) => setMaandInleg(Math.max(0, Number(e.target.value)))}
                />
              </div>
            )}
            <div style={{ flex: "1 1 200px" }}>
              <label style={label}>Startpunt</label>
              <div style={{ display: "flex", gap: 8 }}>
                <select
                  style={{ ...input, flex: 1 }}
                  value={startMaandNr}
                  onChange={(e) => setStartMaandNr(Number(e.target.value))}
                >
                  {geldigeMaanden.map((m) => (
                    <option key={m.nr} value={m.nr} disabled={!m.geldig}>
                      {m.naam}
                    </option>
                  ))}
                </select>
                <select
                  style={{ ...input, flex: 1 }}
                  value={startJaar}
                  onChange={(e) => kiesJaar(Number(e.target.value))}
                >
                  {jaren.map((j) => (
                    <option key={j} value={j}>{j}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>

        {res && (
          <>
            <div style={{ display: "flex", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
              <div style={{ ...card, flex: "1 1 200px", marginBottom: 0 }}>
                <div style={{ fontSize: 13, color: LICHTGRIJS }}>Netto inleg</div>
                <div style={{ fontSize: 26, fontWeight: "bold" }}>{euro(res.nettoInleg)}</div>
                <div style={{ fontSize: 12, color: LICHTGRIJS }}>wat je erin stopte</div>
              </div>
              <div style={{ ...card, flex: "1 1 200px", marginBottom: 0, borderTop: `4px solid ${ROZEROOD}` }}>
                <div style={{ fontSize: 13, color: LICHTGRIJS }}>Portfolio nu</div>
                <div style={{ fontSize: 26, fontWeight: "bold", color: ROZEROOD }}>
                  {euro(res.portfolioWaarde)}
                </div>
                <div style={{ fontSize: 12, color: LICHTGRIJS }}>40/30/20/10</div>
              </div>
              <div style={{ ...card, flex: "1 1 200px", marginBottom: 0 }}>
                <div style={{ fontSize: 13, color: LICHTGRIJS }}>Winst</div>
                <div style={{ display: "flex", alignItems: "baseline", gap: 8 }}>
                  <div style={{
                    fontSize: 26, fontWeight: "bold",
                    color: res.winst >= 0 ? "#2e9e5b" : "#c0392b",
                  }}>
                    {res.winst >= 0 ? "+" : ""}{euro(res.winst)}
                  </div>
                  <div style={{
                    fontSize: 15, fontWeight: "bold",
                    color: res.winst >= 0 ? "#2e9e5b" : "#c0392b",
                  }}>
                    {res.winstPct >= 0 ? "+" : ""}{res.winstPct.toFixed(1).replace(".", ",")}%
                  </div>
                </div>
                <div style={{ fontSize: 12, color: LICHTGRIJS }}>waarde min inleg</div>
              </div>
            </div>

            <div style={{ ...card, background: "#fbe9ee", borderLeft: `5px solid #c0392b` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
                <div>
                  <div style={{ fontSize: 13, color: DONKERGRIJS }}>
                    Hetzelfde geld op de spaarrekening, koopkracht nu
                  </div>
                  <div style={{ fontSize: 30, fontWeight: "bold", color: "#c0392b" }}>
                    {euro(res.koopkracht)}
                  </div>
                  <div style={{ fontSize: 13, color: "#c0392b" }}>
                    van je {euro(res.spaargeldNominaal)} is {euro(res.koopkrachtVerlies)} aan
                    koopkracht verdampt
                  </div>
                </div>
                <div style={{ textAlign: "center", minWidth: 130 }}>
                  <div style={{ fontSize: 13, color: DONKERGRIJS }}>koopkrachtverlies</div>
                  <div style={{ fontSize: 48, fontWeight: "bold", color: "#c0392b", lineHeight: 1 }}>
                    -{res.koopkrachtVerliesPct.toFixed(1).replace(".", ",")}%
                  </div>
                </div>
              </div>
            </div>

            <div style={card}>
              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={grafiekData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e3e8ec" />
                  <XAxis
                    dataKey="maand"
                    tick={{ fontSize: 11, fill: LICHTGRIJS }}
                    interval={Math.max(0, Math.floor(grafiekData.length / 8))}
                  />
                  <YAxis
                    domain={[0, yMax]}
                    ticks={yTicks}
                    tick={{ fontSize: 11, fill: LICHTGRIJS }}
                    tickFormatter={(v) =>
                      v >= 1000
                        ? "\u20ac" + (v / 1000).toLocaleString("nl-NL") + "k"
                        : "\u20ac" + v
                    }
                  />
                  <Tooltip formatter={(v) => euro(v)} labelStyle={{ color: DONKERGRIJS }} />
                  <Legend wrapperStyle={{ fontSize: 13 }} />
                  <Line type="monotone" dataKey="Portfolio" stroke={ROZEROOD} strokeWidth={3} dot={false} />
                  <Line type="monotone" dataKey="Netto inleg" stroke={DONKERGRIJS} strokeWidth={2} dot={false} strokeDasharray="5 4" />
                  <Line type="monotone" dataKey="Spaargeld (koopkracht)" stroke="#c0392b" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>

            <p style={{ fontSize: 12, color: LICHTGRIJS, textAlign: "center", marginTop: 4 }}>
              Data t/m {LAATSTE}. Bedragen relatief berekend op slotkoersen. Cijferdokter.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
