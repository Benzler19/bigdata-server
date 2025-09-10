// models/base/cumulative.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');
Task.getCumulativeBy = function getCumulativeBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        if (data.school_table_uuid) {
            str_school = `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        let sql = `
        SELECT 
        tb1.*,
        tb2.school_name
        FROM ${db["base"]}.tb_cumulative AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
        WHERE 1
                `+ str_school + `
                ${mTools.getCondition(school_table_uuid)}
                ${mTools.getCheckCondition(check_school_table_uuid)}
                `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};



Task.getCumulativeById = function getCumulativeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_cumulative AS tb WHERE cumulative_table_uuid = 
        ${connection.escape(data.cumulative_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertCumulative = function insertCumulative(data, connection) {
    return new Promise((resolve, reject) => {
        const cumulative_table_uuid = uuidv4()

        let sql = `INSERT INTO ${db["base"]}.tb_cumulative 
        (cumulative_table_uuid, student_table_uuid,school_table_uuid,classroom_table_uuid, hobby, responsibility_first, responsibility_second, height, weight, disease, family_improve_first, family_improve_second,
        learning, person_good, spcoety_good, desired_career, beacause,environment ,world_about, world_school,world_me,world_here,me_about ,problum,is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(cumulative_table_uuid)},
            ${connection.escape(data.student_table_uuid)}, 
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.classroom_table_uuid)}, 
            ${connection.escape(data.hobby)},
            ${connection.escape(data.responsibility_first)},
            ${connection.escape(data.responsibility_second)},
            ${connection.escape(data.height)},
            ${connection.escape(data.weight)},
            ${connection.escape(data.disease)},
            ${connection.escape(data.family_improve_first)},
            ${connection.escape(data.family_improve_second)},
            ${connection.escape(data.learning)},
            ${connection.escape(data.person_good)},
            ${connection.escape(data.spcoety_good)},
            ${connection.escape(data.desired_career)},
            ${connection.escape(data.beacause)},
            ${connection.escape(data.environment)},
            ${connection.escape(data.world_about)},
            ${connection.escape(data.world_school)},
            ${connection.escape(data.world_me)},
            ${connection.escape(data.world_here)},
            ${connection.escape(data.me_about)},
            ${connection.escape(data.problum)},
            true,
            now(),
            ${connection.escape(data.create_by)}
            )`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateCumulativeById = function updateCumulativeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_cumulative SET 
        hobby = ${connection.escape(data.hobby)}, 
        student_table_uuid = ${connection.escape(data.student_table_uuid)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}, 
        responsibility_first = ${connection.escape(data.responsibility_first)}, 
        responsibility_second = ${connection.escape(data.responsibility_second)}, 
        height = ${connection.escape(data.height)}, 
        weight = ${connection.escape(data.weight)}, 
        disease = ${connection.escape(data.disease)}, 
        family_improve_first = ${connection.escape(data.family_improve_first)}, 
        family_improve_second = ${connection.escape(data.family_improve_second)}, 
        learning = ${connection.escape(data.learning)}, 
        person_good = ${connection.escape(data.person_good)}, 
        spcoety_good = ${connection.escape(data.spcoety_good)}, 
        desired_career = ${connection.escape(data.desired_career)}, 
        beacause = ${connection.escape(data.beacause)}, 
        environment = ${connection.escape(data.environment)}, 
        world_about = ${connection.escape(data.world_about)}, 
        world_school = ${connection.escape(data.world_school)}, 
        world_me = ${connection.escape(data.world_me)}, 
        world_here = ${connection.escape(data.world_here)}, 
        me_about = ${connection.escape(data.me_about)}, 
        problum = ${connection.escape(data.problum)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE cumulative_table_uuid = ${connection.escape(data.cumulative_table_uuid)}
        `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};


Task.deleteCumulativeById = function deleteCumulativeById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_cumulative WHERE cumulative_table_uuid = ${connection.escape(data.cumulative_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

module.exports = Task;

