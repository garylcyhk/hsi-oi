/* Exodus morning brief — generated, do not edit by hand.
   Builder: scripts/update_morning_brief.py
   Schedule: weekday 09:00 Asia/Hong_Kong (cron 0 1 * * 1-5).
   Missing feeds stay empty with 未能核實／未更新. Never invents walls or prices.
*/
window.MORNING_BRIEF = {
  "asOf": "2026-12-31 15:49",
  "sessionDate": "2026-12-31",
  "usSessionDate": "2026-12-30",
  "expectedOiDate": "2026-12-30",
  "tz": "HKT",
  "title": "香港早晨 · 美股收市／小恒早盤",
  "disclaimer": "研究用，非買賣建議。牆與街貨為對沖地圖，不構成投資建議。",
  "pipeline": "GitHub Action 平日 09:00 HKT（cron 0 1 * * 1-5）由 scripts/update_morning_brief.py 寫入 morning-brief/data.js。",
  "closed": false,
  "oneLiner": "標普 -0.84% · VIX 16.82",
  "us": {
    "ok": true,
    "stale": false,
    "asOf": "2026-12-30",
    "source": "https://query1.finance.yahoo.com/v8/finance/chart",
    "sourceNote": "Yahoo Finance 日線收市（美東日期）",
    "items": [
      {
        "symbol": "^GSPC",
        "name": "標普 S&P 500",
        "ok": true,
        "stale": false,
        "last": 7331.4399,
        "prev": 7393.3999,
        "chg": -61.96,
        "pct": -0.84,
        "date": "2026-12-30",
        "kind": "%"
      },
      {
        "symbol": "^DJI",
        "name": "道指 Dow",
        "ok": true,
        "stale": false,
        "last": 49962.5117,
        "prev": 50455.9414,
        "chg": -493.4297,
        "pct": -0.98,
        "date": "2026-12-30",
        "kind": "%"
      },
      {
        "symbol": "^IXIC",
        "name": "納指 Nasdaq",
        "ok": true,
        "stale": false,
        "last": 24729.8203,
        "prev": 24936.3301,
        "chg": -206.5098,
        "pct": -0.83,
        "date": "2026-12-30",
        "kind": "%"
      },
      {
        "symbol": "^VIX",
        "name": "VIX",
        "ok": true,
        "stale": false,
        "last": 16.82,
        "prev": 15.55,
        "chg": 1.27,
        "pct": 8.17,
        "date": "2026-12-30",
        "kind": "pt"
      },
      {
        "symbol": "CL=F",
        "name": "WTI 原油",
        "ok": true,
        "stale": false,
        "last": 79.72,
        "prev": 76.36,
        "chg": 3.36,
        "pct": 4.4,
        "date": "2026-12-31",
        "kind": "%"
      },
      {
        "symbol": "^TNX",
        "name": "美10年期債 Yahoo ^TNX",
        "ok": true,
        "stale": false,
        "last": 5.056,
        "prev": 5.064,
        "chg": -0.008,
        "pct": -0.16,
        "date": "2026-12-30",
        "kind": "raw"
      }
    ],
    "status": null
  },
  "hsi": {
    "ok": false,
    "stale": true,
    "date": "2026-12-29",
    "label": "恒指期權 HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/hsioc261229.htm",
    "note": "最新檔為 2026-12-29，預期 2026-12-30"
  },
  "mini": {
    "ok": false,
    "stale": true,
    "date": "2026-12-29",
    "label": "小型恒指 Mini-HSI",
    "status": "未能核實／未更新",
    "sourceUrl": "https://www.hkex.com.hk/chi/stat/dmstat/dayrpt/mhioc261229.htm",
    "note": "最新檔為 2026-12-29，預期 2026-12-30"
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
    "note": "最新街貨欄 2026-10-27，預期 2026-12-30"
  },
  "stocks": {
    "ok": true,
    "stale": false,
    "date": "2026-12-30",
    "sourceUrl": "https://www.hkex.com.hk/eng/stat/dmstat/dayrpt/dqe261230.htm",
    "status": null,
    "items": [
      {
        "hkats": "TCH",
        "code": "00700",
        "name": "騰訊 Tencent",
        "close": 352.8,
        "volume": 82843,
        "callOI": 1399705,
        "putOI": 776232,
        "callWall": 500.0,
        "putWall": 350.0,
        "reason": "收市 352.8 · 認購牆 500.0 OI 45360 · 距認購牆 147.2 · 認沽牆 350.0 OI 23843 · 距認沽牆 2.8 · 成交 82843"
      },
      {
        "hkats": "ALB",
        "code": "09988",
        "name": "阿里巴巴 Alibaba",
        "close": 81.6,
        "volume": 51509,
        "callOI": 1003452,
        "putOI": 804632,
        "callWall": 170.0,
        "putWall": 80.0,
        "reason": "收市 81.6 · 認購牆 170.0 OI 26159 · 距認購牆 88.4 · 認沽牆 80.0 OI 10531 · 距認沽牆 1.6 · 成交 51509"
      },
      {
        "hkats": "MIU",
        "code": "01810",
        "name": "小米 Xiaomi",
        "close": 24.12,
        "volume": 27849,
        "callOI": 598494,
        "putOI": 460957,
        "callWall": 30.0,
        "putWall": 23.0,
        "reason": "收市 24.12 · 認購牆 30.0 OI 19500 · 距認購牆 5.88 · 認沽牆 23.0 OI 15410 · 距認沽牆 1.12 · 成交 27849"
      },
      {
        "hkats": "MET",
        "code": "03690",
        "name": "美團 Meituan",
        "close": 69.75,
        "volume": 27389,
        "callOI": 465504,
        "putOI": 402275,
        "callWall": 90.0,
        "putWall": 45.0,
        "reason": "收市 69.75 · 認購牆 90.0 OI 17721 · 距認購牆 20.25 · 認沽牆 45.0 OI 15378 · 距認沽牆 24.75 · 成交 27389"
      },
      {
        "hkats": "HEX",
        "code": "00388",
        "name": "港交所 HKEX",
        "close": 358.6,
        "volume": 12146,
        "callOI": 234294,
        "putOI": 159365,
        "callWall": 420.0,
        "putWall": 340.0,
        "reason": "收市 358.6 · 認購牆 420.0 OI 8764 · 距認購牆 61.4 · 認沽牆 340.0 OI 7268 · 距認沽牆 18.6 · 成交 12146"
      },
      {
        "hkats": "KST",
        "code": "01024",
        "name": "快手 Kuaishou",
        "close": 22.12,
        "volume": 15345,
        "callOI": 355263,
        "putOI": 200116,
        "callWall": 45.0,
        "putWall": 20.0,
        "reason": "收市 22.12 · 認購牆 45.0 OI 11892 · 距認購牆 22.88 · 認沽牆 20.0 OI 7709 · 距認沽牆 2.12 · 成交 15345"
      }
    ]
  },
  "calendar": {
    "ok": true,
    "asOf": "2026-12-31 11:41",
    "source": "https://www.forexfactory.com/calendar",
    "items": [
      {
        "date": "2026-12-31",
        "time": "03:00",
        "ccy": "USD",
        "impact": "high",
        "name": "FOMC Meeting Minutes",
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
    "恒指期權：未能核實／未更新（最新檔為 2026-12-29，預期 2026-12-30）",
    "小恒期權：未能核實／未更新（最新檔為 2026-12-29，預期 2026-12-30）",
    "牛熊街貨：未能核實／未更新（最新街貨欄 2026-10-27，預期 2026-12-30）"
  ]
};
