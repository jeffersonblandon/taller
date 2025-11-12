import express flom "express";
import {createUser, getAllusers, getUserById, updateUser, deleteUser} from "";
const route = express.Router();

route.get("/",getAllusers)
route.get("/:idd",getUserById)
route.post("/",createUser)
route.put("/",updateUser)
route.delete("/:id",deleteUser)