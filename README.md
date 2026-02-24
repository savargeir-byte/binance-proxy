# Binance Proxy

Simple Express.js proxy for Binance API to bypass IP restrictions.

## Deploy to Render

1. Go to https://render.com
2. Sign in with GitHub
3. New → Web Service
4. Select this repo
5. Settings:
   - **Build Command:** `npm install`
   - **Start Command:** `node index.js`
   - **Port:** `10000`
6. Deploy

## Test

```
https://your-render-url.onrender.com/api/v3/time
https://your-render-url.onrender.com/api/v3/klines?symbol=BTCUSDT&interval=15m&limit=5
```
