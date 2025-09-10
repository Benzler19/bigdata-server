// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getWithdrawBudgetBy = function getWithdrawBudgetBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_withdraw_budget AS tb`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getWithdrawBudgetById = function getWithdrawBudgetById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_withdraw_budget AS tb WHERE withdraw_budget_table_uuid = 
        ${connection.escape(data.withdraw_budget_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertWithdrawBudget = function insertWithdrawBudget(data, connection) {
    return new Promise((resolve, reject) => {
        const withdraw_budget_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_withdraw_budget 
        (
            withdraw_budget_table_uuid,
            withdraw_budget_education,
            withdraw_budget_name,
            withdraw_budget_type,
            withdraw_budget_expenses,
            withdraw_budget_project,
            withdraw_budget_access,
            withdraw_budget_before,
            withdraw_budget_count,
            withdraw_budget_sum,
            description,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(withdraw_budget_table_uuid)},
            ${connection.escape(data.withdraw_budget_education)}, 
            ${connection.escape(data.withdraw_budget_name)}, 
            ${connection.escape(data.withdraw_budget_type)},
            ${connection.escape(data.withdraw_budget_expenses)}, 
            ${connection.escape(data.withdraw_budget_project)}, 
            ${connection.escape(data.withdraw_budget_access)},
            ${connection.escape(data.withdraw_budget_before)}, 
            ${connection.escape(data.withdraw_budget_count)}, 
            ${connection.escape(data.withdraw_budget_sum)},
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

Task.updateWithdrawBudgetById = function updateWithdrawBudgetById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_withdraw_budget SET 
        withdraw_budget_education = ${connection.escape(data.withdraw_budget_education)}, 
        withdraw_budget_name = ${connection.escape(data.withdraw_budget_name)}, 
        withdraw_budget_type = ${connection.escape(data.withdraw_budget_type)}, 
        withdraw_budget_expenses = ${connection.escape(data.withdraw_budget_expenses)}, 
        withdraw_budget_project = ${connection.escape(data.withdraw_budget_project)},
        withdraw_budget_access = ${connection.escape(data.withdraw_budget_access)}, 
        withdraw_budget_before = ${connection.escape(data.withdraw_budget_before)}, 
        withdraw_budget_count = ${connection.escape(data.withdraw_budget_count)},
        withdraw_budget_sum = ${connection.escape(data.withdraw_budget_sum)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE withdraw_budget_table_uuid = ${connection.escape(data.withdraw_budget_table_uuid)}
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


Task.deleteWithdrawBudgetById = function deleteWithdrawBudgetById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_withdraw_budget WHERE withdraw_budget_table_uuid = ${connection.escape(data.withdraw_budget_table_uuid)}`;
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

