import mongoose from "mongoose";

export const connectDB = async () => {

    await mongoose.connect('mongodb+srv://VINAY:Vinay2614@cluster0.xd0bfre.mongodb.net/food-del').then(() => console.log("DB Connected"));

}


// add your mongoDB connection string above.
// Do not use '@' symbol in your databse user's password else it will show an error.