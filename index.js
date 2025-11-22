const express = require("express");
const app = express();
const PORT = 8080;
const path = require("path");
 
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({ extended: true }));


let tasks = [
    {
        username:"denis",
        tasks:[
            { name:"do exercise", done:false },
            { name:"singing", done:false },
            { name:"drawing", done:false }
        ],
    },
    {
        username:"lobi",
        tasks:[
            { name:"washing clothes", done: false}
        ],
    },
    {
        username:"jer",
        tasks:[
            { name:"stock market", done: false}
        ],
    }
]


app.get("/task",(req,res)=>{
    res.render("index.ejs",{ tasks });
})

app.get("/task/new", (req,res) => {
    res.render("newuser");
})

app.post("/task", (req, res) => {
    let { username } = req.body; 
    tasks.push({ username, tasks: [] });    
    res.redirect("/task");      
});

app.post("/task/add/:username", (req, res) => {
    // Find the user and add the task in one line
    tasks.find(u => u.username === req.params.username)?.tasks.push({ name: req.body.task, done: false });

    // Go back to task list
    res.redirect("/task");
});

app.post("/task/done/:username/:index", (req, res) => {
  let user = tasks.find(u => u.username === req.params.username);
  if (user) user.tasks[req.params.index].done = !user.tasks[req.params.index].done;
  res.redirect("/task");
});

app.get("/",(req,res)=>{
    res.send(`server is working on Port ${PORT}`);
})

app.listen(PORT,(req,res)=>{
    console.log(`listning to ${PORT}`);
});