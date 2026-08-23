import Gig from "../models/Gig.js";

const canManageGig = (gig, userId) => gig && gig.createdBy === userId;

export const getAllGigs = (req, res, next) => {
    try {
        const gigs = Gig.getAllGigs();
        res.status(200).json({ success: true, count: gigs.length, gigs });
    } catch (error) {
        next(error);
    }
};

export const getGigById = (req, res, next) => {
    try {
        const gig = Gig.findById(req.params.id);

        if (!gig) {
            return res.status(404).json({ success: false, message: "Gig not found" });
        }

        res.status(200).json({ success: true, gig });
    } catch (error) {
        next(error);
    }
};

export const createGig = (req, res, next) => {
    try {
        const { title, clientName, budget, status } = req.body;

        const newGig = Gig.create({
            title: title.trim(),
            clientName: clientName.trim(),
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

export const updateGig = (req, res, next) => {
    try {
        const gig = Gig.findById(req.params.id);

        if (!gig) {
            return res.status(404).json({ success: false, message: "Gig not found" });
        }

        if (!canManageGig(gig, req.user.id)) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to modify this gig"
            });
        }

        const { title, clientName, budget, status } = req.body;
        const updatedData = {};

        if (title !== undefined) updatedData.title = title.trim();
        if (clientName !== undefined) updatedData.clientName = clientName.trim();
        if (budget !== undefined) updatedData.budget = Number(budget);
        if (status !== undefined) updatedData.status = status;

        const updatedGig = Gig.update(req.params.id, updatedData);

        res.status(200).json({
            success: true,
            message: "Gig updated successfully",
            gig: updatedGig
        });
    } catch (error) {
        next(error);
    }
};

export const deleteGig = (req, res, next) => {
    try {
        const gig = Gig.findById(req.params.id);

        if (!gig) {
            return res.status(404).json({ success: false, message: "Gig not found" });
        }

        if (!canManageGig(gig, req.user.id)) {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to delete this gig"
            });
        }

        Gig.delete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Gig deleted successfully"
        });
    } catch (error) {
        next(error);
    }
};
