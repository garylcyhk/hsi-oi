/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-24 15:14",
  "sessionDate": "2026-12-24",
  "usSessionDate": "2026-12-23",
  "expectedOiDate": "2026-12-23",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +0.82% · VIX 15.68 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 23000",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-23",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7378.4399,
        "prev": 7318.0698,
        "chg": 60.3701,
        "pct": 0.82,
        "date": "2026-12-23",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50106.4609,
        "prev": 49781.2305,
        "chg": 325.2305,
        "pct": 0.65,
        "date": "2026-12-23",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 25028.9609,
        "prev": 24745.9805,
        "chg": 282.9805,
        "pct": 1.14,
        "date": "2026-12-23",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 15.68,
        "prev": 17.35,
        "chg": -1.67,
        "pct": -9.63,
        "date": "2026-12-23",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 80.67,
        "prev": 81.29,
        "chg": -0.62,
        "pct": -0.76,
        "date": "2026-12-24",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.028,
        "prev": 5.011,
        "chg": 0.017,
        "pct": 0.34,
        "date": "2026-12-23",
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
    "date": "2026-12-23",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261223.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 40919,
    "putOI": 49423,
    "callOIChange": 1508,
    "putOIChange": 691,
    "callPct": 45.3,
    "putPct": 54.7,
    "totalOI": 90342,
    "totalOIChange": 2199,
    "pcRatio": 1.21,
    "settle": 22577,
    "settleChange": 288,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3218,
        "oiChange": -28
      },
      {
        "strike": 22000,
        "oi": 3212,
        "oiChange": -11
      },
      {
        "strike": 22800,
        "oi": 2895,
        "oiChange": 1914
      },
      {
        "strike": 22600,
        "oi": 2753,
        "oiChange": -561
      },
      {
        "strike": 24600,
        "oi": 2242,
        "oiChange": -137
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3436,
        "oiChange": -205
      },
      {
        "strike": 17000,
        "oi": 2790,
        "oiChange": 0
      },
      {
        "strike": 22600,
        "oi": 2681,
        "oiChange": -21
      },
      {
        "strike": 23000,
        "oi": 2070,
        "oiChange": 27
      },
      {
        "strike": 22400,
        "oi": 1949,
        "oiChange": 1522
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-23",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261223.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 20194,
    "putOI": 26254,
    "callOIChange": -1936,
    "putOIChange": 503,
    "callPct": 43.5,
    "putPct": 56.5,
    "totalOI": 46448,
    "totalOIChange": -1433,
    "pcRatio": 1.3,
    "settle": 22577,
    "settleChange": 288,
    "callWalls": [
      {
        "strike": 23000,
        "oi": 1455,
        "oiChange": 162
      },
      {
        "strike": 22600,
        "oi": 1123,
        "oiChange": -197
      },
      {
        "strike": 24600,
        "oi": 1011,
        "oiChange": -161
      },
      {
        "strike": 22400,
        "oi": 922,
        "oiChange": -87
      },
      {
        "strike": 22800,
        "oi": 835,
        "oiChange": 28
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2717,
        "oiChange": 117
      },
      {
        "strike": 23000,
        "oi": 2292,
        "oiChange": 5
      },
      {
        "strike": 22400,
        "oi": 1816,
        "oiChange": 168
      },
      {
        "strike": 23400,
        "oi": 1181,
        "oiChange": -4
      },
      {
        "strike": 21600,
        "oi": 1019,
        "oiChange": -53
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-23"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-23",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261223.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 360.6,
        "volume": 179231,
        "callOI": 1375023,
        "putOI": 850240,
        "callWall": 365.0,
        "putWall": 345.0,
        "reason": "收市 360.6 · 認購牆 365.0 OI 3034 · 距認購牆 4.4 · 認沽牆 345.0 OI 2830 · 距認沽牆 15.6 · 成交 179231"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 83.85,
        "volume": 71941,
        "callOI": 1015976,
        "putOI": 919137,
        "callWall": 84.0,
        "putWall": 79.0,
        "reason": "收市 83.85 · 認購牆 84.0 OI 1318 · 距認購牆 0.15 · 認沽牆 79.0 OI 2320 · 距認沽牆 4.85 · 成交 71941"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.7,
        "volume": 20536,
        "callOI": 602162,
        "putOI": 508876,
        "callWall": 25.5,
        "putWall": 24.0,
        "reason": "收市 24.7 · 認購牆 25.5 OI 1071 · 距認購牆 0.8 · 認沽牆 24.0 OI 524 · 距認沽牆 0.7 · 成交 20536"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 70.95,
        "volume": 37977,
        "callOI": 481579,
        "putOI": 455315,
        "callWall": 70.0,
        "putWall": 70.0,
        "reason": "收市 70.95 · 認購牆 70.0 OI 656 · 距認購牆 -0.95 · 認沽牆 70.0 OI 1000 · 距認沽牆 0.95 · 成交 37977"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 357.8,
        "volume": 14363,
        "callOI": 234819,
        "putOI": 170084,
        "callWall": 360.0,
        "putWall": 340.0,
        "reason": "收市 357.8 · 認購牆 360.0 OI 633 · 距認購牆 2.2 · 認沽牆 340.0 OI 1322 · 距認沽牆 17.8 · 成交 14363"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 22.76,
        "volume": 15216,
        "callOI": 353398,
        "putOI": 224244,
        "callWall": 25.5,
        "putWall": 23.0,
        "reason": "收市 22.76 · 認購牆 25.5 OI 2043 · 距認購牆 2.74 · 認沽牆 23.0 OI 1386 · 距認沽牆 -0.24 · 成交 15216"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-24 11:13",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-24",
        "time": "09:05",
        "ccy": "JPY",
        "impact": "high",
        "name": "BOJ Gov Ueda Speaks",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普上升超過 0.8%，開市或有跳空；先讀牆位，不追第一跳。",
    "恒指即月認購牆 22800 接近結算 22577，先當阻力地圖。",
    "恒指即月認沽牆 22400 接近結算 22577，先當支持地圖。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-23）"
  ]
};
