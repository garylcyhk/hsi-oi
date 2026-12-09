/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-09 20:33",
  "sessionDate": "2026-12-09",
  "usSessionDate": "2026-12-08",
  "expectedOiDate": "2026-12-08",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +0.48% · VIX 22.66 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-08",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7257.0801,
        "prev": 7222.54,
        "chg": 34.54,
        "pct": 0.48,
        "date": "2026-12-08",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50738.8008,
        "prev": 50420.6094,
        "chg": 318.1914,
        "pct": 0.63,
        "date": "2026-12-08",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24026.1094,
        "prev": 23826.0391,
        "chg": 200.0703,
        "pct": 0.84,
        "date": "2026-12-08",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 22.66,
        "prev": 21.83,
        "chg": 0.83,
        "pct": 3.8,
        "date": "2026-12-09",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 82.46,
        "prev": 82.29,
        "chg": 0.17,
        "pct": 0.21,
        "date": "2026-12-09",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.004,
        "prev": 5.004,
        "chg": 0.0,
        "pct": 0.0,
        "date": "2026-12-08",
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
    "date": "2026-12-08",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261208.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 32549,
    "putOI": 38826,
    "callOIChange": 226,
    "putOIChange": 1608,
    "callPct": 45.6,
    "putPct": 54.4,
    "totalOI": 71375,
    "totalOIChange": 1834,
    "pcRatio": 1.19,
    "settle": 22558,
    "settleChange": 177,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3137,
        "oiChange": 5
      },
      {
        "strike": 24600,
        "oi": 2368,
        "oiChange": -11
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 25400,
        "oi": 1831,
        "oiChange": 20
      },
      {
        "strike": 23000,
        "oi": 1793,
        "oiChange": 45
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3457,
        "oiChange": 156
      },
      {
        "strike": 22600,
        "oi": 2685,
        "oiChange": 17
      },
      {
        "strike": 17000,
        "oi": 2475,
        "oiChange": 8
      },
      {
        "strike": 23000,
        "oi": 2384,
        "oiChange": -10
      },
      {
        "strike": 22800,
        "oi": 1509,
        "oiChange": 1
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-08",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261208.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 21203,
    "putOI": 24548,
    "callOIChange": 104,
    "putOIChange": -99,
    "callPct": 46.3,
    "putPct": 53.7,
    "totalOI": 45751,
    "totalOIChange": 5,
    "pcRatio": 1.16,
    "settle": 22558,
    "settleChange": 177,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1240,
        "oiChange": -107
      },
      {
        "strike": 23000,
        "oi": 1226,
        "oiChange": 38
      },
      {
        "strike": 24400,
        "oi": 1167,
        "oiChange": 6
      },
      {
        "strike": 22800,
        "oi": 1144,
        "oiChange": -37
      },
      {
        "strike": 24000,
        "oi": 1119,
        "oiChange": 29
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2624,
        "oiChange": 6
      },
      {
        "strike": 23000,
        "oi": 2299,
        "oiChange": 1
      },
      {
        "strike": 22400,
        "oi": 1841,
        "oiChange": -122
      },
      {
        "strike": 22000,
        "oi": 1343,
        "oiChange": 55
      },
      {
        "strike": 23400,
        "oi": 1198,
        "oiChange": -5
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-08"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-08",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261208.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 349.4,
        "volume": 100311,
        "callOI": 1297575,
        "putOI": 892128,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 349.4 · 認購牆 360.0 OI 4992 · 距認購牆 10.6 · 認沽牆 345.0 OI 10941 · 距認沽牆 4.4 · 成交 100311"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 85.8,
        "volume": 28742,
        "callOI": 932637,
        "putOI": 955324,
        "callWall": 88.0,
        "putWall": 84.0,
        "reason": "收市 85.8 · 認購牆 88.0 OI 2073 · 距認購牆 2.2 · 認沽牆 84.0 OI 1914 · 距認沽牆 1.8 · 成交 28742"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.96,
        "volume": 20250,
        "callOI": 580341,
        "putOI": 515633,
        "callWall": 24.5,
        "putWall": 24.0,
        "reason": "收市 24.96 · 認購牆 24.5 OI 925 · 距認購牆 -0.46 · 認沽牆 24.0 OI 693 · 距認沽牆 0.96 · 成交 20250"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 67.8,
        "volume": 28569,
        "callOI": 460156,
        "putOI": 475329,
        "callWall": 68.0,
        "putWall": 64.0,
        "reason": "收市 67.8 · 認購牆 68.0 OI 1476 · 距認購牆 0.2 · 認沽牆 64.0 OI 1148 · 距認沽牆 3.8 · 成交 28569"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 368.4,
        "volume": 15549,
        "callOI": 217916,
        "putOI": 173681,
        "callWall": 375.0,
        "putWall": 360.0,
        "reason": "收市 368.4 · 認購牆 375.0 OI 1373 · 距認購牆 6.6 · 認沽牆 360.0 OI 923 · 距認沽牆 8.4 · 成交 15549"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 20.9,
        "volume": 7293,
        "callOI": 304696,
        "putOI": 206442,
        "callWall": 21.5,
        "putWall": 20.5,
        "reason": "收市 20.9 · 認購牆 21.5 OI 589 · 距認購牆 0.6 · 認沽牆 20.5 OI 2285 · 距認沽牆 0.4 · 成交 7293"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-09 15:39",
    "source": "https://www.forexfactory.com/calendar",
    "items": [],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-08）"
  ]
};
