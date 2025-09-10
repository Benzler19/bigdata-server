// Models/base/assessment.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getAssessmentBy = function getAssessmentBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_assessment AS tb1 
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

Task.getAssessmentById = function getAssessmentById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_assessment AS tb WHERE assessment_table_uuid = ${connection.escape(data.assessment_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAssessment = function insertAssessment(data, connection) {
    return new Promise((resolve, reject) => {
        const assessment_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_assessment 
        (assessment_table_uuid, assessment_name, assessment_type, classroom_table_uuid, school_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(assessment_table_uuid)},
            ${connection.escape(data.assessment_name)}, 
            ${connection.escape(data.assessment_type)},
            ${connection.escape(data.classroom_table_uuid)},
            ${connection.escape(data.school_table_uuid)},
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

Task.updateAssessmentById = function updateAssessmentById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_assessment SET 
        assessment_name = ${connection.escape(data.assessment_name)}, 
        assessment_type = ${connection.escape(data.assessment_type)},
        classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE assessment_table_uuid = ${connection.escape(data.assessment_table_uuid)}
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

Task.deleteAssessmentById = function deleteAssessmentById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_assessment WHERE assessment_table_uuid = ${connection.escape(data.assessment_table_uuid)}`;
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
