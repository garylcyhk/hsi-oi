/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-07 17:39",
  "sessionDate": "2026-12-07",
  "usSessionDate": "2026-12-04",
  "expectedOiDate": "2026-12-04",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -1.47% · VIX 21.33 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-04",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7297.0698,
        "prev": 7405.98,
        "chg": -108.9102,
        "pct": -1.47,
        "date": "2026-12-04",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50760.7891,
        "prev": 51156.8711,
        "chg": -396.082,
        "pct": -0.77,
        "date": "2026-12-04",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24186.7793,
        "prev": 24773.0195,
        "chg": -586.2402,
        "pct": -2.37,
        "date": "2026-12-04",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 21.33,
        "prev": 21.67,
        "chg": -0.34,
        "pct": -1.57,
        "date": "2026-12-07",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 83.85,
        "prev": 83.15,
        "chg": 0.7,
        "pct": 0.84,
        "date": "2026-12-07",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.022,
        "prev": 5.076,
        "chg": -0.054,
        "pct": -1.06,
        "date": "2026-12-04",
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
    "date": "2026-12-04",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261204.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 31988,
    "putOI": 36433,
    "callOIChange": -275,
    "putOIChange": 667,
    "callPct": 46.8,
    "putPct": 53.2,
    "totalOI": 68421,
    "totalOIChange": 392,
    "pcRatio": 1.14,
    "settle": 22263,
    "settleChange": -249,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3120,
        "oiChange": 5
      },
      {
        "strike": 24600,
        "oi": 2350,
        "oiChange": -1
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 25400,
        "oi": 1755,
        "oiChange": 1
      },
      {
        "strike": 27000,
        "oi": 1753,
        "oiChange": -10
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3287,
        "oiChange": -4
      },
      {
        "strike": 22600,
        "oi": 2668,
        "oiChange": -65
      },
      {
        "strike": 17000,
        "oi": 2417,
        "oiChange": -3
      },
      {
        "strike": 23000,
        "oi": 2369,
        "oiChange": 148
      },
      {
        "strike": 22800,
        "oi": 1511,
        "oiChange": 14
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-04",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261204.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 21206,
    "putOI": 24168,
    "callOIChange": 47,
    "putOIChange": 111,
    "callPct": 46.7,
    "putPct": 53.3,
    "totalOI": 45374,
    "totalOIChange": 158,
    "pcRatio": 1.14,
    "settle": 22263,
    "settleChange": -249,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1294,
        "oiChange": 70
      },
      {
        "strike": 23000,
        "oi": 1233,
        "oiChange": -12
      },
      {
        "strike": 24400,
        "oi": 1213,
        "oiChange": -47
      },
      {
        "strike": 22800,
        "oi": 1194,
        "oiChange": 23
      },
      {
        "strike": 24000,
        "oi": 1108,
        "oiChange": 44
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2621,
        "oiChange": -37
      },
      {
        "strike": 23000,
        "oi": 2296,
        "oiChange": 14
      },
      {
        "strike": 22400,
        "oi": 1908,
        "oiChange": 67
      },
      {
        "strike": 22000,
        "oi": 1368,
        "oiChange": 32
      },
      {
        "strike": 23400,
        "oi": 1205,
        "oiChange": 12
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-04"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-04",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261204.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 334.4,
        "volume": 86850,
        "callOI": 1296276,
        "putOI": 879849,
        "callWall": 350.0,
        "putWall": 315.0,
        "reason": "收市 334.4 · 認購牆 350.0 OI 5550 · 距認購牆 15.6 · 認沽牆 315.0 OI 2362 · 距認沽牆 19.4 · 成交 86850"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 83.75,
        "volume": 50131,
        "callOI": 935037,
        "putOI": 964082,
        "callWall": 87.0,
        "putWall": 80.0,
        "reason": "收市 83.75 · 認購牆 87.0 OI 2360 · 距認購牆 3.25 · 認沽牆 80.0 OI 2868 · 距認沽牆 3.75 · 成交 50131"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.02,
        "volume": 37432,
        "callOI": 580585,
        "putOI": 517620,
        "callWall": 29.5,
        "putWall": 22.5,
        "reason": "收市 24.02 · 認購牆 29.5 OI 1610 · 距認購牆 5.48 · 認沽牆 22.5 OI 782 · 距認沽牆 1.52 · 成交 37432"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 63.95,
        "volume": 25902,
        "callOI": 465429,
        "putOI": 478388,
        "callWall": 76.0,
        "putWall": 63.0,
        "reason": "收市 63.95 · 認購牆 76.0 OI 1196 · 距認購牆 12.05 · 認沽牆 63.0 OI 1885 · 距認沽牆 0.95 · 成交 25902"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 362.2,
        "volume": 22340,
        "callOI": 219465,
        "putOI": 172077,
        "callWall": 380.0,
        "putWall": 305.0,
        "reason": "收市 362.2 · 認購牆 380.0 OI 1428 · 距認購牆 17.8 · 認沽牆 305.0 OI 530 · 距認沽牆 57.2 · 成交 22340"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 20.82,
        "volume": 20143,
        "callOI": 303127,
        "putOI": 212763,
        "callWall": 22.0,
        "putWall": 20.5,
        "reason": "收市 20.82 · 認購牆 22.0 OI 659 · 距認購牆 1.18 · 認沽牆 20.5 OI 1715 · 距認沽牆 0.32 · 成交 20143"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-07 12:14",
    "source": "https://www.forexfactory.com/calendar",
    "items": [],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普下跌超過 0.8%，開市區間或較闊；無方向優勢。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-04）"
  ]
};
