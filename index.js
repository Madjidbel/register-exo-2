const express = require("express");
const app = express();
require('dotenv').config()
const port = process.env.PORT;
const chalk = require("chalk").default;
app.use(express.json())
const users = []

app.post("/register",(req,res)=>{
    const {name , email , age , password} = req.body
    if(!name || !email || !password){
        return res.status(400).send("name and email and password are required")
    }
    if(name.length < 3){
        return res.status(400).send("name must be three character or longer")
    }
    if(password.length < 8 ){
        return res.status(400).send("password must be eight character or longer")
    }
    if(age){
        if(age < 0){
            return res.status(400).send("age must be an integer")
        }
    }
    
    if(!email.endsWith("@gmail.com")){
        return res.status(400).send("Must be a valid email") 
    }
    const newuser = {
        name,email,age,password
    };
    users.push(newuser)
    
    res.status(201).json(users)
})

app.listen(port, () => {
  console.log(chalk.blue(`server is runing on port ${port}`));
});
