export const logger = (req, res, next) => {
    console.log(`${req.method} ${req.url}`);
    next();
};

export const notFound = (req, res) => res.status(404).json({ message: "Not found" });

export const handleError = (error, req, res, next) => {
    const badInput = ["ValidationError", "CastError", "StrictModeError"].includes(error.name);
    const status = badInput ? 400 : error.status || 500;
    if (status === 500) console.error(error);
    res.status(status).json({ message: status === 500 ? "Server error" : error.message });
};
