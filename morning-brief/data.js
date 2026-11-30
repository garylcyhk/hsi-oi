/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-11-30 17:42",
  "sessionDate": "2026-11-30",
  "usSessionDate": "2026-11-27",
  "expectedOiDate": "2026-11-27",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +1.6% · VIX 23.68 · 恒指認購牆 22600 · 認沽牆 21200 · 小恒認購牆 24400",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-11-27",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7297.4902,
        "prev": 7182.7798,
        "chg": 114.7104,
        "pct": 1.6,
        "date": "2026-11-27",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50774.9414,
        "prev": 50182.9492,
        "chg": 591.9922,
        "pct": 1.18,
        "date": "2026-11-27",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24129.5,
        "prev": 23585.8008,
        "chg": 543.6992,
        "pct": 2.31,
        "date": "2026-11-27",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 23.68,
        "prev": 23.81,
        "chg": -0.13,
        "pct": -0.55,
        "date": "2026-11-30",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 84.28,
        "prev": 83.08,
        "chg": 1.2,
        "pct": 1.44,
        "date": "2026-11-30",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.936,
        "prev": 4.848,
        "chg": 0.088,
        "pct": 1.82,
        "date": "2026-11-27",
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
    "date": "2026-11-27",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261127.htm",
    "frontMonth": "2026-11",
    "nextMonth": "2026-12",
    "callOI": 28826,
    "putOI": 25059,
    "callOIChange": -1736,
    "putOIChange": -7923,
    "callPct": 53.5,
    "putPct": 46.5,
    "totalOI": 53885,
    "totalOIChange": -9659,
    "pcRatio": 0.87,
    "settle": 22530,
    "settleChange": 329,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 4881,
        "oiChange": 860
      },
      {
        "strike": 23400,
        "oi": 3004,
        "oiChange": 0
      },
      {
        "strike": 23600,
        "oi": 2345,
        "oiChange": 0
      },
      {
        "strike": 23200,
        "oi": 1683,
        "oiChange": -54
      },
      {
        "strike": 24000,
        "oi": 1346,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 21200,
        "oi": 2420,
        "oiChange": 2
      },
      {
        "strike": 21400,
        "oi": 2394,
        "oiChange": -9
      },
      {
        "strike": 21600,
        "oi": 1710,
        "oiChange": 16
      },
      {
        "strike": 22400,
        "oi": 1494,
        "oiChange": 224
      },
      {
        "strike": 22000,
        "oi": 1440,
        "oiChange": 270
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-11-27",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261127.htm",
    "frontMonth": "2026-11",
    "nextMonth": "2026-12",
    "callOI": 13214,
    "putOI": 7549,
    "callOIChange": -1460,
    "putOIChange": -4639,
    "callPct": 63.6,
    "putPct": 36.4,
    "totalOI": 20763,
    "totalOIChange": -6099,
    "pcRatio": 0.57,
    "settle": 22530,
    "settleChange": 329,
    "callWalls": [
      {
        "strike": 24400,
        "oi": 1239,
        "oiChange": 0
      },
      {
        "strike": 25000,
        "oi": 1046,
        "oiChange": 0
      },
      {
        "strike": 24000,
        "oi": 847,
        "oiChange": 0
      },
      {
        "strike": 24600,
        "oi": 836,
        "oiChange": 0
      },
      {
        "strike": 23400,
        "oi": 685,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 21600,
        "oi": 889,
        "oiChange": -5
      },
      {
        "strike": 22200,
        "oi": 819,
        "oiChange": 227
      },
      {
        "strike": 21400,
        "oi": 702,
        "oiChange": 1
      },
      {
        "strike": 22000,
        "oi": 614,
        "oiChange": 31
      },
      {
        "strike": 22400,
        "oi": 523,
        "oiChange": 55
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
    "note": "最新街貨欄 2026-10-27，預期 2026-11-27"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-11-27",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261127.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 352.0,
        "volume": 139630,
        "callOI": 1446946,
        "putOI": 931861,
        "callWall": 430.0,
        "putWall": 340.0,
        "reason": "收市 352.0 · 認購牆 430.0 OI 15407 · 距認購牆 78.0 · 認沽牆 340.0 OI 8448 · 距認沽牆 12.0 · 成交 139630"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 88.3,
        "volume": 132035,
        "callOI": 1105636,
        "putOI": 983089,
        "callWall": 110.0,
        "putWall": 80.0,
        "reason": "收市 88.3 · 認購牆 110.0 OI 18337 · 距認購牆 21.7 · 認沽牆 80.0 OI 7135 · 距認沽牆 8.3 · 成交 132035"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 27.8,
        "volume": 64729,
        "callOI": 637399,
        "putOI": 592188,
        "callWall": 30.0,
        "putWall": 25.0,
        "reason": "收市 27.8 · 認購牆 30.0 OI 15703 · 距認購牆 2.2 · 認沽牆 25.0 OI 17134 · 距認沽牆 2.8 · 成交 64729"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 67.85,
        "volume": 56197,
        "callOI": 509659,
        "putOI": 494893,
        "callWall": 80.0,
        "putWall": 67.5,
        "reason": "收市 67.85 · 認購牆 80.0 OI 7528 · 距認購牆 12.15 · 認沽牆 67.5 OI 5780 · 距認沽牆 0.35 · 成交 56197"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 363.4,
        "volume": 37153,
        "callOI": 236368,
        "putOI": 167664,
        "callWall": 430.0,
        "putWall": 350.0,
        "reason": "收市 363.4 · 認購牆 430.0 OI 5152 · 距認購牆 66.6 · 認沽牆 350.0 OI 4371 · 距認沽牆 13.4 · 成交 37153"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 20.96,
        "volume": 23431,
        "callOI": 340312,
        "putOI": 202678,
        "callWall": 30.0,
        "putWall": 20.0,
        "reason": "收市 20.96 · 認購牆 30.0 OI 8583 · 距認購牆 9.04 · 認沽牆 20.0 OI 1307 · 距認沽牆 0.96 · 成交 23431"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-11-30 12:11",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-11-30",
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
    "恒指即月認購牆 22600 接近結算 22530，先當阻力地圖。",
    "恒指即月認沽牆 22400 接近結算 22530，先當支持地圖。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-11-27）"
  ]
};
