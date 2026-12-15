"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = allow;
function allow(...roles) {
    return (req, res, next) => {
        if (req.user && roles.includes(req.user.role)) {
            return next();
        }
        res.status(403).json({ message: "Forbidden" });
    };
}
