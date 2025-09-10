// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getEstimateBy = function getEstimateBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_estimate AS tb1 
        where 1 ${mTools.getCondition(school_table_uuid)}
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

Task.getEstimateById = function getEstimateById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_estimate AS tb WHERE estimate_uuid = 
        ${connection.escape(data.estimate_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertEstimate = function insertEstimate(data, connection) {
    return new Promise((resolve, reject) => {
        const estimate_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_estimate 
        (estimate_uuid, credit_count, credit_count_other, estimate_analysis , estimate_desirable , estimate_learn , 
            graduation_date ,congratulation_date,remark ,result ,student_table_uuid,is_active,create_date,create_by) 
        VALUES (
            ${connection.escape(estimate_uuid)},
            ${connection.escape(data.credit_count)}, 
            ${connection.escape(data.credit_count_other)}, 
            ${connection.escape(data.estimate_analysis)},
            ${connection.escape(data.estimate_desirable)},
            ${connection.escape(data.estimate_learn)},
            ${connection.escape(data.graduation_date)},
            ${connection.escape(data.congratulation_date)},
            ${connection.escape(data.remark)},
            ${connection.escape(data.result)},
            ${connection.escape(data.student_table_uuid)},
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

Task.updateEstimateById = function updateEstimateById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_estimate SET 
        credit_count = ${connection.escape(data.credit_count)}, 
        credit_count_other = ${connection.escape(data.credit_count_other)}, 
        estimate_analysis = ${connection.escape(data.estimate_analysis)}, 
        estimate_desirable = ${connection.escape(data.estimate_desirable)}, 
        estimate_learn = ${connection.escape(data.estimate_learn)}, 
        graduation_date = ${connection.escape(data.graduation_date)}, 
        congratulation_date = ${connection.escape(data.congratulation_date)}, 
        remark = ${connection.escape(data.remark)}, 
        result = ${connection.escape(data.result)}, 
        student_table_uuid = ${connection.escape(data.student_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE estimate_uuid = ${connection.escape(data.estimate_uuid)}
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


Task.deleteEstimateById = function deleteEstimateById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_estimate WHERE estimate_uuid = ${connection.escape(data.estimate_uuid)}`;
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

