/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-16 20:12",
  "sessionDate": "2026-12-16",
  "usSessionDate": "2026-12-14",
  "expectedOiDate": "2026-12-15",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "恒指認購牆 25000 · 認沽牆 20000",
  "us": {
    "ok": false,
    "stale": true,
    "asOf": "2026-12-14",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": true,
        "last": 6984.5801,
        "prev": 7066.1699,
        "chg": -81.5898,
        "pct": -1.15,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": true,
        "last": 48499.5508,
        "prev": 48993.8789,
        "chg": -494.3281,
        "pct": -1.01,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": true,
        "last": 23308.75,
        "prev": 23587.9609,
        "chg": -279.2109,
        "pct": -1.18,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 24.58,
        "prev": 24.61,
        "chg": -0.03,
        "pct": -0.12,
        "date": "2026-12-16",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 77.02,
        "prev": 76.08,
        "chg": 0.94,
        "pct": 1.24,
        "date": "2026-12-16",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": true,
        "last": 4.859,
        "prev": 4.883,
        "chg": -0.024,
        "pct": -0.49,
        "date": "2026-12-14",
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
    "date": "2026-12-15",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261215.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 33349,
    "putOI": 41664,
    "callOIChange": 291,
    "putOIChange": 91,
    "callPct": 44.5,
    "putPct": 55.5,
    "totalOI": 75013,
    "totalOIChange": 382,
    "pcRatio": 1.25,
    "settle": 22155,
    "settleChange": -140,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3178,
        "oiChange": -5
      },
      {
        "strike": 24600,
        "oi": 2386,
        "oiChange": 0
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
        "oiChange": -1
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3513,
        "oiChange": -32
      },
      {
        "strike": 22600,
        "oi": 2675,
        "oiChange": -3
      },
      {
        "strike": 17000,
        "oi": 2512,
        "oiChange": 20
      },
      {
        "strike": 23000,
        "oi": 2279,
        "oiChange": -89
      },
      {
        "strike": 21000,
        "oi": 1566,
        "oiChange": 75
      }
    ]
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-12-11",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261211.htm",
    "note": "最新檔為 2026-12-11，預期 2026-12-15"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-15"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-15",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261215.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 345.4,
        "volume": 51564,
        "callOI": 1338415,
        "putOI": 867171,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 345.4 · 認購牆 360.0 OI 2622 · 距認購牆 14.6 · 認沽牆 345.0 OI 4044 · 距認沽牆 0.4 · 成交 51564"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 83.75,
        "volume": 57691,
        "callOI": 967673,
        "putOI": 932464,
        "callWall": 89.0,
        "putWall": 80.0,
        "reason": "收市 83.75 · 認購牆 89.0 OI 1990 · 距認購牆 5.25 · 認沽牆 80.0 OI 1157 · 距認沽牆 3.75 · 成交 57691"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 25.1,
        "volume": 98749,
        "callOI": 588232,
        "putOI": 519827,
        "callWall": 25.0,
        "putWall": 25.0,
        "reason": "收市 25.1 · 認購牆 25.0 OI 2042 · 距認購牆 -0.1 · 認沽牆 25.0 OI 502 · 距認沽牆 0.1 · 成交 98749"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 70.45,
        "volume": 14495,
        "callOI": 463190,
        "putOI": 467636,
        "callWall": 75.0,
        "putWall": 69.0,
        "reason": "收市 70.45 · 認購牆 75.0 OI 633 · 距認購牆 4.55 · 認沽牆 69.0 OI 244 · 距認沽牆 1.45 · 成交 14495"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 353.6,
        "volume": 14262,
        "callOI": 221508,
        "putOI": 171899,
        "callWall": 360.0,
        "putWall": 350.0,
        "reason": "收市 353.6 · 認購牆 360.0 OI 630 · 距認購牆 6.4 · 認沽牆 350.0 OI 667 · 距認沽牆 3.6 · 成交 14262"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 21.46,
        "volume": 10790,
        "callOI": 329318,
        "putOI": 207865,
        "callWall": 22.0,
        "putWall": 21.0,
        "reason": "收市 21.46 · 認購牆 22.0 OI 2013 · 距認購牆 0.54 · 認沽牆 21.0 OI 400 · 距認沽牆 0.46 · 成交 10790"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-16 18:11",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-16",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Core Retail Sales m/m",
        "actual": "",
        "forecast": "-0.1%",
        "previous": "0.6%"
      },
      {
        "date": "2026-12-16",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Retail Sales m/m",
        "actual": "",
        "forecast": "0.0%",
        "previous": "0.2%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。"
  ],
  "missing": [
    "美股隔夜：未能核實／未更新",
    "小恒期權：未能核實／未更新（最新檔為 2026-12-11，預期 2026-12-15）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-15）"
  ]
};
