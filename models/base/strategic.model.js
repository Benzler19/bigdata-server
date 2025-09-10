const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getStrategicBy = function getStrategicBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_edu_dev_plan = ""
        if (data.edu_dev_plan_table_uuid) {
            str_edu_dev_plan = `AND tb1.edu_dev_plan_table_uuid = (${connection.escape(
            data.edu_dev_plan_table_uuid
          )})`
        }
        let sql = `
        SELECT * FROM ${db["base"]}.tb_strategic AS tb1 
        WHERE 1
            ` + str_edu_dev_plan + `
        ORDER BY tb1.create_date DESC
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

Task.getStrategicById = function getStrategicById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT * FROM ${db["base"]}.tb_strategic AS tb1 
            WHERE tb1.strategic_table_uuid = ${connection.escape(data.strategic_table_uuid)}
            ORDER BY tb1.create_date DESC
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

Task.insertStrategic = function insertStrategic(data, connection) {
    return new Promise((resolve, reject) => {
        const strategic_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_strategic
                   (
                    strategic_table_uuid, strategic, strategic_name, amount_project, budget, 
                    edu_dev_plan_table_uuid, description, is_active, create_date, create_by
                    ) VALUES (
                              ${connection.escape(strategic_table_uuid)},
                              ${connection.escape(data.strategic)},
                              ${connection.escape(data.strategic_name)},
                              ${connection.escape(data.amount_project)},
                              ${connection.escape(data.budget)},
                              ${connection.escape(data.edu_dev_plan_table_uuid)},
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

Task.updateStrategicById = function updateStrategicById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            UPDATE ${db["base"]}.tb_strategic SET
            strategic = ${connection.escape(data.strategic)},
            strategic_name = ${connection.escape(data.strategic_name)},
            amount_project = ${connection.escape(data.amount_project)},
            budget = ${connection.escape(data.budget)},
            edu_dev_plan_table_uuid = ${connection.escape(data.edu_dev_plan_table_uuid)},
            description = ${connection.escape(data.description)},
            update_date = now(),
            update_by = ${connection.escape(data.update_by)}                                                                       
            WHERE strategic_table_uuid = ${connection.escape(data.strategic_table_uuid)}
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

Task.deleteStrategicById = function deleteStrategicById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_strategic WHERE strategic_table_uuid = ${connection.escape(data.strategic_table_uuid)}`;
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
