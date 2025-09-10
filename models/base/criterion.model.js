// models/base/criterion.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 
Task.getCriterionBy = function getCriterionBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_school = ""
        if(data.school_table_uuid){
            str_school =  `AND tb1.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
        }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_criterion AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
                `+str_school+`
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



Task.getCriterionById = function getCriterionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_criterion AS tb WHERE criterion_table_uuid = 
        ${connection.escape(data.criterion_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertCriterion = function insertCriterion(data, connection) {
    return new Promise((resolve, reject) => {
        const criterion_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_criterion 
        (criterion_table_uuid, criterion_name, school_table_uuid, criterion_grade, criterion_result, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(criterion_table_uuid)},
            ${connection.escape(data.criterion_name)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.criterion_grade)},
            ${connection.escape(data.criterion_result)},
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

Task.updateCriterionById = function updateCriterionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_criterion SET 
        criterion_name = ${connection.escape(data.criterion_name)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        criterion_grade = ${connection.escape(data.criterion_grade)}, 
        criterion_result = ${connection.escape(data.criterion_result)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE criterion_table_uuid = ${connection.escape(data.criterion_table_uuid)}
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


Task.deleteCriterionById = function deleteCriterionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_criterion WHERE criterion_table_uuid = ${connection.escape(data.criterion_table_uuid)}`;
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

