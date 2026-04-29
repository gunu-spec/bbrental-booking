var express = require('express')
var mongoose = require('mongoose')
var cors = require('cors')
require('dotenv').config()

var app = express()
app.use(cors())
  app.use(express.json())

mongoose.connect(process.env.MONGO_URI)
  .then(function() { console.log('db connected') })
.catch(function(e) { console.log(e) })

var bSch = new mongoose.Schema({
  cNm: { type: String, required: true },
    cDet: { type: String, required: true },
  iNm: { type: String, required: true },
    dur: { type: Number, required: true },
  cAt: { type: Date, default: Date.now }
})

var Bkg = mongoose.model('Bkg', bSch)

app.post('/api/bookings', async function(req, res) {
  try {
      var d = req.body;
    var b = new Bkg({ cNm: d.cNm, cDet: d.cDet, iNm: d.iNm, dur: d.dur })
      await b.save()
    res.status(201).json(b)
  } catch (err) {
      res.status(400).json({ error: 'err' })
  }
})

app.get('/api/bookings', async function(req, res) {
  try {
      var data = await Bkg.find().sort({ cAt: -1 })
    res.json(data)
  } catch (err) {
      res.status(500).json({ error: 'err' })
  }
})

var p = process.env.PORT || 5000
app.listen(p, function() {
  console.log('server on port ' + p)
})