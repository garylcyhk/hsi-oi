/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-02 01:13",
  "sessionDate": "2026-12-02",
  "usSessionDate": "2026-12-01",
  "expectedOiDate": "2026-12-01",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 +0.68% · VIX 19.81",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-01",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7394.71,
        "prev": 7344.73,
        "chg": 49.98,
        "pct": 0.68,
        "date": "2026-12-01",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 50956.1719,
        "prev": 50823.7305,
        "chg": 132.4414,
        "pct": 0.26,
        "date": "2026-12-01",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24714.2617,
        "prev": 24479.2109,
        "chg": 235.0508,
        "pct": 0.96,
        "date": "2026-12-01",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 19.81,
        "prev": 21.96,
        "chg": -2.15,
        "pct": -9.79,
        "date": "2026-12-01",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 86.0,
        "prev": 82.4,
        "chg": 3.6,
        "pct": 4.37,
        "date": "2026-12-01",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.056,
        "prev": 4.923,
        "chg": 0.133,
        "pct": 2.7,
        "date": "2026-12-01",
        "kind": "raw"
      }
    ],
    "status": null
  },
  "hsi": {
    "ok": false,
    "stale": true,
    "date": "2026-11-30",
    "label": "恒指期權 HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261130.htm",
    "note": "最新檔為 2026-11-30，預期 2026-12-01"
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-11-30",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261130.htm",
    "note": "最新檔為 2026-11-30，預期 2026-12-01"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-01"
  },
  "stocks": {
    "ok": false,
    "stale": true,
    "date": "2026-11-30",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261130.htm",
    "items": [],
    "note": "最新檔為 2026-11-30，預期 2026-12-01"
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-01 19:45",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-02",
        "time": "08:30",
        "ccy": "AUD",
        "impact": "high",
        "name": "GDP q/q",
        "actual": "",
        "forecast": "0.5%",
        "previous": "0.4%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。"
  ],
  "missing": [
    "恒指期權：未能核實／未更新（最新檔為 2026-11-30，預期 2026-12-01）",
    "小恒期權：未能核實／未更新（最新檔為 2026-11-30，預期 2026-12-01）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-01）",
    "股票期權：未能核實／未更新（最新檔為 2026-11-30，預期 2026-12-01）"
  ]
};
