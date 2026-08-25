const sectionService =
    require("../services/section.service");


exports.getAll = async (req, res, next) => {

    try {

        const result =
            await sectionService.getAll({
                page: req.query.page,
                limit: req.query.limit,
                search: req.query.search,
                class_id: req.query.class_id
            });

        res.json({
            success: true,
            message: "Sections fetched successfully",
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
            await sectionService.getById(
                req.params.id
            );

        if (!data) {

            return res.status(404).json({
                success: false,
                message: "Section not found"
            });
        }

        res.json({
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
            await sectionService.create(
                req.body
            );

        res.status(201).json({
            success: true,
            message: "Section created successfully",
            data
        });

    } catch (error) {

        next(error);
    }
};


exports.update = async (req, res, next) => {

    try {

        const data =
            await sectionService.update(
                req.params.id,
                req.body
            );

        if (!data) {

            return res.status(404).json({
                success: false,
                message: "Section not found"
            });
        }

        res.json({
            success: true,
            message: "Section updated successfully",
            data
        });

    } catch (error) {

        next(error);
    }
};


exports.delete = async (req, res, next) => {

    try {

        const deleted =
            await sectionService.delete(
                req.params.id
            );

        if (!deleted) {

            return res.status(404).json({
                success: false,
                message: "Section not found"
            });
        }

        res.json({
            success: true,
            message: "Section deleted successfully"
        });

    } catch (error) {

        next(error);
    }
};