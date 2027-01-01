import { Router } from "express";
import { register,login, logout,refreshAccessToken, changeCurrentPassword, getCurrentUser, updateAcountDetail, updateUserAvatar, updateUserCoverImage } from "../controllers/user.controller.js";
import {upload} from "../middlewares/multer.middleware.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";
const router=Router();

router.route("/register").post(upload.fields(
    [
        {name:"avatar",maxCount:1},
        {name:"coverImage",maxCount:1}
    ]
),register)

router.route("/login").post(login)
router.route("/logut").post(verifyJWT,logout)
router.route("/refresh-token").post(refreshAccessToken)
router.route("/changepassword").post(verifyJWT,changeCurrentPassword)
router.route("/getuser").get(verifyJWT,getCurrentUser)
router.route("/updatedetail").post(verifyJWT,updateAcountDetail)
router.route("/updateavatar").patch(upload.single("avatar"),verifyJWT,updateUserAvatar)
router.route("/updatecoverimage").patch(upload.single("coverImage"),verifyJWT,updateUserCoverImage)
export default router

