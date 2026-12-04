/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-04 09:54",
  "sessionDate": "2026-12-04",
  "usSessionDate": "2026-12-03",
  "expectedOiDate": "2026-12-03",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +0.06% · VIX 18.46 · 恒指認購牆 25000 · 認沽牆 20000",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-03",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7405.98,
        "prev": 7401.2598,
        "chg": 4.7202,
        "pct": 0.06,
        "date": "2026-12-03",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 51156.8711,
        "prev": 51257.3203,
        "chg": -100.4492,
        "pct": -0.2,
        "date": "2026-12-03",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24773.0195,
        "prev": 24689.0098,
        "chg": 84.0098,
        "pct": 0.34,
        "date": "2026-12-03",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 18.46,
        "prev": 18.38,
        "chg": 0.08,
        "pct": 0.44,
        "date": "2026-12-03",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 84.28,
        "prev": 86.99,
        "chg": -2.71,
        "pct": -3.12,
        "date": "2026-12-03",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.076,
        "prev": 5.076,
        "chg": -0.0,
        "pct": -0.0,
        "date": "2026-12-03",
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
    "date": "2026-12-03",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261203.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 32263,
    "putOI": 35766,
    "callOIChange": 434,
    "putOIChange": -452,
    "callPct": 47.4,
    "putPct": 52.6,
    "totalOI": 68029,
    "totalOIChange": -18,
    "pcRatio": 1.11,
    "settle": 22512,
    "settleChange": -182,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3115,
        "oiChange": 7
      },
      {
        "strike": 24600,
        "oi": 2351,
        "oiChange": -3
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 23000,
        "oi": 1869,
        "oiChange": 78
      },
      {
        "strike": 27000,
        "oi": 1763,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3291,
        "oiChange": -48
      },
      {
        "strike": 22600,
        "oi": 2733,
        "oiChange": -89
      },
      {
        "strike": 17000,
        "oi": 2420,
        "oiChange": 10
      },
      {
        "strike": 23000,
        "oi": 2221,
        "oiChange": 67
      },
      {
        "strike": 22800,
        "oi": 1497,
        "oiChange": 5
      }
    ]
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-11-30",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261130.htm",
    "note": "最新檔為 2026-11-30，預期 2026-12-03"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-03"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-03",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261203.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 341.8,
        "volume": 60105,
        "callOI": 1286924,
        "putOI": 884468,
        "callWall": 350.0,
        "putWall": 345.0,
        "reason": "收市 341.8 · 認購牆 350.0 OI 5921 · 距認購牆 8.2 · 認沽牆 345.0 OI 4609 · 距認沽牆 -3.2 · 成交 60105"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 86.2,
        "volume": 56250,
        "callOI": 927135,
        "putOI": 967518,
        "callWall": 87.0,
        "putWall": 80.0,
        "reason": "收市 86.2 · 認購牆 87.0 OI 2001 · 距認購牆 0.8 · 認沽牆 80.0 OI 2848 · 距認沽牆 6.2 · 成交 56250"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.44,
        "volume": 23981,
        "callOI": 573820,
        "putOI": 519438,
        "callWall": 29.5,
        "putWall": 22.5,
        "reason": "收市 24.44 · 認購牆 29.5 OI 1610 · 距認購牆 5.06 · 認沽牆 22.5 OI 782 · 距認沽牆 1.94 · 成交 23981"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 64.95,
        "volume": 20401,
        "callOI": 462690,
        "putOI": 475134,
        "callWall": 76.0,
        "putWall": 58.0,
        "reason": "收市 64.95 · 認購牆 76.0 OI 1196 · 距認購牆 11.05 · 認沽牆 58.0 OI 1075 · 距認沽牆 6.95 · 成交 20401"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 364.4,
        "volume": 21588,
        "callOI": 212851,
        "putOI": 166550,
        "callWall": 380.0,
        "putWall": 305.0,
        "reason": "收市 364.4 · 認購牆 380.0 OI 1428 · 距認購牆 15.6 · 認沽牆 305.0 OI 530 · 距認沽牆 59.4 · 成交 21588"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 20.94,
        "volume": 8031,
        "callOI": 300216,
        "putOI": 208523,
        "callWall": 22.0,
        "putWall": 20.5,
        "reason": "收市 20.94 · 認購牆 22.0 OI 549 · 距認購牆 1.06 · 認沽牆 20.5 OI 2873 · 距認沽牆 0.44 · 成交 8031"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-04 06:05",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-04",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Average Hourly Earnings m/m",
        "actual": "",
        "forecast": "0.3%",
        "previous": "0.4%"
      },
      {
        "date": "2026-12-04",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Non-Farm Employment Change",
        "actual": "",
        "forecast": "92K",
        "previous": "165K"
      },
      {
        "date": "2026-12-04",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Unemployment Rate",
        "actual": "",
        "forecast": "4.1%",
        "previous": "4.1%"
      },
      {
        "date": "2026-12-04",
        "time": "23:00",
        "ccy": "USD",
        "impact": "med",
        "name": "Prelim UoM Consumer Sentiment",
        "actual": "",
        "forecast": "53.4",
        "previous": "51.0"
      },
      {
        "date": "2026-12-04",
        "time": "23:00",
        "ccy": "USD",
        "impact": "med",
        "name": "Prelim UoM Inflation Expectations",
        "actual": "",
        "forecast": "—",
        "previous": "4.3%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。"
  ],
  "missing": [
    "小恒期權：未能核實／未更新（最新檔為 2026-11-30，預期 2026-12-03）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-03）"
  ]
};
