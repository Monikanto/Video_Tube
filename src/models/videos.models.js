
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
        type : String ,
        required : true ,
    },

    views : {
        type : Number ,
        default : 0     

        
    },
    duration : {
        type : Number ,
        default : 0     

        
    },

    isPublished  :{
        type :Boolean ,
        default : false
    },

    owner :{
        type : Schema.Types.ObjectId,
        ref : "User",
    }

},{
    timestamps : true
})

export const Video = moongoose.model("Video" , videoSchema)
