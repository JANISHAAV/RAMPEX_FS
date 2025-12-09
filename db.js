const mongoose=require('mongoose');
const uri='mongodb+srv://kanimozhis23it:root@cluster0.q5i69l6.mongodb.net/?appName=Cluster0'
mongoose.connect(uri)
const connection=mongoose.connection;
connection.once('open',()=>{
    console.log("MongoDB Connection established successfully")
})