const authHandler = (req,res,next)=>{

    console.log("Authentication Checked");

    next();
}

module.exports = authHandler;