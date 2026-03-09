// const checkSession=(req,res,next)=>{
//     if(req.session.user){
//        return  next()
//     }else{
//         res.redirect('/user/login')
//     }
// }
// const isLogin=(req,res,next)=>{
//       if(req.session.user){
//         res.redirect('/user/home'  )
//       }
//       else{
//         next()}
        
// }

// module.exports={
//     checkSession,
//     isLogin
// }



const checkSession = (req, res, next) => {
    try {
        if (req.session.user) {
            return next()
        } else {
            return res.redirect('/user/login')
        }
    } catch (error) {
        console.log("Session check error:", error)
        return res.redirect('/user/login')
    }
}

const isLogin = (req, res, next) => {
    try {
        if (req.session.user) {
            return res.redirect('/user/home')
        } else {
            return next()
        }
    } catch (error) {
        console.log("Login middleware error:", error)
        return next()
    }
}

module.exports = {
    checkSession,
    isLogin
}