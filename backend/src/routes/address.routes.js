import { Router } from "express";
import { addAddress, getAddresses, updateAddress, deleteAddress } from "../controllers/address.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = Router();

router.post("/", protect, addAddress);
router.get("/", protect, getAddresses);
router.put("/", protect, updateAddress);
router.delete("/", protect, deleteAddress);

export default router;