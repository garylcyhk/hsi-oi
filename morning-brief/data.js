/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-17 15:01",
  "sessionDate": "2026-12-17",
  "usSessionDate": "2026-12-16",
  "expectedOiDate": "2026-12-16",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +1.17% · VIX 23.77 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-16",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 6974.0801,
        "prev": 6893.46,
        "chg": 80.6201,
        "pct": 1.17,
        "date": "2026-12-16",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 47916.4219,
        "prev": 47713.5117,
        "chg": 202.9102,
        "pct": 0.43,
        "date": "2026-12-16",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 23448.5,
        "prev": 23106.4297,
        "chg": 342.0703,
        "pct": 1.48,
        "date": "2026-12-16",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 23.77,
        "prev": 25.4,
        "chg": -1.63,
        "pct": -6.42,
        "date": "2026-12-16",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 79.78,
        "prev": 78.34,
        "chg": 1.44,
        "pct": 1.84,
        "date": "2026-12-17",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.895,
        "prev": 4.839,
        "chg": 0.056,
        "pct": 1.16,
        "date": "2026-12-16",
        "kind": "raw"
      }
    ],
    "status": null
  },
  "hsi": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "恒指期權 HSI",
    "date": "2026-12-16",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261216.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 33458,
    "putOI": 43164,
    "callOIChange": 109,
    "putOIChange": 1500,
    "callPct": 43.7,
    "putPct": 56.3,
    "totalOI": 76622,
    "totalOIChange": 1609,
    "pcRatio": 1.29,
    "settle": 21942,
    "settleChange": -213,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3178,
        "oiChange": 0
      },
      {
        "strike": 24600,
        "oi": 2383,
        "oiChange": -3
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 25400,
        "oi": 1839,
        "oiChange": 0
      },
      {
        "strike": 27000,
        "oi": 1739,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3495,
        "oiChange": -18
      },
      {
        "strike": 22600,
        "oi": 2675,
        "oiChange": 0
      },
      {
        "strike": 17000,
        "oi": 2511,
        "oiChange": -1
      },
      {
        "strike": 23000,
        "oi": 2171,
        "oiChange": -108
      },
      {
        "strike": 22800,
        "oi": 1506,
        "oiChange": 7
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-16",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261216.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 21991,
    "putOI": 24753,
    "callOIChange": 420,
    "putOIChange": 203,
    "callPct": 47.0,
    "putPct": 53.0,
    "totalOI": 46744,
    "totalOIChange": 623,
    "pcRatio": 1.13,
    "settle": 21942,
    "settleChange": -213,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1419,
        "oiChange": 9
      },
      {
        "strike": 23000,
        "oi": 1280,
        "oiChange": 11
      },
      {
        "strike": 24600,
        "oi": 1205,
        "oiChange": 0
      },
      {
        "strike": 26000,
        "oi": 1017,
        "oiChange": 1
      },
      {
        "strike": 24000,
        "oi": 963,
        "oiChange": -17
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2605,
        "oiChange": -6
      },
      {
        "strike": 23000,
        "oi": 2290,
        "oiChange": -1
      },
      {
        "strike": 22400,
        "oi": 1714,
        "oiChange": -27
      },
      {
        "strike": 23400,
        "oi": 1193,
        "oiChange": -5
      },
      {
        "strike": 21000,
        "oi": 1043,
        "oiChange": 146
      }
    ]
  },
  "cbbc": {
    "ok": false,
    "stale": true,
    "asOf": "2026-10-27",
    "published": "2026-10-28 08:05",
    "status": "未能核實／未更新",
    "source": "Issuer CBBC outstanding distribution (GS market-wide, HKEX-reported street qty)",
    "sourcePages": [
      {
        "name": "GS HSI CBBC OS",
        "url": "https://www.gswarrants.com.hk/en/market/hsi-cbbc-outstanding-distribution"
      },
      {
        "name": "SG 法興 街貨分佈",
        "url": "https://hk.warrants.com/tc/cbbc/outstanding-distribution"
      },
      {
        "name": "UBS Index CBBC OS",
        "url": "https://warrants.ubs.com/en/cbbc/index-cbbc-outstanding"
      }
    ],
    "note": "最新街貨欄 2026-10-27，預期 2026-12-16"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-16",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261216.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 342.4,
        "volume": 86201,
        "callOI": 1348521,
        "putOI": 844492,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 342.4 · 認購牆 360.0 OI 2630 · 距認購牆 17.6 · 認沽牆 345.0 OI 4022 · 距認沽牆 -2.6 · 成交 86201"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 82.1,
        "volume": 44436,
        "callOI": 974218,
        "putOI": 908557,
        "callWall": 84.0,
        "putWall": 80.0,
        "reason": "收市 82.1 · 認購牆 84.0 OI 1416 · 距認購牆 1.9 · 認沽牆 80.0 OI 1064 · 距認沽牆 2.1 · 成交 44436"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.64,
        "volume": 49916,
        "callOI": 587936,
        "putOI": 517337,
        "callWall": 25.0,
        "putWall": 23.0,
        "reason": "收市 24.64 · 認購牆 25.0 OI 2243 · 距認購牆 0.36 · 認沽牆 23.0 OI 647 · 距認沽牆 1.64 · 成交 49916"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 68.95,
        "volume": 34863,
        "callOI": 467554,
        "putOI": 468625,
        "callWall": 70.0,
        "putWall": 69.0,
        "reason": "收市 68.95 · 認購牆 70.0 OI 799 · 距認購牆 1.05 · 認沽牆 69.0 OI 286 · 距認沽牆 -0.05 · 成交 34863"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 351.6,
        "volume": 9359,
        "callOI": 223101,
        "putOI": 166174,
        "callWall": 360.0,
        "putWall": 350.0,
        "reason": "收市 351.6 · 認購牆 360.0 OI 625 · 距認購牆 8.4 · 認沽牆 350.0 OI 636 · 距認沽牆 1.6 · 成交 9359"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 21.2,
        "volume": 7472,
        "callOI": 330839,
        "putOI": 207810,
        "callWall": 22.0,
        "putWall": 21.0,
        "reason": "收市 21.2 · 認購牆 22.0 OI 2061 · 距認購牆 0.8 · 認沽牆 21.0 OI 379 · 距認沽牆 0.2 · 成交 7472"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-17 11:14",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-17",
        "time": "08:30",
        "ccy": "AUD",
        "impact": "high",
        "name": "Employment Change",
        "actual": "",
        "forecast": "21.5K",
        "previous": "-43.5K"
      },
      {
        "date": "2026-12-17",
        "time": "08:30",
        "ccy": "AUD",
        "impact": "high",
        "name": "Unemployment Rate",
        "actual": "",
        "forecast": "4.9%",
        "previous": "4.9%"
      },
      {
        "date": "2026-12-17",
        "time": "21:30",
        "ccy": "USD",
        "impact": "med",
        "name": "Philly Fed Manufacturing Index",
        "actual": "",
        "forecast": "12.3",
        "previous": "6.3"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普上升超過 0.8%，開市或有跳空；先讀牆位，不追第一跳。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-16）"
  ]
};
