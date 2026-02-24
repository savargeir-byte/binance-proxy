const express = require("express")
const fetch = require("node-fetch")

const app = express()

app.use(async (req, res) => {
  const url = "https://api.binance.com" + req.url

  try {
    const response = await fetch(url)
    const data = await response.text()

    res.set("Access-Control-Allow-Origin", "*")
    res.status(response.status).send(data)

  } catch (err) {
    res.status(500).send(err.toString())
  }
})

const PORT = process.env.PORT || 10000
app.listen(PORT, () => console.log(`Proxy listening on port ${PORT}`))
