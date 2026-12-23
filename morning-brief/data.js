/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-23 15:00",
  "sessionDate": "2026-12-23",
  "usSessionDate": "2026-12-21",
  "expectedOiDate": "2026-12-22",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "恒指認購牆 22600 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": false,
    "stale": true,
    "asOf": "2026-12-21",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": true,
        "last": 7349.1602,
        "prev": 7301.3301,
        "chg": 47.8301,
        "pct": 0.66,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": true,
        "last": 49799.8281,
        "prev": 49574.6289,
        "chg": 225.1992,
        "pct": 0.45,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": true,
        "last": 25017.2793,
        "prev": 24888.1797,
        "chg": 129.0996,
        "pct": 0.52,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": true,
        "last": 17.0,
        "prev": 17.39,
        "chg": -0.39,
        "pct": -2.24,
        "date": "2026-12-21",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 83.49,
        "prev": 84.34,
        "chg": -0.85,
        "pct": -1.01,
        "date": "2026-12-23",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": true,
        "last": 5.01,
        "prev": 4.979,
        "chg": 0.031,
        "pct": 0.62,
        "date": "2026-12-21",
        "kind": "raw"
      }
    ],
    "status": "未能核實／未更新"
  },
  "hsi": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "恒指期權 HSI",
    "date": "2026-12-22",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261222.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 39411,
    "putOI": 48732,
    "callOIChange": 169,
    "putOIChange": 59,
    "callPct": 44.7,
    "putPct": 55.3,
    "totalOI": 88143,
    "totalOIChange": 228,
    "pcRatio": 1.24,
    "settle": 22289,
    "settleChange": 81,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 3314,
        "oiChange": 932
      },
      {
        "strike": 25000,
        "oi": 3246,
        "oiChange": 12
      },
      {
        "strike": 22000,
        "oi": 3223,
        "oiChange": -20
      },
      {
        "strike": 24600,
        "oi": 2379,
        "oiChange": -1
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3641,
        "oiChange": -6
      },
      {
        "strike": 17000,
        "oi": 2790,
        "oiChange": 0
      },
      {
        "strike": 22600,
        "oi": 2702,
        "oiChange": 38
      },
      {
        "strike": 23000,
        "oi": 2043,
        "oiChange": 0
      },
      {
        "strike": 21800,
        "oi": 1820,
        "oiChange": -5
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-22",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261222.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 22130,
    "putOI": 25751,
    "callOIChange": 377,
    "putOIChange": -123,
    "callPct": 46.2,
    "putPct": 53.8,
    "totalOI": 47881,
    "totalOIChange": 254,
    "pcRatio": 1.16,
    "settle": 22289,
    "settleChange": 81,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1320,
        "oiChange": 34
      },
      {
        "strike": 23000,
        "oi": 1293,
        "oiChange": 26
      },
      {
        "strike": 24600,
        "oi": 1172,
        "oiChange": -33
      },
      {
        "strike": 26000,
        "oi": 1017,
        "oiChange": 0
      },
      {
        "strike": 22400,
        "oi": 1009,
        "oiChange": 201
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2600,
        "oiChange": -8
      },
      {
        "strike": 23000,
        "oi": 2287,
        "oiChange": 1
      },
      {
        "strike": 22400,
        "oi": 1648,
        "oiChange": -25
      },
      {
        "strike": 23400,
        "oi": 1185,
        "oiChange": 0
      },
      {
        "strike": 21600,
        "oi": 1072,
        "oiChange": -36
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-22"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-22",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261222.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 344.6,
        "volume": 48367,
        "callOI": 1360065,
        "putOI": 835930,
        "callWall": 355.0,
        "putWall": 345.0,
        "reason": "收市 344.6 · 認購牆 355.0 OI 2907 · 距認購牆 10.4 · 認沽牆 345.0 OI 2209 · 距認沽牆 -0.4 · 成交 48367"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 81.5,
        "volume": 67862,
        "callOI": 997834,
        "putOI": 908844,
        "callWall": 85.0,
        "putWall": 79.0,
        "reason": "收市 81.5 · 認購牆 85.0 OI 1714 · 距認購牆 3.5 · 認沽牆 79.0 OI 2329 · 距認沽牆 2.5 · 成交 67862"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.46,
        "volume": 21612,
        "callOI": 601119,
        "putOI": 509310,
        "callWall": 25.5,
        "putWall": 24.0,
        "reason": "收市 24.46 · 認購牆 25.5 OI 1067 · 距認購牆 1.04 · 認沽牆 24.0 OI 533 · 距認沽牆 0.46 · 成交 21612"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 68.35,
        "volume": 20647,
        "callOI": 475895,
        "putOI": 450863,
        "callWall": 70.0,
        "putWall": 68.0,
        "reason": "收市 68.35 · 認購牆 70.0 OI 746 · 距認購牆 1.65 · 認沽牆 68.0 OI 833 · 距認沽牆 0.35 · 成交 20647"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 353.4,
        "volume": 16856,
        "callOI": 231741,
        "putOI": 168842,
        "callWall": 360.0,
        "putWall": 340.0,
        "reason": "收市 353.4 · 認購牆 360.0 OI 568 · 距認購牆 6.6 · 認沽牆 340.0 OI 1322 · 距認沽牆 13.4 · 成交 16856"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 22.74,
        "volume": 22688,
        "callOI": 350615,
        "putOI": 221600,
        "callWall": 25.5,
        "putWall": 23.0,
        "reason": "收市 22.74 · 認購牆 25.5 OI 2043 · 距認購牆 2.76 · 認沽牆 23.0 OI 774 · 距認沽牆 -0.26 · 成交 22688"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-23 11:18",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-23",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Core PCE Price Index m/m",
        "actual": "",
        "forecast": "0.2%",
        "previous": "0.3%"
      },
      {
        "date": "2026-12-23",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Final GDP q/q",
        "actual": "",
        "forecast": "4.3%",
        "previous": "4.3%"
      },
      {
        "date": "2026-12-23",
        "time": "21:30",
        "ccy": "USD",
        "impact": "med",
        "name": "Final GDP Price Index q/q",
        "actual": "",
        "forecast": "1.9%",
        "previous": "1.9%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "美股隔夜：未能核實／未更新",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-22）"
  ]
};
