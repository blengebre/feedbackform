const Inter=require('../model/inter');
const transport=require('./mail');
const enterUser=async(req,res)=>{
    const{name,email,message}=req.body;
    if(!name||!email||!message){
        return  res.status(400).json({error:'Please fill all the fields'});
    }
    try{
        const existingUser=await Inter.create({name,email,message});
        const mailOptions={
            from:process.env.GMAILUSER,
            to:email,
            subject:'Thank you for your message',
            text:`Dear ${name},\n\nThank you for reaching out. We have received your message and will get back to you shortly.\n\nBest regards,\nTeam`
        };
        transport.sendMail(mailOptions,(error,info)=>{
            if(error){
                console.error('Error sending email:',error);
            }else{
                console.log('Email sent:',info.response);
            }
        });
        return res.status(201).json({message:'User entered successfully',user:existingUser});
    }catch(err){
        console.error('Error entering user:',err);
        return res.status(500).json({error:'Server error'});
    }
};
module.exports={enterUser};