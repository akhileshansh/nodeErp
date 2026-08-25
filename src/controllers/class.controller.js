const classService = require("../services/class.service");


exports.getAll = async (req, res, next) => {

    try {

        const result = await classService.getAll({
            page: req.query.page,
            limit: req.query.limit,
            search: req.query.search
        });

        res.status(200).json({
            success: true,
            message: "Classes fetched successfully",
            data: result.rows,
            pagination: result.pagination
        });

    } catch (error) {

        next(error);
    }
};


exports.getById = async (req, res, next) => {

    try {

        const data =
            await classService.getById(req.params.id);

        if (!data) {

            return res.status(404).json({
                success: false,
                message: "Class not found"
            });
        }

        res.status(200).json({
            success: true,
            data
        });

    } catch (error) {

        next(error);
    }
};


exports.create = async (req, res, next) => {

    try {

        const data =
            await classService.create(req.body);

        res.status(201).json({
            success: true,
            message: "Class created successfully",
            data
        });

    } catch (error) {

        next(error);
    }
};


exports.update = async (req, res, next) => {

    try {

        const data =
            await classService.update(
                req.params.id,
                req.body
            );

        if (!data) {

            return res.status(404).json({
                success: false,
                message: "Class not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Class updated successfully",
            data
        });

    } catch (error) {

        next(error);
    }
};


exports.delete = async (req, res, next) => {

    try {

        const deleted =
            await classService.delete(req.params.id);

        if (!deleted) {

            return res.status(404).json({
                success: false,
                message: "Class not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Class deleted successfully"
        });

    } catch (error) {

        next(error);
    }
};