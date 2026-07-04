// Validate Create Gig
export const validateGig = (req, res, next) => {
    const { title, clientName, budget, status } = req.body;

    if (!title || title.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Gig title is required"
        });
    }

    if (!clientName || clientName.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Client name is required"
        });
    }

    if (!budget || isNaN(budget) || Number(budget) <= 0) {
        return res.status(400).json({
            success: false,
            message: "Budget must be greater than 0"
        });
    }

    if (!status || status.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Status is required"
        });
    }

    next();
};

// Validate Update Gig
export const validateGigUpdate = (req, res, next) => {
    const { title, clientName, budget, status } = req.body;

    if (title !== undefined && title.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Gig title cannot be empty"
        });
    }

    if (clientName !== undefined && clientName.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Client name cannot be empty"
        });
    }

    if (
        budget !== undefined &&
        (isNaN(budget) || Number(budget) <= 0)
    ) {
        return res.status(400).json({
            success: false,
            message: "Budget must be greater than 0"
        });
    }

    if (status !== undefined && status.trim() === "") {
        return res.status(400).json({
            success: false,
            message: "Status cannot be empty"
        });
    }

    next();
};