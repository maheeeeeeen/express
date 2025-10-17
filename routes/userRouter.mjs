import express from "express";
import userController from "../controllers/userController.mjs";

const userRouter = express.Router();


userRouter
.get('/:id', userController.UserById)
.get('/search', userController.UserBySearch)
.post('/add', userController.AddUser)
.delete('/:id', userController.DeleteUser)
.put('/:id', userController.UpdateUser)

export default userRouter