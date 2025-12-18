const express = require("express");
const MyDb = require("../Models/FirstModel");
const MyDb2 = require("../Models/SecondModel");

const Fun = async (req, res) => {
  return res.status(200).json("Working Fine");
};
const data = [
  {
    username: "bhanu",
    password: "password",
  },
  {
    username: "saibhanu",
    password: "1234",
  },
];
const Checking_Data = async (req, res) => {
  //   console.log(res.body);
  var c = 0;
  data.map((ele) => {
    if (ele.username == req.body[0] && ele.password == req.body[1]) {
      return res.status(200).json("User Found");
    } else {
      c = 1;
    }
  });
  if (c == 1) return res.status(200).json("User Not Found");
};

const Sending_Data = async (req, res) => {
  var data = req.body;
  MyDb.insertMany(data)
    .then((result) => {
      return res.status(201).json("Added all record");
    })
    .catch((err) => {
      return res.status(500).json(err);
    });
};

const FunctionData = async (req, res) => {
  var data = req.body;
  const username = data[0].name;
  console.log(data);
  const existingUser = await MyDb2.findOne({ name: username });
  console.log(existingUser);
  if (existingUser) {
    return res.status(500).json("User Already Existed");
  } else {
    MyDb2.insertMany(data)
      .then((result) => {
        return res.status(201).json("Record Added SuccessFully");
      })
      .catch((err) => {
        return res.status(500).json(err);
      });
  }
};

const Finding = async (req, res) => {
  // MyDb.find()
  // MyDb.find({"_id":"66ff7e5f2f272b5bef929e85"})
  // MyDb.find({"username":"Bhanu","password":"123"})
  // MyDb.find({"username":"Bhanu"})
  // MyDb.findById("66ff7e5f2f272b5bef929e86")
  // MyDb.findByIdAndUpdate("66ff7e5f2f272b5bef929e86",{"username":"Sai Bhanu Alamuri"})
  // MyDb.findByIdAndDelete("66ff7e5f2f272b5bef929e86")
  // MyDb.deleteOne({"username":"Bhanu"})
  MyDb.deleteMany({ username: "Bhanu" })
    .then((result) => {
      return res.status(200).json(result);
    })
    .catch((err) => {
      return err.status(500).json(err);
    });
};

exports.FunName = Fun;
exports.Checking_Data = Checking_Data;
exports.Sending_Data = Sending_Data;
exports.FunctionData = FunctionData;
exports.Finding = Finding;
