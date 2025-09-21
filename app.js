// app.js
const express = require('express')
const api = require('./api')
const middleware = require('./middleware')

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.static('public'))
app.use(middleware.cors)
app.use(express.json())

// PRODUCTS
app.get('/', api.handleRoot)
app.get('/products', api.listProducts)
app.get('/products/:id', api.getProduct)
app.post('/products', api.createProduct)
app.put('/products/:id', api.editProduct)        // per README
app.delete('/products/:id', api.deleteProduct)   // per README

// ORDERS (README shows GET for “create”; yes it’s weird; do what it says)
app.get('/orders', api.listOrders)
app.get('/orders/', api.createOrder)

// terminal middleware
app.use(middleware.notFound)
app.use(middleware.handleError)

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`)
})