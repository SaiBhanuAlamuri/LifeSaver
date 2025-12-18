const express = require("express");
const EntireController = require("../Controller/VedaController");

// const Experiment = require("../Controller/Mst");

const Route = express.Router();
Route.post("/Data-Insert", EntireController.Inserting);
Route.post("/UpdateReq", EntireController.Update_Details);
Route.get("/DeleteReq", EntireController.DeleteRecord);

module.exports = Route;
