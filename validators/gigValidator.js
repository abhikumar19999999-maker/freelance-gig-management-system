const ALLOWED_STATUSES = ["Pending", "In Progress", "Completed"];

const validateText = (value, fieldName) => {
    if (typeof value !== "string" || value.trim() === "") {
        return `${fieldName} cannot be empty`;
    }
    return null;
};

const validateStatus = (status) => {
    if (!ALLOWED_STATUSES.includes(status)) {
        return `Status must be one of: ${ALLOWED_STATUSES.join(", ")}`;
    }
    return null;
};

const validateBudget = (budget) => {
    if (budget === undefined || budget === null || budget === "" || !Number.isFinite(Number(budget)) || Number(budget) <= 0) {
        return "Budget must be greater than 0";
    }
    return null;
};

export const validateGig = (req, res, next) => {
    const { title, clientName, budget, status } = req.body;

    const titleError = validateText(title, "Gig title");
    if (titleError) return res.status(400).json({ success: false, message: titleError });

    const clientError = validateText(clientName, "Client name");
    if (clientError) return res.status(400).json({ success: false, message: clientError });

    const budgetError = validateBudget(budget);
    if (budgetError) return res.status(400).json({ success: false, message: budgetError });

    const statusError = validateStatus(status);
    if (statusError) return res.status(400).json({ success: false, message: statusError });

    next();
};

export const validateGigUpdate = (req, res, next) => {
    const { title, clientName, budget, status } = req.body;

    if (title !== undefined) {
        const error = validateText(title, "Gig title");
        if (error) return res.status(400).json({ success: false, message: error });
    }

    if (clientName !== undefined) {
        const error = validateText(clientName, "Client name");
        if (error) return res.status(400).json({ success: false, message: error });
    }

    if (budget !== undefined) {
        const error = validateBudget(budget);
        if (error) return res.status(400).json({ success: false, message: error });
    }

    if (status !== undefined) {
        const error = validateStatus(status);
        if (error) return res.status(400).json({ success: false, message: error });
    }

    if (Object.keys(req.body).length === 0) {
        return res.status(400).json({ success: false, message: "At least one field is required for update" });
    }

    next();
};
