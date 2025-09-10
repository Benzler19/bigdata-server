// models/base/sub_analysis.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 
Task.getSubAnalysisBy = function getSubAnalysisBy(data, connection) {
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
                FROM ${db["base"]}.tb_sub_analysis AS tb1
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



Task.getSubAnalysisById = function getSubAnalysisById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_sub_analysis AS tb WHERE sub_analysis_table_uuid = 
        ${connection.escape(data.sub_analysis_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertSubAnalysis = function insertSubAnalysis(data, connection) {
    return new Promise((resolve, reject) => {
        const sub_analysis_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_sub_analysis 
        (sub_analysis_table_uuid, sub_analysis_name, school_table_uuid, sub_analysis_weight, sub_analysis_score, sub_analysis_sum, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(sub_analysis_table_uuid)},
            ${connection.escape(data.sub_analysis_name)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.sub_analysis_weight)},
            ${connection.escape(data.sub_analysis_score)},
            ${connection.escape(data.sub_analysis_sum)},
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

Task.updateSubAnalysisById = function updateSubAnalysisById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_sub_analysis SET 
        sub_analysis_name = ${connection.escape(data.sub_analysis_name)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        sub_analysis_weight = ${connection.escape(data.sub_analysis_weight)}, 
        sub_analysis_score = ${connection.escape(data.sub_analysis_score)}, 
        sub_analysis_sum = ${connection.escape(data.sub_analysis_sum)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE sub_analysis_table_uuid = ${connection.escape(data.sub_analysis_table_uuid)}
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


Task.deleteSubAnalysisById = function deleteSubAnalysisById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_sub_analysis WHERE sub_analysis_table_uuid = ${connection.escape(data.sub_analysis_table_uuid)}`;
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

