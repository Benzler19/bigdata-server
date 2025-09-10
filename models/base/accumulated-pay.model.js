const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getAccumulatedPayBy = function getAccumulatedPayBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        var condition = ""
        if(data.uuids){
            str_uuids = `AND tb1.accumulated_pay_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
          if(data.school_in){
            condition = `AND tb1.accumulated_pay_table_uuid IN (${connection.escape(data.school_in)})`
          }
        let sql = `
            SELECT 
            tb1.*,
            tb2.school_name
            FROM ${db["base"]}.tb_accumulated_pay AS tb1 
            LEFT JOIN tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
            WHERE 1 
            ${condition}
            ${str_uuids}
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

Task.getAccumulatedPayById = function getAccumulatedPayById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT 
        tb1.*,
        tb2.school_name
        FROM ${db["base"]}.tb_accumulated_pay AS tb1 
        LEFT JOIN tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
        WHERE accumulated_pay_table_uuid = ${connection.escape(data.accumulated_pay_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAccumulatedPay = function insertAccumulatedPay(data, connection) {
    return new Promise((resolve, reject) => {
        const accumulated_pay_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_accumulated_pay 
        (accumulated_pay_table_uuid, project_name, source_of_money, req_date, approve_date, amount, responsible_person, status, description, school_table_uuid,is_active,create_date,create_by) 
        VALUES (
            ${connection.escape(accumulated_pay_table_uuid)},
            ${connection.escape(data.project_name)}, 
            ${connection.escape(data.source_of_money)},
            ${connection.escape(data.req_date)},
            ${connection.escape(data.approve_date)},
            ${connection.escape(data.amount)},
            ${connection.escape(data.responsible_person)},
            ${connection.escape(data.status)},
            ${connection.escape(data.description)},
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

Task.updateAccumulatedPayById = function updateAccumulatedPayById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_accumulated_pay SET 
        project_name = ${connection.escape(data.project_name)}, 
        source_of_money = ${connection.escape(data.source_of_money)},
        req_date = ${connection.escape(data.req_date)},
        approve_date = ${connection.escape(data.approve_date)},
        amount = ${connection.escape(data.amount)},
        responsible_person = ${connection.escape(data.responsible_person)},
        status = ${connection.escape(data.status)},
        description = ${connection.escape(data.description)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE accumulated_pay_table_uuid = ${connection.escape(data.accumulated_pay_table_uuid)}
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

Task.deleteAccumulatedPayById = function deleteAccumulatedPayById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_accumulated_pay WHERE accumulated_pay_table_uuid = ${connection.escape(data.accumulated_pay_table_uuid)}`;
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
