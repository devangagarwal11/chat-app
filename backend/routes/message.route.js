import {Router} from "express"
import {sendMessage,getMessage} from "../controllers/message.controller.js"
import {secureRoute} from "../middleware/secureRoute.js"

const router=Router();

router.post("/send/:id",secureRoute,sendMessage)
router.get("/get/:id",secureRoute,getMessage)

export default router