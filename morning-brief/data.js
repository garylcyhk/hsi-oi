/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-18 14:24",
  "sessionDate": "2026-12-18",
  "usSessionDate": "2026-12-17",
  "expectedOiDate": "2026-12-17",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +3.19% · VIX 20.38 · 恒指認購牆 25000 · 認沽牆 20000 · 小恒認購牆 22600",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-17",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7196.6001,
        "prev": 6974.0801,
        "chg": 222.52,
        "pct": 3.19,
        "date": "2026-12-17",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 48973.7891,
        "prev": 47916.4219,
        "chg": 1057.3672,
        "pct": 2.21,
        "date": "2026-12-17",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24420.1797,
        "prev": 23448.5,
        "chg": 971.6797,
        "pct": 4.14,
        "date": "2026-12-17",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 20.38,
        "prev": 23.77,
        "chg": -3.39,
        "pct": -14.26,
        "date": "2026-12-17",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 80.51,
        "prev": 81.51,
        "chg": -1.0,
        "pct": -1.23,
        "date": "2026-12-18",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.971,
        "prev": 4.895,
        "chg": 0.076,
        "pct": 1.55,
        "date": "2026-12-17",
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
    "date": "2026-12-17",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261217.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 35541,
    "putOI": 44790,
    "callOIChange": 2083,
    "putOIChange": 1626,
    "callPct": 44.2,
    "putPct": 55.8,
    "totalOI": 80331,
    "totalOIChange": 3709,
    "pcRatio": 1.26,
    "settle": 21940,
    "settleChange": -2,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3178,
        "oiChange": 0
      },
      {
        "strike": 24600,
        "oi": 2383,
        "oiChange": 0
      },
      {
        "strike": 22600,
        "oi": 2103,
        "oiChange": 699
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 25400,
        "oi": 1836,
        "oiChange": -3
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3496,
        "oiChange": 1
      },
      {
        "strike": 22600,
        "oi": 2674,
        "oiChange": -1
      },
      {
        "strike": 17000,
        "oi": 2513,
        "oiChange": 2
      },
      {
        "strike": 23000,
        "oi": 2115,
        "oiChange": -56
      },
      {
        "strike": 20200,
        "oi": 1800,
        "oiChange": 780
      }
    ]
  },
  "mini": {
    "ok": true,
    "stale": false,
    "status": null,
    "label": "小型恒指 Mini-HSI",
    "date": "2026-12-17",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261217.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 21632,
    "putOI": 25120,
    "callOIChange": -359,
    "putOIChange": 367,
    "callPct": 46.3,
    "putPct": 53.7,
    "totalOI": 46752,
    "totalOIChange": 8,
    "pcRatio": 1.16,
    "settle": 21940,
    "settleChange": -2,
    "callWalls": [
      {
        "strike": 22600,
        "oi": 1419,
        "oiChange": 0
      },
      {
        "strike": 23000,
        "oi": 1247,
        "oiChange": -33
      },
      {
        "strike": 24600,
        "oi": 1205,
        "oiChange": 0
      },
      {
        "strike": 26000,
        "oi": 1017,
        "oiChange": 0
      },
      {
        "strike": 24000,
        "oi": 952,
        "oiChange": -11
      }
    ],
    "putWalls": [
      {
        "strike": 22600,
        "oi": 2602,
        "oiChange": -3
      },
      {
        "strike": 23000,
        "oi": 2289,
        "oiChange": -1
      },
      {
        "strike": 22400,
        "oi": 1703,
        "oiChange": -11
      },
      {
        "strike": 23400,
        "oi": 1193,
        "oiChange": 0
      },
      {
        "strike": 21000,
        "oi": 1067,
        "oiChange": 24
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-17"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-17",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261217.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 342.0,
        "volume": 43540,
        "callOI": 1356066,
        "putOI": 846630,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 342.0 · 認購牆 360.0 OI 2622 · 距認購牆 18.0 · 認沽牆 345.0 OI 4009 · 距認沽牆 -3.0 · 成交 43540"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 82.0,
        "volume": 28656,
        "callOI": 980960,
        "putOI": 911211,
        "callWall": 84.0,
        "putWall": 80.0,
        "reason": "收市 82.0 · 認購牆 84.0 OI 1461 · 距認購牆 2.0 · 認沽牆 80.0 OI 1064 · 距認沽牆 2.0 · 成交 28656"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.16,
        "volume": 21956,
        "callOI": 593825,
        "putOI": 518434,
        "callWall": 25.0,
        "putWall": 23.0,
        "reason": "收市 24.16 · 認購牆 25.0 OI 2343 · 距認購牆 0.84 · 認沽牆 23.0 OI 980 · 距認沽牆 1.16 · 成交 21956"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 68.05,
        "volume": 10704,
        "callOI": 468550,
        "putOI": 463875,
        "callWall": 70.0,
        "putWall": 69.0,
        "reason": "收市 68.05 · 認購牆 70.0 OI 805 · 距認購牆 1.95 · 認沽牆 69.0 OI 286 · 距認沽牆 -0.95 · 成交 10704"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 349.6,
        "volume": 12611,
        "callOI": 225280,
        "putOI": 167624,
        "callWall": 360.0,
        "putWall": 355.0,
        "reason": "收市 349.6 · 認購牆 360.0 OI 606 · 距認購牆 10.4 · 認沽牆 355.0 OI 630 · 距認沽牆 -5.4 · 成交 12611"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 21.18,
        "volume": 14517,
        "callOI": 333943,
        "putOI": 211715,
        "callWall": 22.0,
        "putWall": 21.0,
        "reason": "收市 21.18 · 認購牆 22.0 OI 1988 · 距認購牆 0.82 · 認沽牆 21.0 OI 360 · 距認沽牆 0.18 · 成交 14517"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-18 10:16",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-18",
        "time": "11:30",
        "ccy": "JPY",
        "impact": "high",
        "name": "BOJ Policy Rate",
        "actual": "",
        "forecast": "<1.50%",
        "previous": "<1.25%"
      },
      {
        "date": "2026-12-18",
        "time": "11:30",
        "ccy": "JPY",
        "impact": "high",
        "name": "Monetary Policy Statement",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      },
      {
        "date": "2026-12-18",
        "time": "14:30",
        "ccy": "JPY",
        "impact": "high",
        "name": "BOJ Press Conference",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      },
      {
        "date": "2026-12-18",
        "time": "23:00",
        "ccy": "USD",
        "impact": "med",
        "name": "Revised UoM Consumer Sentiment",
        "actual": "",
        "forecast": "55.8",
        "previous": "55.7"
      },
      {
        "date": "2026-12-18",
        "time": "23:00",
        "ccy": "USD",
        "impact": "med",
        "name": "Revised UoM Inflation Expectations",
        "actual": "",
        "forecast": "—",
        "previous": "3.5%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普上升超過 0.8%，開市或有跳空；先讀牆位，不追第一跳。",
    "小恒牆位已核實，與恒指一併讀，不因單一牆位預測開市方向。"
  ],
  "missing": [
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-17）"
  ]
};
