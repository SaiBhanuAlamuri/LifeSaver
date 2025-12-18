const express = require("express");
const mongoose = require("mongoose");
const VedaDetails = new mongoose.Schema({
  userTeamCode: {
    type: String,
  },
  userRollNumber: {
    type: String,
  },
  userName: {
    type: String,
  },
  userMobile: {
    type: String,
  },
  userCollege: {
    type: String,
  },
  userEmail: {
    tyepe: String,
  },
  userGender: {
    type: String,
  },
  userDepartment: {
    type: String,
  },
  userLocation: {
    type: String,
  },
  userYear: {
    type: String,
  },
  userEventCategory: {
    type: String,
  },
  userEvent: {
    type: String,
  },
  userTeamsize: {
    type: String,
  },
  userAccomodation: {
    type: String,
  },
  otherCollege: {
    type: String,
  },
});
module.exports = mongoose.model("VedaDetails", VedaDetails);
