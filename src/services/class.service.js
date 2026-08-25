const { Class, Section } = require("../models");

exports.getAll = async ({ page = 1, limit = 20, search = "" }) => {
    page = Number(page);
    limit = Number(limit);

    const offset = (page - 1) * limit;

    const where = {
        is_active: true
    };

    if (search) {
        const { Op } = require("sequelize");

        where.name = {
            [Op.like]: `%${search}%`
        };
    }

    const { count, rows } = await Class.findAndCountAll({
        where,

        include: [
            {
                model: Section,
                as: "sections",
                where: {
                    is_active: true
                },
                required: false,
                attributes: [
                    "id",
                    "name",
                    "is_active"
                ]
            }
        ],

        order: [
            ["numeric_name", "ASC"],
            ["id", "ASC"]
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
            totalPages: Math.ceil(count / limit)
        }
    };
};


exports.getById = async (id) => {

    return await Class.findOne({
        where: {
            id,
            is_active: true
        },

        include: [
            {
                model: Section,
                as: "sections",
                where: {
                    is_active: true
                },
                required: false
            }
        ]
    });
};


exports.create = async (data) => {

    return await Class.create({
        name: data.name,
        numeric_name: data.numeric_name || null,
        description: data.description || null
    });
};


exports.update = async (id, data) => {

    const classData = await Class.findByPk(id);

    if (!classData) {
        return null;
    }

    await classData.update({
        name: data.name,
        numeric_name:
            data.numeric_name ?? classData.numeric_name,
        description:
            data.description ?? classData.description
    });

    return classData;
};


exports.delete = async (id) => {

    const classData = await Class.findByPk(id);

    if (!classData) {
        return null;
    }

    await classData.update({
        is_active: false
    });

    return true;
};