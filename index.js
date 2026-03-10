require('dotenv').config() 
const express = require('express')
const app = express()
const port = 3000

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.get('/amazon',(req,res) =>{
    res.send("Amazon world largest forest")
})
app.get('/login',(req,res) =>{
    res.send('<h1> Loign the app </h1>')
})
app.get('/signup',(req,res) =>{
    res.send('<h1> Sign the app </h1>')
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
