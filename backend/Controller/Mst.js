const express = require("express");
exports.Sendingdata = async (req, res) => {
  try {
    res.status(200).json("Message Is Sent");
  } catch {
    res.status(404).json("Error is Caught");
  }
};
exports.Postdata = async (req, res) => {
  try {
    res.status(201).json("New Data Element is added");
  } catch {
    res.status(404).json("An errro has occured");
  }
};
