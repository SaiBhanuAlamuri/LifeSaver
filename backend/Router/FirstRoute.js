const express = require("express");
const EntireController = require("../Controller/FirstController");
const Entiresecond = require("../Controller/SecondController");
const Mailrel = require("../Controller/Mailrelated");
const Fileimg = require("../Controller/Image");

// const Experiment = require("../Controller/Mst");

const Route = express.Router();
Route.get("/Testing-Api", EntireController.FunName);
Route.post("/Checking-Data", EntireController.Checking_Data);
Route.post("/Add-Data", EntireController.Sending_Data);
Route.post("/Frontend", EntireController.FunctionData);
Route.get("/Find-Data", EntireController.Finding);
Route.post("/Locationwise", Entiresecond.LocationData);
Route.get("/getlocation", Entiresecond.getLocations);
// Image Api
Route.post("/getimage", Fileimg.Fileupload);
//Mail Api
Route.post("/send-mail", Mailrel.MailSender);

// Route.get("/About-Try", Experiment.myMethod);
// Route.get("/about", Experiment.aboutMethod);
module.exports = Route;
