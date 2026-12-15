/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-16 04:09",
  "sessionDate": "2026-12-16",
  "usSessionDate": "2026-12-15",
  "expectedOiDate": "2026-12-15",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -0.52% · VIX 24.47",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-15",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 6948.0098,
        "prev": 6984.5801,
        "chg": -36.5703,
        "pct": -0.52,
        "date": "2026-12-15",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 47978.0391,
        "prev": 48499.5508,
        "chg": -521.5117,
        "pct": -1.08,
        "date": "2026-12-15",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 23328.6816,
        "prev": 23308.75,
        "chg": 19.9316,
        "pct": 0.09,
        "date": "2026-12-15",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 24.47,
        "prev": 24.61,
        "chg": -0.14,
        "pct": -0.57,
        "date": "2026-12-15",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 76.09,
        "prev": 77.52,
        "chg": -1.43,
        "pct": -1.84,
        "date": "2026-12-15",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 4.843,
        "prev": 4.859,
        "chg": -0.016,
        "pct": -0.33,
        "date": "2026-12-15",
        "kind": "raw"
      }
    ],
    "status": null
  },
  "hsi": {
    "ok": false,
    "stale": true,
    "date": "2026-12-14",
    "label": "恒指期權 HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261214.htm",
    "note": "最新檔為 2026-12-14，預期 2026-12-15"
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-12-11",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261211.htm",
    "note": "最新檔為 2026-12-11，預期 2026-12-15"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-15"
  },
  "stocks": {
    "ok": false,
    "stale": true,
    "date": "2026-12-14",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261214.htm",
    "items": [],
    "note": "最新檔為 2026-12-14，預期 2026-12-15"
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-16 00:46",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-16",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Core Retail Sales m/m",
        "actual": "",
        "forecast": "-0.1%",
        "previous": "0.6%"
      },
      {
        "date": "2026-12-16",
        "time": "21:30",
        "ccy": "USD",
        "impact": "high",
        "name": "Retail Sales m/m",
        "actual": "",
        "forecast": "0.0%",
        "previous": "0.2%"
      }
    ],
    "status": null
  },
  "implications": [
    "牆、街貨與隔夜僅作地圖與濾鏡，不構成方向或進場訊號。",
    "隔夜標普波幅不大，不把隔夜當今日方向。"
  ],
  "missing": [
    "恒指期權：未能核實／未更新（最新檔為 2026-12-14，預期 2026-12-15）",
    "小恒期權：未能核實／未更新（最新檔為 2026-12-11，預期 2026-12-15）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-15）",
    "股票期權：未能核實／未更新（最新檔為 2026-12-14，預期 2026-12-15）"
  ]
};
