const User = require('../model/userModel')
const bcrypt = require('bcrypt')
const saltround=10;



const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    const user=await User.findOne({email})
    if(user) return res.render('user/register',{message:'User already exists'})

    const hashedPassword= await bcrypt.hash(password,saltround)    

    const newUser = new User({ 
        name, 
        email, 
        password:hashedPassword
    });
    await newUser.save();

    res.render('user/login',{message:'User created successfully'})
  } catch (error) {
    res.render('user/register',{message:'Something went wrong'})
    
  }
};

const logout=(req,res)=>{
    req.session.user=null
    res.redirect('/user/login')
}
const login = async (req,res)=> {
    try{
        const {email,password}=req.body
        const user=await User.findOne({email})
         
        if(!user) return res.render('user/login',{message:'User does not exist'})

        const isMatch=await bcrypt.compare(password,user.password)
        if(!isMatch) return res.render('user/login',{message:'Incorrect password'})

            req.session.user=true
        
        res.render('user/userHome',{message:'Login successfully'})    

    }catch (error){
          res.send("Error registering user: " + error.message)
    }
}
 
const loadRegister=(req,res)=>{
    try{
        res.render('user/register')
    }catch(error){
        res.send("Error registering user: " + error.message);
    }
}
const loadLogin=(req,res)=>{
    try{
        res.render('user/login')
    }catch(error){
        res.send("Error registering user: " + error.message)
    }
}

const loadHome=(req,res)=>{
    try{
        console.log('siva')
        res.render('user/userHome')
    }catch(error){
        console.log(error)
        res.send("Error registering user: " + error.message)
    }

}
module.exports={
    registerUser,
    loadLogin,
    loadRegister,
    login,
    loadHome,
    logout
}