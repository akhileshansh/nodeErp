const {
    Student,
    StudentSession,
    Guardian,
    StudentGuardian,
    AcademicSession,
    Class,
    Section
} = require("../models");

const { Op } = require("sequelize");
const sequelize = require("../config/db");


// ========================================
// GET ALL STUDENTS
// ========================================

exports.getAll = async ({
    page = 1,
    limit = 20,
    search = "",
    class_id,
    section_id,
    session_id,
    status
}) => {

    page = Number(page);
    limit = Number(limit);

    const offset = (page - 1) * limit;

    const studentWhere = {};

    if (search) {

        studentWhere[Op.or] = [
            {
                first_name: {
                    [Op.like]: `%${search}%`
                }
            },
            {
                last_name: {
                    [Op.like]: `%${search}%`
                }
            },
            {
                admission_no: {
                    [Op.like]: `%${search}%`
                }
            },
            {
                mobile: {
                    [Op.like]: `%${search}%`
                }
            }
        ];
    }

    if (status) {
        studentWhere.status = status;
    }

    const sessionWhere = {};

    if (class_id) {
        sessionWhere.class_id = Number(class_id);
    }

    if (section_id) {
        sessionWhere.section_id = Number(section_id);
    }

    if (session_id) {
        sessionWhere.session_id = Number(session_id);
    }

    const { count, rows } =
        await Student.findAndCountAll({

            where: studentWhere,

            include: [
                {
                    model: StudentSession,
                    as: "sessions",

                    where:
                        Object.keys(sessionWhere).length
                            ? sessionWhere
                            : undefined,

                    required:
                        Object.keys(sessionWhere).length
                            ? true
                            : false,

                    include: [
                        {
                            model: AcademicSession,
                            as: "academicSession",
                            attributes: [
                                "id",
                                "name",
                                "start_date",
                                "end_date"
                            ]
                        },
                        {
                            model: Class,
                            as: "class",
                            attributes: [
                                "id",
                                "name"
                            ]
                        },
                        {
                            model: Section,
                            as: "section",
                            attributes: [
                                "id",
                                "name"
                            ]
                        }
                    ]
                }
            ],

            order: [
                ["id", "DESC"]
            ],

            distinct: true,

            limit,

            offset
        });

    return {
        rows,

        pagination: {
            total: count,
            page,
            limit,
            totalPages: Math.ceil(
                count / limit
            )
        }
    };
};


// ========================================
// GET STUDENT BY ID
// ========================================

exports.getById = async (id) => {

    return await Student.findOne({

        where: {
            id
        },

        include: [
            {
                model: StudentSession,
                as: "sessions",

                include: [
                    {
                        model: AcademicSession,
                        as: "academicSession"
                    },
                    {
                        model: Class,
                        as: "class"
                    },
                    {
                        model: Section,
                        as: "section"
                    }
                ]
            },
            {
                model: Guardian,
                as: "guardians",

                through: {
                    attributes: [
                        "is_primary"
                    ]
                }
            }
        ]
    });
};


// ========================================
// CREATE STUDENT ADMISSION
// ========================================

