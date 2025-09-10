// Models/base/construction_info.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');
Task.getConstructionInfoBy = function getConstructionInfoBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.construction_info_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
        SELECT * FROM ${db["base"]}.tb_construction_info AS tb1 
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

Task.getConstructionInfoById = function getConstructionInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_construction_info AS tb WHERE construction_info_table_uuid = ${connection.escape(data.construction_info_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertConstructionInfo = function insertConstructionInfo(data, connection) {
    return new Promise((resolve, reject) => {
        const construction_info_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_construction_info 
        (construction_info_table_uuid, construction_name, location, contract_date, complete_date, construction_status, contractor, budget, coordinator, description, school_table_uuid, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(construction_info_table_uuid)},
            ${connection.escape(data.construction_name)}, 
            ${connection.escape(data.location)},
            ${connection.escape(data.contract_date)},
            ${connection.escape(data.complete_date)},
            ${connection.escape(data.construction_status)},
            ${connection.escape(data.contractor)},
            ${connection.escape(data.budget)},
            ${connection.escape(data.coordinator)},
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

Task.updateConstructionInfoById = function updateConstructionInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_construction_info SET 
        construction_name = ${connection.escape(data.construction_name)}, 
        location = ${connection.escape(data.location)},
        contract_date = ${connection.escape(data.contract_date)},
        complete_date = ${connection.escape(data.complete_date)},
        construction_status = ${connection.escape(data.construction_status)},
        contractor = ${connection.escape(data.contractor)},
        budget = ${connection.escape(data.budget)},
        coordinator = ${connection.escape(data.coordinator)},
        description = ${connection.escape(data.description)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE construction_info_table_uuid = ${connection.escape(data.construction_info_table_uuid)}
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

Task.deleteConstructionInfoById = function deleteConstructionInfoById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_construction_info WHERE construction_info_table_uuid = ${connection.escape(data.construction_info_table_uuid)}`;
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
