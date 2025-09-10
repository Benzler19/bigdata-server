// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getPurPlanBy = function getPurPlanBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.pur_plan_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name 
                FROM ${db["base"]}.tb_pur_plan AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 
                ON tb1.school_table_uuid = tb2.school_table_uuid
                where 1 
                `+ str_uuids + `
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

Task.getPurPlanById = function getPurPlanById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name 
                FROM ${db["base"]}.tb_pur_plan AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 
                ON tb1.school_table_uuid = tb2.school_table_uuid
                WHERE pur_plan_table_uuid = ${connection.escape(data.pur_plan_table_uuid)}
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

Task.insertPurPlan = function insertPurPlan(data, connection) {
    return new Promise((resolve, reject) => {
        const pur_plan_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_pur_plan 
        (
            pur_plan_table_uuid,
            project_name,
            school_table_uuid,
            fiscal_year,
            pay_group,
            pay_type,
            owner_of_money,
            department,
            recruitment_method,
            budget,
            expected_date,
            description,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(pur_plan_table_uuid)},
            ${connection.escape(data.project_name)}, 
            ${connection.escape(data.school_table_uuid)}, 
            ${connection.escape(data.fiscal_year)},
            ${connection.escape(data.pay_group)}, 
            ${connection.escape(data.pay_type)}, 
            ${connection.escape(data.owner_of_money)},
            ${connection.escape(data.department)}, 
            ${connection.escape(data.recruitment_method)}, 
            ${connection.escape(data.budget)},
            ${connection.escape(data.expected_date)},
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

Task.updatePurPlanById = function updatePurPlanById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_pur_plan SET 
        project_name = ${connection.escape(data.project_name)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        fiscal_year = ${connection.escape(data.fiscal_year)}, 
        pay_group = ${connection.escape(data.pay_group)}, 
        pay_type = ${connection.escape(data.pay_type)},
        owner_of_money = ${connection.escape(data.owner_of_money)}, 
        department = ${connection.escape(data.department)}, 
        recruitment_method = ${connection.escape(data.recruitment_method)}, 
        budget = ${connection.escape(data.budget)}, 
        expected_date = ${connection.escape(data.expected_date)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE pur_plan_table_uuid = ${connection.escape(data.pur_plan_table_uuid)}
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


Task.deletePurPlanById = function deletePurPlanById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_pur_plan WHERE pur_plan_table_uuid = ${connection.escape(data.pur_plan_table_uuid)}`;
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

