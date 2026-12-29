/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-29 16:01",
  "sessionDate": "2026-12-29",
  "usSessionDate": "2026-12-28",
  "expectedOiDate": "2026-12-24",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -0.16% · VIX 15.43 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 23000",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-28",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7418.9702,
        "prev": 7430.9302,
        "chg": -11.96,
        "pct": -0.16,
        "date": "2026-12-28",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50481.9219,
        "prev": 50539.1484,
        "chg": -57.2266,
        "pct": -0.11,
        "date": "2026-12-28",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 25090.6309,
        "prev": 25187.1504,
        "chg": -96.5195,
        "pct": -0.38,
        "date": "2026-12-28",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 15.43,
        "prev": 14.82,
        "chg": 0.61,
        "pct": 4.12,
        "date": "2026-12-28",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 80.35,
        "prev": 79.89,
        "chg": 0.46,
        "pct": 0.58,
        "date": "2026-12-29",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.036,
        "prev": 5.028,
        "chg": 0.008,
        "pct": 0.16,
        "date": "2026-12-28",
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
    "date": "2026-12-28",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261228.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 40854,
    "putOI": 50586,
    "callOIChange": 462,
    "putOIChange": 377,
    "callPct": 44.7,
    "putPct": 55.3,
    "totalOI": 91440,
    "totalOIChange": 839,
    "pcRatio": 1.24,
    "settle": 22359,
    "settleChange": -368,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3253,
        "oiChange": 35
      },
      {
        "strike": 22000,
        "oi": 3201,
        "oiChange": -12
      },
      {
        "strike": 22600,
        "oi": 2940,
        "oiChange": 225
      },
      {
        "strike": 22800,
        "oi": 2630,
        "oiChange": 98
      },
      {
        "strike": 24600,
        "oi": 2224,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3483,
        "oiChange": -1
      },
      {
        "strike": 17000,
        "oi": 2790,
        "oiChange": 0
      },
      {
        "strike": 22600,
        "oi": 2720,
        "oiChange": 10
      },
      {
        "strike": 23000,
        "oi": 2069,
        "oiChange": -1
      },
      {
        "strike": 22000,
        "oi": 2055,
        "oiChange": 169
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-24",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261224.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 19894,
    "putOI": 25657,
    "callOIChange": -300,
    "putOIChange": -597,
    "callPct": 43.7,
    "putPct": 56.3,
    "totalOI": 45551,
    "totalOIChange": -897,
    "pcRatio": 1.29,
    "settle": 22727,
    "settleChange": 150,
    "callWalls": [
      {
        "strike": 23000,
        "oi": 1446,
        "oiChange": -9
      },
      {
        "strike": 22600,
        "oi": 1027,
        "oiChange": -96
      },
      {
        "strike": 24600,
        "oi": 1011,
        "oiChange": 0
      },
      {
        "strike": 22400,
        "oi": 909,
        "oiChange": -13
      },
      {
        "strike": 26000,
        "oi": 796,
        "oiChange": -1
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2700,
        "oiChange": -17
      },
      {
        "strike": 23000,
        "oi": 2283,
        "oiChange": -9
      },
      {
        "strike": 22400,
        "oi": 1778,
        "oiChange": -38
      },
      {
        "strike": 23400,
        "oi": 1191,
        "oiChange": 10
      },
      {
        "strike": 21600,
        "oi": 1049,
        "oiChange": 30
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-24"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-28",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261228.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 351.8,
        "volume": 116608,
        "callOI": 1411328,
        "putOI": 840675,
        "callWall": 500.0,
        "putWall": 350.0,
        "reason": "收市 351.8 · 認購牆 500.0 OI 45367 · 距認購牆 148.2 · 認沽牆 350.0 OI 26176 · 距認沽牆 1.8 · 成交 116608"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 81.2,
        "volume": 36720,
        "callOI": 1009659,
        "putOI": 876555,
        "callWall": 170.0,
        "putWall": 85.0,
        "reason": "收市 81.2 · 認購牆 170.0 OI 26159 · 距認購牆 88.8 · 認沽牆 85.0 OI 15797 · 距認沽牆 -3.8 · 成交 36720"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 23.94,
        "volume": 40041,
        "callOI": 604939,
        "putOI": 497073,
        "callWall": 30.0,
        "putWall": 23.0,
        "reason": "收市 23.94 · 認購牆 30.0 OI 19500 · 距認購牆 6.06 · 認沽牆 23.0 OI 16130 · 距認沽牆 0.94 · 成交 40041"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 69.8,
        "volume": 12974,
        "callOI": 482779,
        "putOI": 449789,
        "callWall": 90.0,
        "putWall": 70.0,
        "reason": "收市 69.8 · 認購牆 90.0 OI 17721 · 距認購牆 20.2 · 認沽牆 70.0 OI 22399 · 距認沽牆 -0.2 · 成交 12974"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 355.0,
        "volume": 10035,
        "callOI": 235709,
        "putOI": 167648,
        "callWall": 420.0,
        "putWall": 340.0,
        "reason": "收市 355.0 · 認購牆 420.0 OI 8764 · 距認購牆 65.0 · 認沽牆 340.0 OI 7270 · 距認沽牆 15.0 · 成交 10035"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 22.12,
        "volume": 22345,
        "callOI": 353944,
        "putOI": 221016,
        "callWall": 45.0,
        "putWall": 20.0,
        "reason": "收市 22.12 · 認購牆 45.0 OI 11892 · 距認購牆 22.88 · 認沽牆 20.0 OI 7709 · 距認沽牆 2.12 · 成交 22345"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-29 12:37",
    "source": "https://www.forexfactory.com/calendar",
    "items": [],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。",
    "恒指即月認購牆 22600 接近結算 22359，先當阻力地圖。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-24）"
  ]
};
