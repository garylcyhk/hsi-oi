/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-21 15:03",
  "sessionDate": "2026-12-21",
  "usSessionDate": "2026-12-18",
  "expectedOiDate": "2026-12-18",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +1.46% · VIX 17.39 · 恒指認購牆 22000 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-18",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7301.3301,
        "prev": 7196.6001,
        "chg": 104.73,
        "pct": 1.46,
        "date": "2026-12-18",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 49574.6289,
        "prev": 48973.7891,
        "chg": 600.8398,
        "pct": 1.23,
        "date": "2026-12-18",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24888.1797,
        "prev": 24420.1797,
        "chg": 468.0,
        "pct": 1.92,
        "date": "2026-12-18",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 17.39,
        "prev": 20.38,
        "chg": -2.99,
        "pct": -14.67,
        "date": "2026-12-18",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 80.72,
        "prev": 81.25,
        "chg": -0.53,
        "pct": -0.65,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.979,
        "prev": 4.971,
        "chg": 0.008,
        "pct": 0.16,
        "date": "2026-12-18",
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
    "date": "2026-12-18",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261218.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 38527,
    "putOI": 45481,
    "callOIChange": 2986,
    "putOIChange": 691,
    "callPct": 45.9,
    "putPct": 54.1,
    "totalOI": 84008,
    "totalOIChange": 3677,
    "pcRatio": 1.18,
    "settle": 22047,
    "settleChange": 107,
    "callWalls": [
      {
        "strike": 22000,
        "oi": 3246,
        "oiChange": 2882
      },
      {
        "strike": 25000,
        "oi": 3178,
        "oiChange": 0
      },
      {
        "strike": 24600,
        "oi": 2380,
        "oiChange": -3
      },
      {
        "strike": 22600,
        "oi": 2114,
        "oiChange": 11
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
        "oi": 3503,
        "oiChange": 7
      },
      {
        "strike": 22600,
        "oi": 2673,
        "oiChange": -1
      },
      {
        "strike": 17000,
        "oi": 2586,
        "oiChange": 73
      },
      {
        "strike": 23000,
        "oi": 2043,
        "oiChange": -72
      },
      {
        "strike": 20200,
        "oi": 1800,
        "oiChange": 0
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-18",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261218.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 21636,
    "putOI": 25442,
    "callOIChange": 4,
    "putOIChange": 322,
    "callPct": 46.0,
    "putPct": 54.0,
    "totalOI": 47078,
    "totalOIChange": 326,
    "pcRatio": 1.18,
    "settle": 22047,
    "settleChange": 107,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1412,
        "oiChange": -7
      },
      {
        "strike": 24600,
        "oi": 1205,
        "oiChange": 0
      },
      {
        "strike": 23000,
        "oi": 1179,
        "oiChange": -68
      },
      {
        "strike": 26000,
        "oi": 1017,
        "oiChange": 0
      },
      {
        "strike": 24000,
        "oi": 951,
        "oiChange": -1
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2602,
        "oiChange": 0
      },
      {
        "strike": 23000,
        "oi": 2289,
        "oiChange": 0
      },
      {
        "strike": 22400,
        "oi": 1700,
        "oiChange": -3
      },
      {
        "strike": 23400,
        "oi": 1189,
        "oiChange": -4
      },
      {
        "strike": 21000,
        "oi": 1046,
        "oiChange": -21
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-18"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-18",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261218.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 341.0,
        "volume": 64369,
        "callOI": 1361062,
        "putOI": 847775,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 341.0 · 認購牆 360.0 OI 2555 · 距認購牆 19.0 · 認沽牆 345.0 OI 3722 · 距認沽牆 -4.0 · 成交 64369"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 81.45,
        "volume": 45023,
        "callOI": 986385,
        "putOI": 898654,
        "callWall": 95.0,
        "putWall": 80.0,
        "reason": "收市 81.45 · 認購牆 95.0 OI 1410 · 距認購牆 13.55 · 認沽牆 80.0 OI 1240 · 距認沽牆 1.45 · 成交 45023"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.22,
        "volume": 17839,
        "callOI": 594596,
        "putOI": 514184,
        "callWall": 25.0,
        "putWall": 23.0,
        "reason": "收市 24.22 · 認購牆 25.0 OI 2584 · 距認購牆 0.78 · 認沽牆 23.0 OI 980 · 距認沽牆 1.22 · 成交 17839"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 67.35,
        "volume": 15626,
        "callOI": 470228,
        "putOI": 454380,
        "callWall": 70.0,
        "putWall": 66.0,
        "reason": "收市 67.35 · 認購牆 70.0 OI 806 · 距認購牆 2.65 · 認沽牆 66.0 OI 410 · 距認沽牆 1.35 · 成交 15626"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 351.6,
        "volume": 9177,
        "callOI": 226384,
        "putOI": 168164,
        "callWall": 360.0,
        "putWall": 350.0,
        "reason": "收市 351.6 · 認購牆 360.0 OI 600 · 距認購牆 8.4 · 認沽牆 350.0 OI 440 · 距認沽牆 1.6 · 成交 9177"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 21.32,
        "volume": 7003,
        "callOI": 334753,
        "putOI": 212415,
        "callWall": 22.0,
        "putWall": 20.0,
        "reason": "收市 21.32 · 認購牆 22.0 OI 1988 · 距認購牆 0.68 · 認沽牆 20.0 OI 298 · 距認沽牆 1.32 · 成交 7003"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-21 10:00",
    "source": "https://www.forexfactory.com/calendar",
    "items": [],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普上升超過 0.8%，開市或有跳空；先讀牆位，不追第一跳。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-18）"
  ]
};
