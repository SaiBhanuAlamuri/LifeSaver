const express=require('express');
const MyDb=require("../Models/ThridModel");
const LocationData=async(req,res)=>
{
    var data=req.body;
    MyDb.insertMany(data)
    .then(result=>
    {
        return res.status(201).json("Added all record");
    }
    )
    .catch(err=>
    {
        return res.status(500).json(err);
    }
    )

}



const getLocations = async (req, res) => {
  try {
    const locations = await MyDb.find();  
    res.status(200).json(locations);  
  } catch (error) {
    res.status(500).json({ message: 'Error fetching locations', error });
  }
};

exports.LocationData=LocationData;
exports.getLocations=getLocations;
