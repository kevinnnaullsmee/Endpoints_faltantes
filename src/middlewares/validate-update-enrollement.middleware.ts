import { NextFunction, Request, Response } from "express";

export function validateUpdateEnrollement(
    req: Request,
    res: Response,
    next: NextFunction
) {
    const { studentId, courseId } = req.body;

    if (!studentId && !courseId) {
        return res.status(400).json({
            message: "Debes enviar al menos un campo para actualizar",
        });
    }

    next();
}
