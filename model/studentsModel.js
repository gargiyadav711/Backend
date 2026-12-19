import mongoose from "mongoose";
import studentsSchema from "../schema/studentsSchema.js";

const studentModel =
    mongoose.models.test1 || mongoose.model("test1", studentsSchema);

export default studentModel;