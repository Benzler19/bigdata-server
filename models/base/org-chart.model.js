// Models/base/org_chart.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getOrgChartBy = function getOrgChartBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_org_chart AS tb1 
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

Task.getOrgChartById = function getOrgChartById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT oc.org_chart_table_uuid,
        oc.school_table_uuid,
        am.attachment_table_uuid,
         am.file_name,
         am.base64,
         oc.is_active
       FROM ${db["base"]}.tb_org_chart as oc
       INNER JOIN ${db["base"]}.tb_attachment as am 
       ON am.ref_id = oc.org_chart_table_uuid
       WHERE oc.is_active = true AND school_table_uuid = ${connection.escape(data.school_table_uuid)}
       LIMIT 1`
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertOrgChart = function insertOrgChart(data, connection) {
    return new Promise((resolve, reject) => {
        const org_chart_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_org_chart 
        (org_chart_table_uuid, school_table_uuid, create_date, create_by)  
        VALUES (
            ${connection.escape(org_chart_table_uuid)},
            ${connection.escape(data.school_table_uuid)},
            now(), 
            ${connection.escape(data.create_by)}
            )`;

        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: org_chart_table_uuid}, require: true });
            }
        });
    });
};

Task.updateOrgChartById = function updateOrgChartById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_org_chart SET 
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)}, 
        org_pos_table_uuid = ${connection.escape(data.org_pos_table_uuid)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE org_chart_table_uuid = ${connection.escape(data.org_chart_table_uuid)}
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

Task.deleteOrgChartById = function deleteOrgChartById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_org_chart WHERE school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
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
