const User = require("../models/user");
const jwt = require("jsonwebtoken");

const generateToken = (id) =>{
    return jwt.sign({id},process.env.SECRET_KEY,{expiresIn:'1h'});
}

exports.signup = async(req,res) =>{
try{
    const {name , email , password} = req.body;

    const existingUser = await User.findOne({email});
    if(existingUser) return res.status(400).json({msg:"User already exis"});

    const user = await User.create({name , email , password});
    const token = generateToken(user._id);
    return res.status(201).json({
        msg:"User created succesfully",
        user:{id:user._id ,name:user.name , email:user.email},
        token,
    });
}catch(err){
    return res.status(500).json({msg:"Error to find"});
}
}

exports.login = async (req , res) =>{
    try{
        const {email , password} = req.body;
        const existingUser = await User.findOne({email});
        if(!existingUser) return res.status(500).json({msg:"First try to signup"});

        const ismatched = await existingUser.matchPassword(password);
        if(!ismatched) return res.status(500).json({msg:"Invalid password"});

        const token = generateToken(existingUser._id)
        res.status(201).json({
            msg: "Login successful",
            user: { id: existingUser._id, name: existingUser.name, email: existingUser.email },
            token,
        })
    }catch(err){
        res.status(500).json({ error: err.message });

    }
}