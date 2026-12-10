/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-10 23:13",
  "sessionDate": "2026-12-10",
  "usSessionDate": "2026-12-10",
  "expectedOiDate": "2026-12-09",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -0.75% · VIX 20.52 · 恒指認購牆 25000 · 認沽牆 20000",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-10",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7203.5601,
        "prev": 7258.0698,
        "chg": -54.5098,
        "pct": -0.75,
        "date": "2026-12-10",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 49988.2812,
        "prev": 50735.1719,
        "chg": -746.8906,
        "pct": -1.47,
        "date": "2026-12-10",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 23995.0449,
        "prev": 24063.3809,
        "chg": -68.3359,
        "pct": -0.28,
        "date": "2026-12-10",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 20.52,
        "prev": 20.73,
        "chg": -0.21,
        "pct": -1.01,
        "date": "2026-12-10",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 82.53,
        "prev": 82.01,
        "chg": 0.52,
        "pct": 0.63,
        "date": "2026-12-10",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.981,
        "prev": 4.937,
        "chg": 0.044,
        "pct": 0.89,
        "date": "2026-12-10",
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
    "date": "2026-12-09",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261209.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 32802,
    "putOI": 39373,
    "callOIChange": 253,
    "putOIChange": 547,
    "callPct": 45.4,
    "putPct": 54.6,
    "totalOI": 72175,
    "totalOIChange": 800,
    "pcRatio": 1.2,
    "settle": 22458,
    "settleChange": -100,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3173,
        "oiChange": 36
      },
      {
        "strike": 24600,
        "oi": 2380,
        "oiChange": 12
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 25400,
        "oi": 1839,
        "oiChange": 8
      },
      {
        "strike": 23000,
        "oi": 1832,
        "oiChange": 39
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3466,
        "oiChange": 9
      },
      {
        "strike": 22600,
        "oi": 2682,
        "oiChange": -3
      },
      {
        "strike": 17000,
        "oi": 2476,
        "oiChange": 1
      },
      {
        "strike": 23000,
        "oi": 2377,
        "oiChange": -7
      },
      {
        "strike": 22800,
        "oi": 1516,
        "oiChange": 7
      }
    ]
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-12-08",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261208.htm",
    "note": "最新檔為 2026-12-08，預期 2026-12-09"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-09"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-09",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261209.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 347.6,
        "volume": 81171,
        "callOI": 1310641,
        "putOI": 884491,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 347.6 · 認購牆 360.0 OI 5715 · 距認購牆 12.4 · 認沽牆 345.0 OI 10402 · 距認沽牆 2.6 · 成交 81171"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 85.8,
        "volume": 46325,
        "callOI": 943056,
        "putOI": 942486,
        "callWall": 87.0,
        "putWall": 84.0,
        "reason": "收市 85.8 · 認購牆 87.0 OI 2151 · 距認購牆 1.2 · 認沽牆 84.0 OI 1964 · 距認沽牆 1.8 · 成交 46325"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.66,
        "volume": 14865,
        "callOI": 581481,
        "putOI": 516384,
        "callWall": 27.0,
        "putWall": 24.0,
        "reason": "收市 24.66 · 認購牆 27.0 OI 937 · 距認購牆 2.34 · 認沽牆 24.0 OI 893 · 距認沽牆 0.66 · 成交 14865"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 67.2,
        "volume": 11589,
        "callOI": 461753,
        "putOI": 464936,
        "callWall": 68.0,
        "putWall": 64.0,
        "reason": "收市 67.2 · 認購牆 68.0 OI 1505 · 距認購牆 0.8 · 認沽牆 64.0 OI 1147 · 距認沽牆 3.2 · 成交 11589"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 368.2,
        "volume": 8327,
        "callOI": 219022,
        "putOI": 174047,
        "callWall": 375.0,
        "putWall": 360.0,
        "reason": "收市 368.2 · 認購牆 375.0 OI 1410 · 距認購牆 6.8 · 認沽牆 360.0 OI 932 · 距認沽牆 8.2 · 成交 8327"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 20.62,
        "volume": 16272,
        "callOI": 309321,
        "putOI": 213504,
        "callWall": 21.0,
        "putWall": 20.5,
        "reason": "收市 20.62 · 認購牆 21.0 OI 619 · 距認購牆 0.38 · 認沽牆 20.5 OI 2280 · 距認沽牆 0.12 · 成交 16272"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-10 19:15",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-10",
        "time": "03:00",
        "ccy": "USD",
        "impact": "high",
        "name": "Federal Funds Rate",
        "actual": "",
        "forecast": "4.25%",
        "previous": "4.00%"
      },
      {
        "date": "2026-12-10",
        "time": "03:00",
        "ccy": "USD",
        "impact": "high",
        "name": "FOMC Economic Projections",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      },
      {
        "date": "2026-12-10",
        "time": "03:00",
        "ccy": "USD",
        "impact": "high",
        "name": "FOMC Statement",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      },
      {
        "date": "2026-12-10",
        "time": "03:30",
        "ccy": "USD",
        "impact": "high",
        "name": "FOMC Press Conference",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      },
      {
        "date": "2026-12-10",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Core CPI m/m",
        "actual": "",
        "forecast": "0.2%",
        "previous": "0.3%"
      },
      {
        "date": "2026-12-10",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Core CPI y/y",
        "actual": "",
        "forecast": "2.9%",
        "previous": "2.6%"
      },
      {
        "date": "2026-12-10",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "CPI m/m",
        "actual": "",
        "forecast": "-0.1%",
        "previous": "0.4%"
      },
      {
        "date": "2026-12-10",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "CPI y/y",
        "actual": "",
        "forecast": "3.7%",
        "previous": "3.7%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。"
  ],
  "missing": [
    "小恒期權：未能核實／未更新（最新檔為 2026-12-08，預期 2026-12-09）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-09）"
  ]
};
