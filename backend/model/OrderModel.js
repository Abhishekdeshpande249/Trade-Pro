const { model } = require("mongoose");

const { positionsModel } = require("../Schemas/OrderSchema");

const PositionsModel = new model("position", positionsModel);

module.exports = { PositionsModel };
