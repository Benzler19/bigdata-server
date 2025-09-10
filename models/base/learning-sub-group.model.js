// Models/base/learningSubGroup.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getLearningSubGroupBy = function getLearningSubGroupBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * 
        ,IFNULL((SELECT school_name FROM ${db['base']}.tb_school  as tb2 WHERE tb2.school_table_uuid = tb1.school_table_uuid),NULL) as school_name
        FROM ${db["base"]}.tb_learning_sub_group AS tb1 
        where 1 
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

Task.getLearningSubGroupById = function getLearningSubGroupById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_learning_sub_group AS tb WHERE learning_sub_group_table_uuid = ${connection.escape(data.learning_sub_group_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertLearningSubGroup = function insertLearningSubGroup(data, connection) {
    return new Promise((resolve, reject) => {
        const learning_sub_group_table_uuid = uuidv4()
        let sql = `
        INSERT INTO ${db["base"]}.tb_learning_sub_group SET 
            learning_sub_group_table_uuid = ${connection.escape(learning_sub_group_table_uuid)},
            learning_sub_group_code = ${connection.escape(data.learning_sub_group_code)}, 
            learning_sub_group_name = ${connection.escape(data.learning_sub_group_name)},
            subject_amount = ${connection.escape(data.subject_amount)},
            teacher_amount = ${connection.escape(data.teacher_amount)},
            staff_table_uuid = ${connection.escape(data.staff_table_uuid)},
            status = ${connection.escape(data.status)},
            student_table_uuid = ${connection.escape(data.student_table_uuid)},
            is_active = true,
            create_date = now(),
            create_by = ${connection.escape(data.create_by)},
            school_table_uuid = ${connection.escape(data.school_table_uuid)};
        `;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateLearningSubGroupById = function updateLearningSubGroupById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_learning_sub_group SET 
        learning_sub_group_code = ${connection.escape(data.learning_sub_group_code)}, 
        learning_sub_group_name = ${connection.escape(data.learning_sub_group_name)},
        subject_amount = ${connection.escape(data.subject_amount)},
        teacher_amount = ${connection.escape(data.teacher_amount)},
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)},
        status = ${connection.escape(data.status)},
        student_table_uuid = ${connection.escape(data.student_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE learning_sub_group_table_uuid = ${connection.escape(data.learning_sub_group_table_uuid)}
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

Task.deleteLearningSubGroupById = function deleteLearningSubGroupById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_learning_sub_group WHERE learning_sub_group_table_uuid = ${connection.escape(data.learning_sub_group_table_uuid)}`;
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
