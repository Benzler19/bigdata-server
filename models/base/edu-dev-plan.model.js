// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getEduDevPlanBy = function getEduDevPlanBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.edu_dev_plan_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
        SELECT * FROM ${db["base"]}.tb_edu_dev_plan AS tb1 
        WHERE 1   `+ str_uuids + `
        ORDER BY tb1.edu_dev_plan_year DESC , tb1.create_date DESC`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getEduDevPlanById = function getEduDevPlanById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT * FROM ${db["base"]}.tb_edu_dev_plan AS tb1 
        WHERE tb1.edu_dev_plan_table_uuid = ${connection.escape(data.edu_dev_plan_table_uuid)}
        ORDER BY tb1.edu_dev_plan_year DESC , tb1.create_date DESC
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

Task.insertEduDevPlan = function insertEduDevPlan(data, connection) {
    return new Promise((resolve, reject) => {
        const edu_dev_plan_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_edu_dev_plan 
        (
            edu_dev_plan_table_uuid, edu_dev_plan_name, edu_dev_plan_year, plan_type, description,
            is_active, create_date, create_by
            ) 
        VALUES (
            ${connection.escape(edu_dev_plan_table_uuid)},
            ${connection.escape(data.edu_dev_plan_name)}, 
            ${connection.escape(data.edu_dev_plan_year)}, 
            ${connection.escape(data.plan_type)},
            ${connection.escape(data.description)},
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

Task.updateEduDevPlanById = function updateEduDevPlanById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_edu_dev_plan SET 
        edu_dev_plan_name = ${connection.escape(data.edu_dev_plan_name)}, 
        edu_dev_plan_year = ${connection.escape(data.edu_dev_plan_year)}, 
        plan_type = ${connection.escape(data.plan_type)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE edu_dev_plan_table_uuid = ${connection.escape(data.edu_dev_plan_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteEduDevPlanById = function deleteEduDevPlanById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_edu_dev_plan WHERE edu_dev_plan_table_uuid = ${connection.escape(data.edu_dev_plan_table_uuid)}`;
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

