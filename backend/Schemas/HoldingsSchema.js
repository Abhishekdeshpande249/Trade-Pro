const { Schema } = require("mongoose");

const HoldingsSchema = new Schema({
  name: String,
  qty: Number,
  avg: Number,
  price: Number,
  net: String, // Changed from Number to String
  day: String,
});

module.exports = { HoldingsSchema };
