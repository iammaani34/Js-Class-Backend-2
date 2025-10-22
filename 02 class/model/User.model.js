import mongoose from 'mongoose';

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },

    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }, 
    isverified: {
        type: Boolean,
        default: false
    },
    verificationtoken:{
        type : String
    }
});



const User = mongoose.model('User', userSchema);