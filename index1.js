import mongoose from "mongoose";
async function dbConnection (){
    await mongoose.connect("mongodb://localhost:27017/")
    const schema = mongoose.Schema({
        name:String,
    })

    const testModel = mongoose.model('test1',schema);
    const result = await testModel.find();
    console.log(result);
}
dbConnection();