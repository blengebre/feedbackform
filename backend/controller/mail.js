const mongoose=require('mongoose');
require('dotenv').config();
const transport=require('nodemailer').createTransport({
    service:'Gmail',
    auth:{
        user:process.env.GMAILUSER,
        pass:process.env.GMAILPASS
    }
});
module.exports=transport;