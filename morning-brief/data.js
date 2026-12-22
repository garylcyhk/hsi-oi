/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-22 15:27",
  "sessionDate": "2026-12-22",
  "usSessionDate": "2026-12-21",
  "expectedOiDate": "2026-12-21",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +0.66% · VIX 17.00",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-21",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7349.1602,
        "prev": 7301.3301,
        "chg": 47.8301,
        "pct": 0.66,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 49799.8281,
        "prev": 49574.6289,
        "chg": 225.1992,
        "pct": 0.45,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 25017.2793,
        "prev": 24888.1797,
        "chg": 129.0996,
        "pct": 0.52,
        "date": "2026-12-21",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 17.0,
        "prev": 17.39,
        "chg": -0.39,
        "pct": -2.24,
        "date": "2026-12-21",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 81.62,
        "prev": 81.94,
        "chg": -0.32,
        "pct": -0.39,
        "date": "2026-12-22",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.01,
        "prev": 4.979,
        "chg": 0.031,
        "pct": 0.62,
        "date": "2026-12-21",
        "kind": "raw"
      }
    ],
    "status": null
  },
  "hsi": {
    "ok": false,
    "stale": true,
    "date": "2026-12-18",
    "label": "恒指期權 HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261218.htm",
    "note": "最新檔為 2026-12-18，預期 2026-12-21"
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-12-18",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261218.htm",
    "note": "最新檔為 2026-12-18，預期 2026-12-21"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-21"
  },
  "stocks": {
    "ok": false,
    "stale": true,
    "date": "2026-12-18",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261218.htm",
    "items": [],
    "note": "最新檔為 2026-12-18，預期 2026-12-21"
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-22 11:54",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-22",
        "time": "23:00",
        "ccy": "USD",
        "impact": "med",
        "name": "CB Consumer Confidence",
        "actual": "",
        "forecast": "101.6",
        "previous": "103.3"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。"
  ],
  "missing": [
    "恒指期權：未能核實／未更新（最新檔為 2026-12-18，預期 2026-12-21）",
    "小恒期權：未能核實／未更新（最新檔為 2026-12-18，預期 2026-12-21）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-21）",
    "股票期權：未能核實／未更新（最新檔為 2026-12-18，預期 2026-12-21）"
  ]
};
