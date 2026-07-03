const studentController={
    home:(req,res) => {
        res.send("this is students home page");
    },
    marks:(req,res)=>{
        res.send("ye ho gaya");
    }
    attendance:(req,res)=>{
        res.send("mirai ")
    }
}






module.exports = studentController;