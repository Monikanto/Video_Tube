
import moongoose, { Schema } from "mongoose";

const videoSchema = new moongoose.Schema({
    video : {
        type : String ,
        required : true 
    },

    thumbnail : {
        type : String ,
        required : true ,
    },
     title : {
        type : String ,
        required : true ,
    },

    descripttion:{
        
    }
})