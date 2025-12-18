const express=require('express');
const MyDb=require("../Models/FourModel");
const Inserting=async(req,res)=>
{

    const Data=req.body;
    MyDb.insertMany(Data).
    then((result)=>
    {
        return res.status(200).json("All Records Are Added SuccessFully");
    })
    .catch((err)=>
    {
        return res.status(500).json(err);
    })

}

const Update_Details= async (req, res) =>{
    try {
        const updatedRecord = await MyDb.findOneAndUpdate(
            { userRollNumber: "22A91A61D1" },
            { userName: "RAM CHARAN" },
            { new: true }
        );
        if (!updatedRecord) {
            return res.status(404).json({ message: "Record not found" });
        }
        res.status(200).json({ message: "Record updated successfully", data: updatedRecord });
    } catch (error) {
        res.status(500).json({ message: "Error updating record", error: error.message });
    }
}

const DeleteRecord=async(req,res)=>
{

    try {
        const result = await MyDb.deleteMany({ userCollege: "ACOE", userGender:"Male" });
        res.status(200).json({ message: "Records deleted successfully", deletedCount: result.deletedCount });
    } catch (error) {
        res.status(500).json({ message: "Error deleting records", error: error.message });
    }

}




exports.Inserting=Inserting;
exports.Update_Details=Update_Details;
exports.DeleteRecord=DeleteRecord;







// const VedaDetails = require("../models/VedaDetails");

// const EntireController = {
//     async addRecord(req, res) {
//         try {
//             const newRecord = new VedaDetails(req.body);
//             await newRecord.save();
//             res.status(201).json({ message: "Record added successfully", data: newRecord });
//         } catch (error) {
//             res.status(500).json({ message: "Error adding record", error: error.message });
//         }
//     },
//     async updateRecord(req, res) {
//         try {
//             const updatedRecord = await VedaDetails.findOneAndUpdate(
//                 { userRollNumber: "22A91A61D1" },
//                 { userName: "RAM CHARAN" },
//                 { new: true }
//             );
//             if (!updatedRecord) {
//                 return res.status(404).json({ message: "Record not found" });
//             }
//             res.status(200).json({ message: "Record updated successfully", data: updatedRecord });
//         } catch (error) {
//             res.status(500).json({ message: "Error updating record", error: error.message });
//         }
//     },
//     async deleteRecords(req, res) {
//         try {
//             const result = await VedaDetails.deleteMany({ userCollege: "ACOE", userGender: "MALE" });
//             res.status(200).json({ message: "Records deleted successfully", deletedCount: result.deletedCount });
//         } catch (error) {
//             res.status(500).json({ message: "Error deleting records", error: error.message });
//         }
//     }
// };

// module.exports = EntireController;

