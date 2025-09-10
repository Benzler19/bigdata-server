// models/base/sub_criterion.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 
Task.getSubCriterionBy = function getSubCriterionBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_school = ""
        if (data.school_table_uuid) {
            str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
          }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name
                FROM ${db["base"]}.tb_sub_criterion AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
                WHERE 1
                `+str_school+`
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



Task.getSubCriterionById = function getSubCriterionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_sub_criterion AS tb WHERE sub_criterion_table_uuid = 
        ${connection.escape(data.sub_criterion_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSubCriterion = function insertSubCriterion(data, connection) {
    return new Promise((resolve, reject) => {
        const sub_criterion_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_sub_criterion 
        (sub_criterion_table_uuid, sub_criterion_name, school_table_uuid, sub_criterion_grade, sub_criterion_result, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(sub_criterion_table_uuid)},
            ${connection.escape(data.sub_criterion_name)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.sub_criterion_grade)},
            ${connection.escape(data.sub_criterion_result)},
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

Task.updateSubCriterionById = function updateSubCriterionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_sub_criterion SET 
        criterion_table_uuid = ${connection.escape(data.criterion_table_uuid)},
        sub_criterion_name = ${connection.escape(data.sub_criterion_name)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        sub_criterion_grade = ${connection.escape(data.sub_criterion_grade)}, 
        sub_criterion_result = ${connection.escape(data.sub_criterion_result)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE sub_criterion_table_uuid = ${connection.escape(data.sub_criterion_table_uuid)}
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


Task.deleteSubCriterionById = function deleteSubCriterionById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_sub_criterion WHERE sub_criterion_table_uuid = ${connection.escape(data.sub_criterion_table_uuid)}`;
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

