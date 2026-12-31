#!/usr/bin/env python3
"""Fetch latest market & YTD prices from Yahoo Finance into prices.json."""
import datetime as dt
import json
import os
import time
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TICKERS_PATH = os.path.join(ROOT, "tickers.json")
OUT_PATH = os.path.join(ROOT, "prices.json")

HEADERS = {
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36",
    "Accept": "application/json",
}


def fetch_quote(symbol: str):
    enc = urllib.parse.quote(symbol, safe="")
    url = f"https://query1.finance.yahoo.com/v8/finance/chart/{enc}?range=ytd&interval=1d"
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=12) as resp:
        data = json.loads(resp.read().decode("utf-8"))
    result = (data.get("chart") or {}).get("result") or []
    if not result:
        return None
    meta = result[0].get("meta") or {}
    price = meta.get("regularMarketPrice")
    if not isinstance(price, (int, float)) or price <= 0:
        return None

    closes = (((result[0].get("indicators") or {}).get("quote") or [{}])[0].get("close")) or []
    ytd_first = None
    for c in closes:
        if isinstance(c, (int, float)) and c > 0:
            ytd_first = float(c)
            break
    prev_close = meta.get("chartPreviousClose")
    ytd_price = ytd_first if ytd_first else (float(prev_close) if isinstance(prev_close, (int, float)) and prev_close > 0 else float(price))

    return {
        "price": round(float(price), 4),
        "ytdPrice": round(ytd_price, 4),
        "currency": meta.get("currency") or "",
        "exchange": meta.get("exchangeName") or "",
    }


def main():
    with open(TICKERS_PATH, "r", encoding="utf-8") as f:
        tickers = json.load(f).get("tickers", [])

    previous = {}
    if os.path.exists(OUT_PATH):
        try:
            with open(OUT_PATH, "r", encoding="utf-8") as f:
                previous = (json.load(f) or {}).get("quotes", {})
        except Exception:
            previous = {}

    quotes = dict(previous)
    ok = 0
    failed = []
    for sym in tickers:
        try:
            q = fetch_quote(sym)
            if q:
                quotes[sym.upper()] = q
                ok += 1
                print(f"OK {sym}: {q['price']} {q['currency']}")
            else:
                failed.append(sym)
                print(f"SKIP {sym}: sin datos")
        except Exception as exc:
            failed.append(sym)
            print(f"ERR {sym}: {exc}")
        time.sleep(0.25)

    now = dt.datetime.now(dt.timezone.utc)
    hour_utc = now.hour
    if hour_utc < 11:
        session = "apertura_eu"
    elif hour_utc < 18:
        session = "mitad_sesion"
    else:
        session = "cierre_final"

    payload = {
        "updatedAt": now.isoformat().replace("+00:00", "Z"),
        "session": session,
        "count": len(quotes),
        "quotes": quotes,
    }
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        json.dump(payload, f, indent=2, ensure_ascii=False)
        f.write("\n")

    print(f"Done! {ok} updated, {len(failed)} skipped/failed, session={session}")


if __name__ == "__main__":
    main()
