import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export function hashpassword (password:string):string{
  const saltRound =10;
  const hashPasssword = bcrypt.hashSync(password,saltRound);
  return hashPasssword;
}
export async function comparePassword(plainPassword:string,hashedPassword:string):Promise<boolean>
{
  return await bcrypt.compare(plainPassword,hashedPassword);
}
export function generateToken(payLoad:object):string{
  const secretKey = process.env.JWT_SECRET as string;
  if(!secretKey){
    throw new Error("JWT_SECRET is not defined in environment variable");
  }
  const token =jwt.sign(payLoad,secretKey,{expiresIn:"24h"})
  return token;
}