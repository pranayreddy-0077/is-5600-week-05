// db.js
const mongoose = require('mongoose')

/**
 * Uses local Mongo in Codespaces (docker-compose).
 * If you set MONGODB_URI in .env, that will override.
 */
mongoose.connect(
  process.env.MONGODB_URI || 'mongodb://root:example@localhost:27017/?authSource=admin',
  {
    useNewUrlParser: true,
    useUnifiedTopology: true
  }
)

module.exports = mongoose