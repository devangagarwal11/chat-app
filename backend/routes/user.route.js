import { Router } from "express"
import {signup,login,logout,getAllUsers} from "../controllers/user.controller.js"
import {secureRoute} from "../middleware/secureRoute.js"

const router= Router()

router.post("/signup",signup)
router.post("/login",login)
router.post("/logout",logout)

//secured routes
router.get("/getAllUsers",secureRoute,getAllUsers)

export default router;