/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-14 23:28",
  "sessionDate": "2026-12-14",
  "usSessionDate": "2026-12-14",
  "expectedOiDate": "2026-12-11",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +0.66% · VIX 22.65 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-14",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7112.54,
        "prev": 7066.1699,
        "chg": 46.3701,
        "pct": 0.66,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 49107.0312,
        "prev": 48993.8789,
        "chg": 113.1523,
        "pct": 0.23,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 23825.3203,
        "prev": 23587.9609,
        "chg": 237.3594,
        "pct": 1.01,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 22.65,
        "prev": 23.25,
        "chg": -0.6,
        "pct": -2.58,
        "date": "2026-12-14",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 78.0,
        "prev": 77.2,
        "chg": 0.8,
        "pct": 1.04,
        "date": "2026-12-14",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.893,
        "prev": 4.883,
        "chg": 0.01,
        "pct": 0.2,
        "date": "2026-12-14",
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
    "date": "2026-12-11",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261211.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 33001,
    "putOI": 40990,
    "callOIChange": 114,
    "putOIChange": 977,
    "callPct": 44.6,
    "putPct": 55.4,
    "totalOI": 73991,
    "totalOIChange": 1091,
    "pcRatio": 1.24,
    "settle": 22210,
    "settleChange": -190,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3195,
        "oiChange": -4
      },
      {
        "strike": 24600,
        "oi": 2374,
        "oiChange": 0
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 23000,
        "oi": 1842,
        "oiChange": -19
      },
      {
        "strike": 25400,
        "oi": 1838,
        "oiChange": -1
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3522,
        "oiChange": -205
      },
      {
        "strike": 22600,
        "oi": 2681,
        "oiChange": -9
      },
      {
        "strike": 17000,
        "oi": 2489,
        "oiChange": 11
      },
      {
        "strike": 23000,
        "oi": 2369,
        "oiChange": -8
      },
      {
        "strike": 22800,
        "oi": 1515,
        "oiChange": 1
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-11",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261211.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 21809,
    "putOI": 24510,
    "callOIChange": 247,
    "putOIChange": -632,
    "callPct": 47.1,
    "putPct": 52.9,
    "totalOI": 46319,
    "totalOIChange": -385,
    "pcRatio": 1.12,
    "settle": 22210,
    "settleChange": -190,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1336,
        "oiChange": 80
      },
      {
        "strike": 23000,
        "oi": 1285,
        "oiChange": -135
      },
      {
        "strike": 24600,
        "oi": 1198,
        "oiChange": 48
      },
      {
        "strike": 22800,
        "oi": 1056,
        "oiChange": -93
      },
      {
        "strike": 24000,
        "oi": 1051,
        "oiChange": -14
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2619,
        "oiChange": -7
      },
      {
        "strike": 23000,
        "oi": 2294,
        "oiChange": -7
      },
      {
        "strike": 22400,
        "oi": 1747,
        "oiChange": -74
      },
      {
        "strike": 22000,
        "oi": 1290,
        "oiChange": -143
      },
      {
        "strike": 23400,
        "oi": 1199,
        "oiChange": 1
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-11"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-11",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261211.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 347.2,
        "volume": 113243,
        "callOI": 1335281,
        "putOI": 897256,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 347.2 · 認購牆 360.0 OI 4841 · 距認購牆 12.8 · 認沽牆 345.0 OI 10131 · 距認沽牆 2.2 · 成交 113243"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 84.4,
        "volume": 64427,
        "callOI": 974310,
        "putOI": 958973,
        "callWall": 87.0,
        "putWall": 84.0,
        "reason": "收市 84.4 · 認購牆 87.0 OI 2312 · 距認購牆 2.6 · 認沽牆 84.0 OI 1580 · 距認沽牆 0.4 · 成交 64427"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.1,
        "volume": 32366,
        "callOI": 589834,
        "putOI": 523796,
        "callWall": 24.5,
        "putWall": 23.0,
        "reason": "收市 24.1 · 認購牆 24.5 OI 1030 · 距認購牆 0.4 · 認沽牆 23.0 OI 1176 · 距認沽牆 1.1 · 成交 32366"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 71.9,
        "volume": 41318,
        "callOI": 462693,
        "putOI": 467651,
        "callWall": 72.0,
        "putWall": 64.0,
        "reason": "收市 71.9 · 認購牆 72.0 OI 432 · 距認購牆 0.1 · 認沽牆 64.0 OI 1121 · 距認沽牆 7.9 · 成交 41318"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 357.0,
        "volume": 23497,
        "callOI": 221181,
        "putOI": 174999,
        "callWall": 375.0,
        "putWall": 345.0,
        "reason": "收市 357.0 · 認購牆 375.0 OI 1397 · 距認購牆 18.0 · 認沽牆 345.0 OI 623 · 距認沽牆 12.0 · 成交 23497"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 21.34,
        "volume": 11233,
        "callOI": 314576,
        "putOI": 214605,
        "callWall": 21.5,
        "putWall": 20.5,
        "reason": "收市 21.34 · 認購牆 21.5 OI 982 · 距認購牆 0.16 · 認沽牆 20.5 OI 2305 · 距認沽牆 0.84 · 成交 11233"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-14 18:42",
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
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-11）"
  ]
};
