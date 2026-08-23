const VALID_STATUSES = ["Pending", "In Progress", "Completed"];

const isValidText = (value) => typeof value === "string" && value.trim().length > 0;
const isValidBudget = (value) => value !== "" && value !== null && value !== undefined && Number.isFinite(Number(value)) && Number(value) > 0;

export const validateGig = (req, res, next) => {
    const { title, clientName, budget, status } = req.body;

    if (!isValidText(title)) return res.status(400).json({ success: false, message: "Gig title is required" });
    if (!isValidText(clientName)) return res.status(400).json({ success: false, message: "Client name is required" });
    if (!isValidBudget(budget)) return res.status(400).json({ success: false, message: "Budget must be greater than 0" });
    if (!VALID_STATUSES.includes(status)) return res.status(400).json({ success: false, message: "Status must be Pending, In Progress, or Completed" });

    next();
};

export const validateGigUpdate = (req, res, next) => {
    const { title, clientName, budget, status } = req.body;

    if (Object.keys(req.body || {}).length === 0) return res.status(400).json({ success: false, message: "At least one field is required" });
    if (title !== undefined && !isValidText(title)) return res.status(400).json({ success: false, message: "Gig title cannot be empty" });
    if (clientName !== undefined && !isValidText(clientName)) return res.status(400).json({ success: false, message: "Client name cannot be empty" });
    if (budget !== undefined && !isValidBudget(budget)) return res.status(400).json({ success: false, message: "Budget must be greater than 0" });
    if (status !== undefined && !VALID_STATUSES.includes(status)) return res.status(400).json({ success: false, message: "Status must be Pending, In Progress, or Completed" });

    const unknownFields = Object.keys(req.body).filter((key) => !["title", "clientName", "budget", "status"].includes(key));
    if (unknownFields.length) return res.status(400).json({ success: false, message: `Unsupported field: ${unknownFields[0]}` });

    next();
};
