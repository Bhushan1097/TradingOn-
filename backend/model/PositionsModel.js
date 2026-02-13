const { model } = require("mongoose");
const { PositinosSchema } = require("../schemas/PositionsSchema");

const PositionsModel = model("Position", PositinosSchema);

module.exports = { PositionsModel };