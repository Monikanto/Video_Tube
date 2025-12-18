import moongoose, { Schema } from "mongoose";

const userSchema = new moongoose.Schema(
  {
    username: {
      type: String,
      require: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    email: {
      type: String,
      require: true,
      unique: true,
      lowercase: true,
    },

    fullname: {
      type: String,
      require: true,
      trim: true,
    },

    avatar: {
      type: String,
      require: true,
    },
    coverImage: {
      type: String,
    },

    watchHistory: [
      {
        type: Schema.Types.ObjectId,
        ref: "Video",
      },
    ],

    password: {
      type: String,
      required: [true, " password is required "],
    },

    refresToken: {
      type: String,
    },
  },

  {
    timestamps: true,    // this automatically give the createAT and updateAt
  }
);

export const User = moongoose.model("User", userSchema);
