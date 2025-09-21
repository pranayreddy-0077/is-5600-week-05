// api.js
const path = require('path')
const Products = require('./products')
const Orders = require('./orders')   // new
const autoCatch = require('./lib/auto-catch')

const INDEX_PATH = path.join(process.cwd(), 'public', 'index.html')

async function handleRoot (req, res) {
  res.sendFile(INDEX_PATH)
}

// PRODUCTS
async function listProducts (req, res) {
  const { offset = 0, limit = 25, tag } = req.query
  const products = await Products.list({ offset: Number(offset), limit: Number(limit), tag })
  res.json(products)
}

async function getProduct (req, res, next) {
  const product = await Products.get(req.params.id)
  if (!product) return next()
  res.json(product)
}

/**
 * README: createProduct calls Products.create and returns res.json(product)
 */
async function createProduct (req, res, next) {
  const product = await Products.create(req.body)
  res.json(product)
}

/**
 * README uses editProduct for updates
 */
async function editProduct (req, res, next) {
  const change = req.body
  const product = await Products.edit(req.params.id, change)
  res.json(product)
}

/**
 * README uses deleteProduct, calls Products.destroy
 */
async function deleteProduct (req, res, next) {
  const response = await Products.destroy(req.params.id)
  res.json(response)
}

// ORDERS (per README)
async function createOrder (req, res, next) {
  const order = await Orders.create(req.body)
  res.json(order)
}

async function listOrders (req, res, next) {
  const { offset = 0, limit = 25, productId, status } = req.query
  const orders = await Orders.list({ offset: Number(offset), limit: Number(limit), productId, status })
  res.json(orders)
}

module.exports = autoCatch({
  handleRoot,
  listProducts,
  getProduct,
  createProduct,
  editProduct,
  deleteProduct,
  createOrder,
  listOrders
})