import mongoose from "mongoose";

const userSchema = mongoose.Schema({
    fullname: {
        type: String,
        required: true,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    studentId: {
        type: String,
        required: false,
    },
    university: {
        type: String,
        required: false,
    },
    contactNumber: {
        type: String,
        required: false,
    },
    year: {
        type: String,
        required: false,
    }
});
const User = mongoose.model("User", userSchema);
export default User;