// models/base/position.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');

const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getPublicUtilitiesBy = function getPublicUtilitiesBy(data, connection) {
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.public_utilities_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join("' ")})`
          }
        let sql = `
            SELECT
            tb1.*,
            tb2.school_name
            FROM ${db["base"]}.tb_public_utilities AS tb1
            LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
            WHERE 1 `+ str_uuids + `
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

Task.getPublicUtilitiesById = function getPublicUtilitiesById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
            SELECT
            tb1.*,
            tb2.school_name
            FROM ${db["base"]}.tb_public_utilities AS tb1
            LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
            WHERE public_utilities_table_uuid = ${connection.escape(data.public_utilities_table_uuid)}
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

Task.insertPublicUtilities = function insertPublicUtilities(data, connection) {
    return new Promise((resolve, reject) => {
        const public_utilities_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_public_utilities 
        (
            public_utilities_table_uuid, school_table_uuid, fiscal_year, public_util_type, total_cost, 
            description, budget_jan, budget_feb, budget_mar, budget_apr, 
            budget_may, budget_jun, budget_jul, budget_aug, budget_sep,
            budget_oct, budget_nov, budget_dec, is_active, create_by,
            create_date
            ) 
        VALUES (
            ${connection.escape(public_utilities_table_uuid)},
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.fiscal_year)}, 
            ${connection.escape(data.public_util_type)}, 
            ${connection.escape(data.total_cost)}, 
            ${connection.escape(data.description)}, 
            ${connection.escape(data.budget_jan)}, 
            ${connection.escape(data.budget_feb)},
            ${connection.escape(data.budget_mar)}, 
            ${connection.escape(data.budget_apr)}, 
            ${connection.escape(data.budget_may)}, 
            ${connection.escape(data.budget_jun)}, 
            ${connection.escape(data.budget_jul)}, 
            ${connection.escape(data.budget_aug)}, 
            ${connection.escape(data.budget_sep)}, 
            ${connection.escape(data.budget_oct)}, 
            ${connection.escape(data.budget_nov)}, 
            ${connection.escape(data.budget_dec)}, 
            true,
            ${connection.escape(data.create_by)}, 
            now()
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

Task.updatePublicUtilitiesById = function updatePublicUtilitiesById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_public_utilities SET 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        fiscal_year = ${connection.escape(data.fiscal_year)}, 
        public_util_type = ${connection.escape(data.public_util_type)}, 
        total_cost = ${connection.escape(data.total_cost)}, 
        description = ${connection.escape(data.description)}, 
        budget_jan = ${connection.escape(data.budget_jan)}, 
        budget_feb = ${connection.escape(data.budget_feb)},
        budget_mar = ${connection.escape(data.budget_mar)}, 
        budget_apr = ${connection.escape(data.budget_apr)}, 
        budget_may = ${connection.escape(data.budget_may)}, 
        budget_jun = ${connection.escape(data.budget_jun)}, 
        budget_jul = ${connection.escape(data.budget_jul)}, 
        budget_aug = ${connection.escape(data.budget_aug)}, 
        budget_sep = ${connection.escape(data.budget_sep)}, 
        budget_oct = ${connection.escape(data.budget_oct)}, 
        budget_nov = ${connection.escape(data.budget_nov)}, 
        budget_dec = ${connection.escape(data.budget_dec)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE public_utilities_table_uuid = ${connection.escape(data.public_utilities_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deletePublicUtilitiesById = function deletePublicUtilitiesById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_public_utilities WHERE public_utilities_table_uuid = ${connection.escape(data.public_utilities_table_uuid)}`;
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
