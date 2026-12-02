/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-03 06:35",
  "sessionDate": "2026-12-03",
  "usSessionDate": "2026-12-02",
  "expectedOiDate": "2026-12-02",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -0.04% · VIX 18.38",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-02",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7401.2598,
        "prev": 7404.2002,
        "chg": -2.9404,
        "pct": -0.04,
        "date": "2026-12-02",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 51257.3203,
        "prev": 50935.3281,
        "chg": 321.9922,
        "pct": 0.63,
        "date": "2026-12-02",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24689.0117,
        "prev": 24800.0508,
        "chg": -111.0391,
        "pct": -0.45,
        "date": "2026-12-02",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 18.38,
        "prev": 19.26,
        "chg": -0.88,
        "pct": -4.57,
        "date": "2026-12-02",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 87.44,
        "prev": 86.41,
        "chg": 1.03,
        "pct": 1.19,
        "date": "2026-12-02",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.076,
        "prev": 5.054,
        "chg": 0.022,
        "pct": 0.44,
        "date": "2026-12-02",
        "kind": "raw"
      }
    ],
    "status": null
  },
  "hsi": {
    "ok": false,
    "stale": true,
    "date": "2026-12-01",
    "label": "恒指期權 HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261201.htm",
    "note": "最新檔為 2026-12-01，預期 2026-12-02"
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-11-30",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261130.htm",
    "note": "最新檔為 2026-11-30，預期 2026-12-02"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-02"
  },
  "stocks": {
    "ok": false,
    "stale": true,
    "date": "2026-12-01",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261201.htm",
    "items": [],
    "note": "最新檔為 2026-12-01，預期 2026-12-02"
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-03 02:12",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-03",
        "time": "23:00",
        "ccy": "USD",
        "impact": "med",
        "name": "ISM Services PMI",
        "actual": "",
        "forecast": "54.6",
        "previous": "54.5"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。"
  ],
  "missing": [
    "恒指期權：未能核實／未更新（最新檔為 2026-12-01，預期 2026-12-02）",
    "小恒期權：未能核實／未更新（最新檔為 2026-11-30，預期 2026-12-02）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-02）",
    "股票期權：未能核實／未更新（最新檔為 2026-12-01，預期 2026-12-02）"
  ]
};
