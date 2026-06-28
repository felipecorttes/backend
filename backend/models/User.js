const mongoose = require ('mongoose');

const userschema = new mongoose.Schema({
    nombre:{
        type: String,
        require: true
    },
    email:{
        type: String,
        require: true,
        unique: true
    },
    pasword:{
        type: String,
        require: true
    }
});

module.exports= mongoose.model('user',userschema);