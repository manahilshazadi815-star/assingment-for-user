
import mongoose from "mongoose";

interface IUser extends mongoose.Document {
  name: string;
  email: string;
  password: string;
}

const userSchema = new mongoose.Schema<IUser>(
  {
    name: {type: String,required: true,trim: true,},
    email: {type: String,required: true,unique: true,lowercase: true,trim: true,},
    password: {type: String,required: true,minlength: 6,select: false,},
  }, { timestamps: true }
);

export const User: mongoose.Model<IUser> =
  mongoose.models.User as mongoose.Model<IUser> ||
  mongoose.model<IUser>("User", userSchema);

export default User;
