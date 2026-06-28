
const User = require ('../models/User');
const bcrypt = require ('bcrypt');

const registrar = async (request, response) =>{
    try{
        const nombre = request.body.nombre;
    const email = request.body.email;
    const pasword = request.body.pasword;

    let User = await User.findOne({email: email});
    if(User) return response.status(400).json({ msg: `El usuario $(email) ya existe en la base de datos`})
    
    await User.save();

    }catch (error){
        response.status(500).json({error: error.message})

    }
};