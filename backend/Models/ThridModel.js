const express=require('express');
const mongoose=require('mongoose');
const LocationDetails=new mongoose.Schema(
    {
        latitude:
        {
            type:String,
        },
        longitude:
        {
            type:String,
        },
        map_link:
        {
            type:String
        }
    }
);
module.exports=mongoose.model("LoctaionDetails",LocationDetails);