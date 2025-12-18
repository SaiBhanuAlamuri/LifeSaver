const express=require('express');
const mongoose=require('mongoose');
const StudentDetails=new mongoose.Schema(
    {
        name:
        {
            type:String,
        },
        age:
        {
            type:Number,
        },
        roll:
        {
            type:String,
        },
        college:
        {
            type:String,
        }
    }
);
module.exports=mongoose.model("StudentDetails",StudentDetails)