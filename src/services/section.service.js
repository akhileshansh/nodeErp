const { Section, Class } = require("../models");
const { Op } = require("sequelize");


exports.getAll = async ({
    page = 1,
    limit = 20,
    search = "",
    class_id
}) => {

    page = Number(page);
    limit = Number(limit);

    const offset = (page - 1) * limit;

    const where = {
        is_active: true
    };

    if (search) {

        where.name = {
            [Op.like]: `%${search}%`
        };
    }

    if (class_id) {
        where.class_id = Number(class_id);
    }

    const { count, rows } =
        await Section.findAndCountAll({

            where,

            include: [
                {
                    model: Class,
                    as: "class",
                    attributes: [
                        "id",
                        "name",
                        "numeric_name"
                    ]
                }
            ],

            order: [
                ["class_id", "ASC"],
                ["name", "ASC"]
            ],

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


exports.getById = async (id) => {

    return await Section.findOne({

        where: {
            id,
            is_active: true
        },

        include: [
            {
                model: Class,
                as: "class",
                attributes: [
                    "id",
                    "name",
                    "numeric_name"
                ]
            }
        ]
    });
};


exports.create = async (data) => {

    const classData =
        await Class.findOne({
            where: {
                id: data.class_id,
                is_active: true
            }
        });

    if (!classData) {

        const error = new Error(
            "Class not found"
        );

        error.statusCode = 404;

        throw error;
    }

    return await Section.create({
        class_id: data.class_id,
        name: data.name
    });
};


exports.update = async (id, data) => {

    const section =
        await Section.findByPk(id);

    if (!section) {
        return null;
    }

    if (data.class_id) {

        const classData =
            await Class.findOne({
                where: {
                    id: data.class_id,
                    is_active: true
                }
            });

        if (!classData) {

            const error =
                new Error("Class not found");

            error.statusCode = 404;

            throw error;
        }
    }

    await section.update({
        class_id:
            data.class_id ?? section.class_id,

        name:
            data.name ?? section.name
    });

    return section;
};


exports.delete = async (id) => {

    const section =
        await Section.findByPk(id);

    if (!section) {
        return null;
    }

    await section.update({
        is_active: false
    });

    return true;
};