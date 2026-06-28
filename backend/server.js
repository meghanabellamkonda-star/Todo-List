const express=require('express');
const cors=require('cors');
const mysql=require('mysql2');
const app=express();
app.use(cors());
app.use(express.json())
app.listen('3000',()=>{
    console.log('Server is running on port 3000');
})
app.get('/',(req,res)=>{
  
    db.query('select * from items',(err,result)=>{
        if(err)
        {
            console.log('error occured-not getting');
            return;
        }
       console.log("data",result);
       res.send(result);
    })
    
})
app.post('/add-items',(req,res)=>{
    console.log(req.body);
    db.query(`insert into items(itemname) values('${req.body.input}')`,(err,result)=>{
        if(err)
        {
            console.log('error occured-not created');
            return;
        }
       console.log("row created successfully");
    });

})
app.delete('/delete-items',(req,res)=>{
    db.query(`delete from items where id='${req.body.ID}'`,(err,result)=>{
        if(err)
        {
            console.log('error occured-not created',err);
            return;
        }
       console.log("deleted  successfully");
    });
   
})
app.put('/edit-items',(req,res)=>{
    console.log(req.body);
    db.query(`update items set itemname='${req.body.input}' where id=${req.body.ID}`,(err,result)=>{
        if(err)
        {
            console.log('error occured-not created');
            return;
        }
       console.log("editted successfully");
    });

})
const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"meghana05.@",
    database:"todolist"
});
db.connect((err,result)=>{
    if(err)
    {
        console.log('Error Occured ',err);
    }
    else{
        console.log('database is connected successfully');
    }
})