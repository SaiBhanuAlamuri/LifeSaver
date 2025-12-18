const express=require('express')
const nodemailer=require('nodemailer')
const MailSender=(req,res)=>
{
    console.log('comingggg')
    console.log(req.body);

    const Transporter=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:"bsai91713@gmail.com",
            pass:"guij qedy ziqd ecwd"
        }
    });
    const MailOptions={
        from:"bsai91713@gmail.com",
        // to:"saridelavanyarajeswari@gmail.com",
        to:req.body.email,
        sub:"Sending the mail",
        text:"Check Your Mail Madam jii" 
    }
       
    Transporter.sendMail(MailOptions,(err,info)=>
    {
        if(err)
        {
            return res.status(500).json(err);
        }
        return res.status(200).json("Mail Sent Successfully");
    })
    


}
exports.MailSender=MailSender;