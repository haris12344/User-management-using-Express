const express = require('express');
const app = express();
const users = [];
app.set("view engine", "ejs");
app.use(express.urlencoded({extended:true}));

app.get('/',(req,res) => {
    let userCount = users.length;
    res.render('index',{users, userCount});
});

app.get('/addUser',(req,res)=>{
    res.render('addUser');
});

app.post('/add',(req,res)=>{
    let {name,email,img} = req.body;
    let user =  {
        name: name,
        email: email,
        img: img,
    };
    users.push(user);
    console.log(users);
    res.redirect('/');
});

app.get('/delete',(req,res) => {
    res.render('delete');
});

app.post('/delete',(req,res) => {
    let {id} = req.body;
    users.splice(id,1);
    res.redirect('/');
});

app.post('/edit',(req,res) => {
    let {id} = req.body;
    let user = users[id];
    res.render('editUser',{id, user});
});

app.post('/editUser',(req,res)=> {
    let {id,name,email,img} = req.body;
    users.splice(id,1,{name:name, email: email, img: img});
    res.redirect('/');
});

app.listen(8000,()=>{
    console.log("Server is starting at the port 8000.");
});