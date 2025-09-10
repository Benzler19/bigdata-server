// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getSubjectStructureBy = function getSubjectStructureBy(data, connection) {
    return new Promise((resolve, reject) => {
        let str_classroom_table_uuid = ""
        let str_subject_table_uuid = ""
        let str_academic_year_term = ""
        let str_academic_year_name = ""
        if (data.classroom_table_uuid) {
            str_classroom_table_uuid = `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
        }
        if (data.subject_table_uuid) {
            str_subject_table_uuid = `AND tb1.subject_table_uuid = ${connection.escape(data.subject_table_uuid)}`
        }
        if (data.academic_year_term) {
            str_academic_year_term = `AND tb1.academic_year_term = ${connection.escape(data.academic_year_term)}`
        }
        if (data.academic_year_name) {
            str_academic_year_name = `AND tb1.academic_year_name = ${connection.escape(data.academic_year_name)}`
        }
        let sql = `
        SELECT 
        * 
        FROM ${db["base"]}.tb_subject_structure AS tb1
        where 1 
        ` + str_classroom_table_uuid + `
        ` + str_subject_table_uuid + `
        ` + str_academic_year_term + `
        ` + str_academic_year_name + `
        
        ;`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getSubjectStructureById = function getSubjectStructureById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_subject_structure AS tb1 WHERE subject_structure_table_uuid = 
        ${connection.escape(data.subject_structure_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSubjectStructure = function insertSubjectStructure(data, connection) {
    return new Promise((resolve, reject) => {
        const subject_structure_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_subject_structure 
        (
            subject_structure_table_uuid,
            subject_structure_data,
            subject_table_uuid,
            classroom_table_uuid,
            academic_year_name,
            academic_year_term,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(subject_structure_table_uuid)},
            ${connection.escape(data.subject_structure_data)}, 
            ${connection.escape(data.subject_table_uuid)}, 
            ${connection.escape(data.classroom_table_uuid)},
            ${connection.escape(data.academic_year_name)}, 
            ${connection.escape(data.academic_year_term)}, 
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

Task.updateSubjectStructureById = function updateSubjectStructureById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_subject_structure SET 
        subject_structure_data = ${connection.escape(data.subject_structure_data)}, 
        subject_table_uuid = ${connection.escape(data.subject_table_uuid)}, 
        classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}, 
        academic_year_name = ${connection.escape(data.academic_year_name)}, 
        academic_year_term = ${connection.escape(data.academic_year_term)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE subject_structure_table_uuid = ${connection.escape(data.subject_structure_table_uuid)}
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


Task.deleteSubjectStructureById = function deleteSubjectStructureById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_subject_structure WHERE subject_structure_table_uuid = ${connection.escape(data.subject_structure_table_uuid)}`;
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

