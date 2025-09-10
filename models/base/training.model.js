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

Task.getTrainingBy = function getTrainingBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        var str_uuids = ""
        if(data.uuids){
            str_uuids = `AND tb1.training_table_uuid IN (${data.uuids
              .map((id) => connection.escape(id))
              .join(", ")})`
          }
          if (data.school_table_uuid) {
            str_school = `AND tb2.school_table_uuid = (${connection.escape(data.school_table_uuid)})`
          }
        let sql = `
            SELECT 
            tb1.*,
            tb2.school_name,
            tb3.school_group_name
            FROM ${db["base"]}.tb_training AS tb1 
            LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid COLLATE utf8mb4_general_ci = tb2.school_table_uuid
            LEFT JOIN ${db["base"]}.tb_school_group AS tb3 ON tb2.school_group_table_uuid COLLATE utf8mb4_general_ci = tb3.school_group_table_uuid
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

Task.getTrainingById = function getTrainingById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_training AS tb WHERE training_table_uuid = 
        ${connection.escape(data.training_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertTraining = function insertTraining(data, connection) {
    return new Promise((resolve, reject) => {
        const training_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_training 
        (
            training_table_uuid,
            school_table_uuid,
            training_name,
            target_group,
            responsible_person,
            location,
            start_date,
            start_time,
            end_date,
            end_time,
            coordinator,
            budget,
            objective,
            training_status,
            description,
            is_active,
            create_date,
            create_by
        ) 
        VALUES (
            ${connection.escape(training_table_uuid)},
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.training_name)}, 
            ${connection.escape(data.target_group)}, 
            ${connection.escape(data.responsible_person)},
            ${connection.escape(data.location)}, 
            ${connection.escape(data.start_date)}, 
            ${connection.escape(data.start_time)},
            ${connection.escape(data.end_date)}, 
            ${connection.escape(data.end_time)}, 
            ${connection.escape(data.coordinator)},
            ${connection.escape(data.budget)},
            ${connection.escape(data.objective)},
            ${connection.escape(data.training_status)},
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

Task.updateTrainingById = function updateTrainingById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_training SET 
        school_table_uuid = ${connection.escape(data.school_table_uuid)}, 
        training_name = ${connection.escape(data.training_name)}, 
        target_group = ${connection.escape(data.target_group)}, 
        responsible_person = ${connection.escape(data.responsible_person)}, 
        location = ${connection.escape(data.location)}, 
        start_date = ${connection.escape(data.start_date)},
        start_time = ${connection.escape(data.start_time)}, 
        end_date = ${connection.escape(data.end_date)}, 
        end_time = ${connection.escape(data.end_time)},
        coordinator = ${connection.escape(data.coordinator)}, 
        budget = ${connection.escape(data.budget)},  
        objective = ${connection.escape(data.objective)}, 
        training_status = ${connection.escape(data.training_status)}, 
        description = ${connection.escape(data.description)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE training_table_uuid = ${connection.escape(data.training_table_uuid)}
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


Task.deleteTrainingById = function deleteTrainingById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_training WHERE training_table_uuid = ${connection.escape(data.training_table_uuid)}`;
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

