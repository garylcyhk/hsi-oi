/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-30 15:47",
  "sessionDate": "2026-12-30",
  "usSessionDate": "2026-12-29",
  "expectedOiDate": "2026-12-29",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -0.34% · VIX 15.55 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 23000",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-29",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7393.3999,
        "prev": 7418.9702,
        "chg": -25.5703,
        "pct": -0.34,
        "date": "2026-12-29",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50455.9414,
        "prev": 50481.9219,
        "chg": -25.9805,
        "pct": -0.05,
        "date": "2026-12-29",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24936.3301,
        "prev": 25090.6309,
        "chg": -154.3008,
        "pct": -0.61,
        "date": "2026-12-29",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 15.55,
        "prev": 15.43,
        "chg": 0.12,
        "pct": 0.78,
        "date": "2026-12-29",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 78.03,
        "prev": 78.93,
        "chg": -0.9,
        "pct": -1.14,
        "date": "2026-12-30",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.064,
        "prev": 5.036,
        "chg": 0.028,
        "pct": 0.56,
        "date": "2026-12-29",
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
    "date": "2026-12-29",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261229.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 40469,
    "putOI": 50594,
    "callOIChange": -385,
    "putOIChange": 8,
    "callPct": 44.4,
    "putPct": 55.6,
    "totalOI": 91063,
    "totalOIChange": -377,
    "pcRatio": 1.25,
    "settle": 22488,
    "settleChange": 129,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3253,
        "oiChange": 0
      },
      {
        "strike": 22000,
        "oi": 3198,
        "oiChange": -3
      },
      {
        "strike": 22600,
        "oi": 3091,
        "oiChange": 151
      },
      {
        "strike": 24600,
        "oi": 2232,
        "oiChange": 8
      },
      {
        "strike": 22800,
        "oi": 2079,
        "oiChange": -551
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3482,
        "oiChange": -1
      },
      {
        "strike": 17000,
        "oi": 2790,
        "oiChange": 0
      },
      {
        "strike": 22600,
        "oi": 2765,
        "oiChange": 45
      },
      {
        "strike": 23000,
        "oi": 2068,
        "oiChange": -1
      },
      {
        "strike": 22000,
        "oi": 1975,
        "oiChange": -80
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-29",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261229.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 20125,
    "putOI": 24292,
    "callOIChange": -259,
    "putOIChange": -20,
    "callPct": 45.3,
    "putPct": 54.7,
    "totalOI": 44417,
    "totalOIChange": -279,
    "pcRatio": 1.21,
    "settle": 22488,
    "settleChange": 129,
    "callWalls": [
      {
        "strike": 23000,
        "oi": 1570,
        "oiChange": -32
      },
      {
        "strike": 22600,
        "oi": 1087,
        "oiChange": 36
      },
      {
        "strike": 24600,
        "oi": 1007,
        "oiChange": 0
      },
      {
        "strike": 22400,
        "oi": 989,
        "oiChange": 17
      },
      {
        "strike": 23400,
        "oi": 862,
        "oiChange": 1
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2664,
        "oiChange": 35
      },
      {
        "strike": 23000,
        "oi": 2281,
        "oiChange": -1
      },
      {
        "strike": 23400,
        "oi": 1189,
        "oiChange": -2
      },
      {
        "strike": 21600,
        "oi": 1082,
        "oiChange": 42
      },
      {
        "strike": 22400,
        "oi": 982,
        "oiChange": 116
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-29"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-29",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261229.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 348.2,
        "volume": 62252,
        "callOI": 1415490,
        "putOI": 846207,
        "callWall": 500.0,
        "putWall": 350.0,
        "reason": "收市 348.2 · 認購牆 500.0 OI 45361 · 距認購牆 151.8 · 認沽牆 350.0 OI 25228 · 距認沽牆 -1.8 · 成交 62252"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 80.9,
        "volume": 33604,
        "callOI": 1016901,
        "putOI": 876388,
        "callWall": 170.0,
        "putWall": 85.0,
        "reason": "收市 80.9 · 認購牆 170.0 OI 26159 · 距認購牆 89.1 · 認沽牆 85.0 OI 15130 · 距認沽牆 -4.1 · 成交 33604"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 23.98,
        "volume": 24877,
        "callOI": 606766,
        "putOI": 496699,
        "callWall": 30.0,
        "putWall": 23.0,
        "reason": "收市 23.98 · 認購牆 30.0 OI 19500 · 距認購牆 6.02 · 認沽牆 23.0 OI 15412 · 距認沽牆 0.98 · 成交 24877"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 68.8,
        "volume": 28776,
        "callOI": 489938,
        "putOI": 450102,
        "callWall": 90.0,
        "putWall": 70.0,
        "reason": "收市 68.8 · 認購牆 90.0 OI 17721 · 距認購牆 21.2 · 認沽牆 70.0 OI 21164 · 距認沽牆 -1.2 · 成交 28776"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 357.4,
        "volume": 7554,
        "callOI": 236793,
        "putOI": 168621,
        "callWall": 420.0,
        "putWall": 340.0,
        "reason": "收市 357.4 · 認購牆 420.0 OI 8764 · 距認購牆 62.6 · 認沽牆 340.0 OI 7270 · 距認沽牆 17.4 · 成交 7554"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 22.12,
        "volume": 9358,
        "callOI": 356387,
        "putOI": 221708,
        "callWall": 45.0,
        "putWall": 20.0,
        "reason": "收市 22.12 · 認購牆 45.0 OI 11892 · 距認購牆 22.88 · 認沽牆 20.0 OI 7709 · 距認沽牆 2.12 · 成交 9358"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-30 11:30",
    "source": "https://www.forexfactory.com/calendar",
    "items": [],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。",
    "恒指即月認購牆 22600 接近結算 22488，先當阻力地圖。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-29）"
  ]
};
