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

Task.getAnnounceOfBecBy = function getAnnounceOfBecBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.announce_of_bec_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.school_group_name
                FROM ${db["base"]}.tb_announce_of_bec AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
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

Task.getAnnounceOfBecById = function getAnnounceOfBecById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                tb1.*,
                tb2.school_name,
                tb3.school_group_name
                FROM ${db["base"]}.tb_announce_of_bec AS tb1
                LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid
                LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid = tb3.school_group_table_uuid
                WHERE announce_of_bec_table_uuid = 
                ${connection.escape(data.announce_of_bec_table_uuid)}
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

Task.insertAnnounceOfBec = function insertAnnounceOfBec(data, connection) {
    return new Promise((resolve, reject) => {
        const announce_of_bec_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_announce_of_bec 
        (
            announce_of_bec_table_uuid,
            announce_year,
            file_type,
            file_name,
            description,
            school_table_uuid,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(announce_of_bec_table_uuid)},
            ${connection.escape(data.announce_year)}, 
            ${connection.escape(data.file_type)}, 
            ${connection.escape(data.file_name)}, 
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

Task.updateAnnounceOfBecById = function updateAnnounceOfBecById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_announce_of_bec SET 
        announce_year = ${connection.escape(data.announce_year)}, 
        file_type = ${connection.escape(data.file_type)}, 
        file_name = ${connection.escape(data.file_name)}, 
        description = ${connection.escape(data.description)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE announce_of_bec_table_uuid = ${connection.escape(data.announce_of_bec_table_uuid)}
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


Task.deleteAnnounceOfBecById = function deleteAnnounceOfBecById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_announce_of_bec WHERE announce_of_bec_table_uuid = ${connection.escape(data.announce_of_bec_table_uuid)}`;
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

