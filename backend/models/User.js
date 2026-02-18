import mongoose from "mongoose";

// username, email, password, role (user/admin)

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    roles: {
      type: String,
      role:["user","admin"],
      default:"user",
    },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);

