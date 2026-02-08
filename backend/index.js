let express = require('express')
let cors = require('cors')
let pool = require('./dataBase')


let app = express()
app.use(cors())
let port = 8080


// all the middel wares 

app.use(express.json()); // Essential for parsing application/json

//sending and getting server data using pool 
// sending the data to the backend after getting from the front end 
let q = 'insert into users (name,email,password) values(?,?,?);'
app.post('/users/create',(req,res)=>{
    console.log("the pol been touch");
    console.log('the body is ',req.body);
    
    let {name,email,password} = req.body;
    pool.execute(q,[name,email,password],(err, result)=>{
       console.log('the result is : ',result)
    })
    res.status(200).json({'message':"user is created"})
})



app.listen(port,()=>{
    console.log('server is started at ',port);
})