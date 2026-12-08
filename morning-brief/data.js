/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-08 19:46",
  "sessionDate": "2026-12-08",
  "usSessionDate": "2026-12-07",
  "expectedOiDate": "2026-12-07",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -1.02% · VIX 22.30 · 恒指認購牆 25000 · 認沽牆 20000",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-07",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7222.54,
        "prev": 7297.0698,
        "chg": -74.5298,
        "pct": -1.02,
        "date": "2026-12-07",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50420.6094,
        "prev": 50760.7891,
        "chg": -340.1797,
        "pct": -0.67,
        "date": "2026-12-07",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 23826.0391,
        "prev": 24186.7793,
        "chg": -360.7402,
        "pct": -1.49,
        "date": "2026-12-07",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 22.3,
        "prev": 23.26,
        "chg": -0.96,
        "pct": -4.13,
        "date": "2026-12-08",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 82.42,
        "prev": 81.59,
        "chg": 0.83,
        "pct": 1.02,
        "date": "2026-12-08",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.004,
        "prev": 5.022,
        "chg": -0.018,
        "pct": -0.36,
        "date": "2026-12-07",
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
    "date": "2026-12-07",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261207.htm",
    "frontMonth": "2026-12",
    "nextMonth": "2027-01",
    "callOI": 32323,
    "putOI": 37218,
    "callOIChange": 335,
    "putOIChange": 785,
    "callPct": 46.5,
    "putPct": 53.5,
    "totalOI": 69541,
    "totalOIChange": 1120,
    "pcRatio": 1.15,
    "settle": 22381,
    "settleChange": 118,
    "callWalls": [
      {
        "strike": 25000,
        "oi": 3132,
        "oiChange": 12
      },
      {
        "strike": 24600,
        "oi": 2379,
        "oiChange": 29
      },
      {
        "strike": 29000,
        "oi": 2009,
        "oiChange": 0
      },
      {
        "strike": 25400,
        "oi": 1811,
        "oiChange": 56
      },
      {
        "strike": 27000,
        "oi": 1753,
        "oiChange": 0
      }
    ],
    "putWalls": [
      {
        "strike": 20000,
        "oi": 3301,
        "oiChange": 14
      },
      {
        "strike": 22600,
        "oi": 2668,
        "oiChange": 0
      },
      {
        "strike": 17000,
        "oi": 2467,
        "oiChange": 50
      },
      {
        "strike": 23000,
        "oi": 2394,
        "oiChange": 25
      },
      {
        "strike": 22800,
        "oi": 1508,
        "oiChange": -3
      }
    ]
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-12-04",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261204.htm",
    "note": "最新檔為 2026-12-04，預期 2026-12-07"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-07"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-07",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261207.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 339.2,
        "volume": 84681,
        "callOI": 1290824,
        "putOI": 887961,
        "callWall": 360.0,
        "putWall": 345.0,
        "reason": "收市 339.2 · 認購牆 360.0 OI 4405 · 距認購牆 20.8 · 認沽牆 345.0 OI 10857 · 距認沽牆 -5.8 · 成交 84681"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 84.55,
        "volume": 42029,
        "callOI": 927906,
        "putOI": 956063,
        "callWall": 87.0,
        "putWall": 84.0,
        "reason": "收市 84.55 · 認購牆 87.0 OI 1947 · 距認購牆 2.45 · 認沽牆 84.0 OI 1851 · 距認沽牆 0.55 · 成交 42029"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.2,
        "volume": 21844,
        "callOI": 576210,
        "putOI": 515527,
        "callWall": 24.5,
        "putWall": 23.5,
        "reason": "收市 24.2 · 認購牆 24.5 OI 913 · 距認購牆 0.3 · 認沽牆 23.5 OI 551 · 距認沽牆 0.7 · 成交 21844"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 66.05,
        "volume": 24085,
        "callOI": 462987,
        "putOI": 474332,
        "callWall": 68.0,
        "putWall": 64.0,
        "reason": "收市 66.05 · 認購牆 68.0 OI 1482 · 距認購牆 1.95 · 認沽牆 64.0 OI 1298 · 距認沽牆 2.05 · 成交 24085"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 363.0,
        "volume": 10494,
        "callOI": 216500,
        "putOI": 171220,
        "callWall": 375.0,
        "putWall": 360.0,
        "reason": "收市 363.0 · 認購牆 375.0 OI 1303 · 距認購牆 12.0 · 認沽牆 360.0 OI 1063 · 距認沽牆 3.0 · 成交 10494"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 20.7,
        "volume": 5288,
        "callOI": 302023,
        "putOI": 208455,
        "callWall": 21.0,
        "putWall": 20.5,
        "reason": "收市 20.7 · 認購牆 21.0 OI 556 · 距認購牆 0.3 · 認沽牆 20.5 OI 2225 · 距認沽牆 0.2 · 成交 5288"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-08 16:10",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-08",
        "time": "11:30",
        "ccy": "AUD",
        "impact": "high",
        "name": "Cash Rate",
        "actual": "",
        "forecast": "4.85%",
        "previous": "4.85%"
      },
      {
        "date": "2026-12-08",
        "time": "11:30",
        "ccy": "AUD",
        "impact": "high",
        "name": "RBA Rate Statement",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      },
      {
        "date": "2026-12-08",
        "time": "12:30",
        "ccy": "AUD",
        "impact": "high",
        "name": "RBA Press Conference",
        "actual": "",
        "forecast": "—",
        "previous": "—"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普下跌超過 0.8%，開市區間或較闊；無方向優勢。"
  ],
  "missing": [
    "小恒期權：未能核實／未更新（最新檔為 2026-12-04，預期 2026-12-07）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-07）"
  ]
};
