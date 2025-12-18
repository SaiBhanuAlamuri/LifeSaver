const express = require("express");
const Entire = require("../Controller/Mst");
const Route = express.Router();
Route.get("/get-data", Entire.Sendingdata);
Route.post("/post-data", Entire.Postdata);
module.exports = Route;
