import mongoose from "mongoose";

export const  connectDB = async () =>{

    await mongoose.connect('mongodb://angelgirl:angelgirl12@ac-bytu7aj-shard-00-00.uyo8hoh.mongodb.net:27017,ac-bytu7aj-shard-00-01.uyo8hoh.mongodb.net:27017,ac-bytu7aj-shard-00-02.uyo8hoh.mongodb.net:27017/?ssl=true&replicaSet=atlas-5tt1n1-shard-0&authSource=admin&appName=Cluster0/dormdash').then(()=>console.log("DB Connected"));
   
}


//mongodb+srv://angelgirl:<db_password>@cluster0.uyo8hoh.mongodb.net/