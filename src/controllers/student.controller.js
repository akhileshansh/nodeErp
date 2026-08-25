const studentService =
    require("../services/student.service");


// ========================================
// GET ALL
// ========================================

exports.getAll = async (req, res, next) => {

    try {

        const result =
            await studentService.getAll({

                page: req.query.page,

                limit: req.query.limit,

                search: req.query.search,

                class_id:
                    req.query.class_id,

                section_id:
                    req.query.section_id,

                session_id:
                    req.query.session_id,

                status:
                    req.query.status
            });


        res.status(200).json({

            success: true,

            message:
                "Students fetched successfully",

            data:
                result.rows,

            pagination:
                result.pagination
        });

    } catch (error) {

        next(error);
    }
};


// ========================================
// GET BY ID
// ========================================

exports.getById = async (req, res, next) => {

    try {

        const student =
            await studentService.getById(
                req.params.id
            );

        if (!student) {

            return res.status(404).json({

                success: false,

                message:
                    "Student not found"
            });
        }


        res.status(200).json({

            success: true,

            data: student
        });

    } catch (error) {

        next(error);
    }
};


// ========================================
// ADMISSION
// ========================================

exports.createAdmission =
    async (req, res, next) => {

        try {

            const student =
                await studentService.createAdmission(
                    req.body
                );


            res.status(201).json({

                success: true,

                message:
                    "Student admission created successfully",

                data: student
            });

        } catch (error) {

            next(error);
        }
    };


// ========================================
// UPDATE
// ========================================

exports.update = async (req, res, next) => {

    try {

        const student =
            await studentService.update(
                req.params.id,
                req.body
            );

        if (!student) {

            return res.status(404).json({

                success: false,

                message:
                    "Student not found"
            });
        }


        res.status(200).json({

            success: true,

            message:
                "Student updated successfully",

            data: student
        });

    } catch (error) {

        next(error);
    }
};


// ========================================
// DELETE
// ========================================

exports.delete = async (req, res, next) => {

    try {

        const result =
            await studentService.delete(
                req.params.id
            );

        if (!result) {

            return res.status(404).json({

                success: false,

                message:
                    "Student not found"
            });
        }


        res.status(200).json({

            success: true,

            message:
                "Student deleted successfully"
        });

    } catch (error) {

        next(error);
    }
};