exports.createAdmission = async (data) => {

    const transaction =
        await sequelize.transaction();

    try {

        // --------------------------------
        // 1. Validate Academic Session
        // --------------------------------

        const academicSession =
            await AcademicSession.findOne({
                where: {
                    id: data.session_id,
                    is_active: true
                },
                transaction
            });

        if (!academicSession) {

            const error =
                new Error(
                    "Academic session not found"
                );

            error.statusCode = 404;

            throw error;
        }


        // --------------------------------
        // 2. Validate Class
        // --------------------------------

        const classData =
            await Class.findOne({
                where: {
                    id: data.class_id,
                    is_active: true
                },
                transaction
            });

        if (!classData) {

            const error =
                new Error(
                    "Class not found"
                );

            error.statusCode = 404;

            throw error;
        }


        // --------------------------------
        // 3. Validate Section
        // --------------------------------

        const section =
            await Section.findOne({
                where: {
                    id: data.section_id,
                    class_id: data.class_id,
                    is_active: true
                },
                transaction
            });

        if (!section) {

            const error =
                new Error(
                    "Section does not belong to selected class"
                );

            error.statusCode = 400;

            throw error;
        }


        // --------------------------------
        // 4. Check Admission Number
        // --------------------------------

        const existingStudent =
            await Student.findOne({
                where: {
                    admission_no:
                        data.admission_no
                },
                transaction
            });

        if (existingStudent) {

            const error =
                new Error(
                    "Admission number already exists"
                );

            error.statusCode = 409;

            throw error;
        }


        // --------------------------------
        // 5. Create Student
        // --------------------------------

        const student =
            await Student.create({

                admission_no:
                    data.admission_no,

                first_name:
                    data.first_name,

                middle_name:
                    data.middle_name || null,

                last_name:
                    data.last_name || null,

                gender:
                    data.gender || null,

                date_of_birth:
                    data.date_of_birth || null,

                mobile:
                    data.mobile || null,

                email:
                    data.email || null,

                address:
                    data.address || null,

                admission_date:
                    data.admission_date || null,

                status: "active"

            }, {
                transaction
            });


        // --------------------------------
        // 6. Create Student Session
        // --------------------------------

        const studentSession =
            await StudentSession.create({

                student_id:
                    student.id,

                session_id:
                    data.session_id,

                class_id:
                    data.class_id,

                section_id:
                    data.section_id,

                roll_no:
                    data.roll_no || null,

                admission_date:
                    data.admission_date || null,

                status: "active"

            }, {
                transaction
            });


        // --------------------------------
        // 7. Create Guardian
        // --------------------------------

        let guardian = null;

        if (data.guardian) {

            guardian =
                await Guardian.create({

                    first_name:
                        data.guardian.first_name,

                    last_name:
                        data.guardian.last_name || null,

                    relation:
                        data.guardian.relation || null,

                    mobile:
                        data.guardian.mobile || null,

                    alternate_mobile:
                        data.guardian.alternate_mobile || null,

                    email:
                        data.guardian.email || null,

                    occupation:
                        data.guardian.occupation || null,

                    address:
                        data.guardian.address || null

                }, {
                    transaction
                });


            // ----------------------------
            // 8. Student Guardian Mapping
            // ----------------------------

            await StudentGuardian.create({

                student_id:
                    student.id,

                guardian_id:
                    guardian.id,

                is_primary: true

            }, {
                transaction
            });
        }


        // --------------------------------
        // 9. Commit Transaction
        // --------------------------------

        await transaction.commit();


        // --------------------------------
        // 10. Return Created Student
        // --------------------------------

        return await Student.findByPk(
            student.id,
            {
                include: [
                    {
                        model: StudentSession,
                        as: "sessions",

                        include: [
                            {
                                model: AcademicSession,
                                as: "academicSession"
                            },
                            {
                                model: Class,
                                as: "class"
                            },
                            {
                                model: Section,
                                as: "section"
                            }
                        ]
                    },
                    {
                        model: Guardian,
                        as: "guardians"
                    }
                ]
            }
        );

    } catch (error) {

        await transaction.rollback();

        throw error;
    }
};


// ========================================
// UPDATE STUDENT
// ========================================

exports.update = async (id, data) => {

    const student =
        await Student.findByPk(id);

    if (!student) {
        return null;
    }

    await student.update({

        first_name:
            data.first_name ??
            student.first_name,

        middle_name:
            data.middle_name ??
            student.middle_name,

        last_name:
            data.last_name ??
            student.last_name,

        gender:
            data.gender ??
            student.gender,

        date_of_birth:
            data.date_of_birth ??
            student.date_of_birth,

        mobile:
            data.mobile ??
            student.mobile,

        email:
            data.email ??
            student.email,

        address:
            data.address ??
            student.address,

        admission_date:
            data.admission_date ??
            student.admission_date,

        status:
            data.status ??
            student.status

    });

    return student;
};


// ========================================
// DELETE STUDENT
// ========================================

exports.delete = async (id) => {

    const student =
        await Student.findByPk(id);

    if (!student) {
        return null;
    }

    await student.update({
        status: "inactive"
    });

    return true;
};