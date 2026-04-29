import React, { useState, useEffect } from 'react'
import './index.css'

function App() {
  var [bkgs, setBkgs] = useState([])
    var [ld, setLd] = useState(true)
  var [msg, setMsg] = useState('')

    var [frm, setFrm] = useState({
      cNm: '',
        cDet: '',
      iNm: '',
        dur: 1
    })

  var itms = [
      { id: 1, nm: 'Mountain Bike', dsc: 'Premium off-road bicycle' },
    { id: 2, nm: 'MacBook Pro', dsc: '16-inch, M3 Pro chip' },
      { id: 3, nm: 'DSLR Camera', dsc: 'Canon EOS R5 with lens' },
    { id: 4, nm: 'Projector', dsc: '4K Ultra HD, 3000 lumens' }
  ]

    useEffect(function() {
      fBkgs()
    }, [])

  async function fBkgs() {
      try {
        var res = await fetch('http://localhost:5000/api/bookings')
          var d = await res.json()
        setBkgs(d)
      } catch (e) {
          console.log(e)
            setMsg('failed to load')
      } finally {
          setLd(false)
      }
  }

    function chg(e) {
      setFrm({ ...frm, [e.target.name]: e.target.value })
    }

  async function sub(e) {
      e.preventDefault()
        try {
          var res = await fetch('http://localhost:5000/api/bookings', {
              method: 'POST',
            headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify(frm)
          })
            if (res.ok) {
              var nb = await res.json()
                
              var nArr = [];
                nArr.push(nb)
              for(var i=0; i<bkgs.length; i++) { nArr.push(bkgs[i]) }
                
              setBkgs(nArr)
                setFrm({ cNm: '', cDet: '', iNm: '', dur: 1 })
              setMsg('Booking confirmed!')
                setTimeout(function(){ setMsg('') }, 3000)
            }
        } catch (err) {
            setMsg('Error booking')
        }
    }

    return (
      <div className="wrp">
        <header className="hdr">
      <h1>Simple Rental Booking System</h1>
        <p>Book premium items instantly.</p>
      </header>

      {msg !== '' && (
          <div className="msg-b">{msg}</div>
      )}

      <div className="mn-cnt">
        <div className="crd">
      <h2>Available Items</h2>
        <div className="i-grd">
      {itms.map(function(i) {
          return (
              <div className="i-crd" key={i.id}>
            <h3>{i.nm}</h3>
              <p>{i.dsc}</p>
            </div>
          )
      })}
        </div>

      <h2>New Booking</h2>
        <form onSubmit={sub}>
      <div className="f-grp">
        <label>Customer Name</label>
      <input type="text" name="cNm" value={frm.cNm} onChange={chg} required />
        </div>
      <div className="f-grp">
        <label>Contact Details</label>
      <input type="text" name="cDet" value={frm.cDet} onChange={chg} required />
        </div>
      <div className="f-grp">
        <label>Select Item</label>
      <select name="iNm" value={frm.iNm} onChange={chg} required>
        <option value="">Choose an item</option>
      {itms.map(function(i) {
          return <option key={i.id} value={i.nm}>{i.nm}</option>
      })}
        </select>
      </div>
        <div className="f-grp">
      <label>Duration (days)</label>
        <input type="number" name="dur" min="1" max="30" value={frm.dur} onChange={chg} required />
      </div>
        <button type="submit" className="s-btn">Confirm Booking</button>
      </form>
        </div>

      <div className="crd">
        <h2>Booking Records</h2>
      {ld ? (
          <p>Loading...</p>
      ) : bkgs.length === 0 ? (
          <p className="emp">No bookings yet.</p>
      ) : (
          <div className="tbl-w">
        <table className="b-tbl">
      <thead>
        <tr>
      <th>Customer</th>
        <th>Contact</th>
      <th>Item</th>
        <th>Duration</th>
      <th>Date</th>
        </tr>
      </thead>
        <tbody>
      {bkgs.map(function(b) {
          return (
              <tr key={b._id}>
            <td>{b.cNm}</td>
              <td>{b.cDet}</td>
            <td>{b.iNm}</td>
              <td>{b.dur} days</td>
            <td>{new Date(b.cAt).toLocaleDateString()}</td>
              </tr>
          )
      })}
        </tbody>
      </table>
        </div>
      )}
        </div>
      </div>

      <footer className="ftr">
        made by Atharva Zope(123B1D067)
      </footer>
        </div>
    )
}

export default App