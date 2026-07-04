import Gig from "../models/Gig.js";

// Get All Gigs
export const getAllGigs = (req, res, next) => {
    try {
        const gigs = Gig.getAllGigs();

        res.status(200).json({
            success: true,
            count: gigs.length,
            gigs
        });
    } catch (error) {
        next(error);
    }
};

// Get Single Gig
export const getGigById = (req, res, next) => {
    try {
        const { id } = req.params;

        const gig = Gig.findById(id);

        if (!gig) {
            return res.status(404).json({
                success: false,
                message: "Gig not found"
            });
        }

        res.status(200).json({
            success: true,
            gig
        });
    } catch (error) {
        next(error);
    }
};

// Create Gig
export const createGig = (req, res, next) => {
    try {
        const { title, clientName, budget, status } = req.body;

        const newGig = Gig.create({
            title,
            clientName,
            budget: Number(budget),
            status,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Gig created successfully",
            gig: newGig
        });
    } catch (error) {
        next(error);
    }
};

// Update Gig
export const updateGig = (req, res, next) => {
    try {
        const { id } = req.params;

        const updatedGig = Gig.update(id, req.body);

        if (!updatedGig) {
            return res.status(404).json({
                success: false,
                message: "Gig not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Gig updated successfully",
            gig: updatedGig
        });
    } catch (error) {
        next(error);
    }
};

// Delete Gig
export const deleteGig = (req, res, next) => {
    try {
        const { id } = req.params;

        const deleted = Gig.delete(id);

        if (!deleted) {
            return res.status(404).json({
                success: false,
                message: "Gig not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Gig deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};