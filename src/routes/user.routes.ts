 import { Router }  from "express";
 import {registerUser, loginUser, getUsers,}  from "../controllers/user.controller.js";

const router = Router();
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/getuser",getUsers)

export default router