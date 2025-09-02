const { model } = require("mongoose");
const { PositionSchema } = require("../Schemas/PositionSchema");

const PositionsModel = model("position", PositionSchema);

module.exports = { PositionsModel };