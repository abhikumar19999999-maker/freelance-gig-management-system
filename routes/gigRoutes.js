import express from "express";
import {
    getAllGigs,
    getGigById,
    createGig,
    updateGig,
    deleteGig
} from "../controllers/gigController.js";

import authMiddleware from "../middleware/authMiddleware.js";
import {
    validateGig,
    validateGigUpdate
} from "../validators/gigValidator.js";

const router = express.Router();

// Public Routes
router.get("/", getAllGigs);
router.get("/:id", getGigById);

// Protected Routes
router.post("/", authMiddleware, validateGig, createGig);

router.put(
    "/:id",
    authMiddleware,
    validateGigUpdate,
    updateGig
);

router.delete(
    "/:id",
    authMiddleware,
    deleteGig
);

export default router;