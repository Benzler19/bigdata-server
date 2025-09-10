// Models/building/building.model.js

const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (Task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper');
Task.getBuildingBy = function getBuildingBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let sql = `
        SELECT tb1.*,
        tb2.school_name
         FROM ${db["base"]}.tb_building AS tb1
        LEFT JOIN ${db["base"]}.tb_school AS tb2 ON tb1.school_table_uuid = tb2.school_table_uuid 
        where 1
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

Task.getBuildingById = function getBuildingById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_building AS tb WHERE building_table_uuid = ${connection.escape(data.building_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertBuilding = function insertBuilding(data, connection) {
    return new Promise((resolve, reject) => {
        const building_table_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_building 
        (building_table_uuid, building_name, school_table_uuid, floor, budget, build_date, building_status, is_active, create_date, create_by, building_type, other_building_type, classroom_amount, complete_date, description) 
        VALUES (
            ${connection.escape(building_table_uuid)},
            ${connection.escape(data.building_name)}, 
            ${connection.escape(data.school_table_uuid)},
            ${connection.escape(data.floor)},
            ${connection.escape(data.budget)},
            ${connection.escape(data.build_date)},
            ${connection.escape(data.building_status)},
            true,
            now(), 
            ${connection.escape(data.create_by)},
            ${connection.escape(data.building_type)},
            ${connection.escape(data.other_building_type)},
            ${connection.escape(data.classroom_amount)},
            ${connection.escape(data.complete_date)},
            ${connection.escape(data.description)}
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

Task.updateBuildingById = function updateBuildingById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_building SET 
        building_name = ${connection.escape(data.building_name)}, 
        school_table_uuid = ${connection.escape(data.school_table_uuid)},
        floor = ${connection.escape(data.floor)},
        budget = ${connection.escape(data.budget)},
        build_date = ${connection.escape(data.build_date)},
        building_status = ${connection.escape(data.building_status)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        building_type = ${connection.escape(data.building_type)},
        other_building_type = ${connection.escape(data.other_building_type)},
        classroom_amount = ${connection.escape(data.classroom_amount)},
        complete_date = ${connection.escape(data.complete_date)},
        description = ${connection.escape(data.description)}
        WHERE building_table_uuid = ${connection.escape(data.building_table_uuid)}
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

Task.deleteBuildingById = function deleteBuildingById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_building WHERE building_table_uuid = ${connection.escape(data.building_table_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.checkBuilding = function checkBuilding(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT *
                 FROM ${db["base"]}.tb_building AS tb
                 WHERE building_name = ${connection.escape(data.building_name)} AND school_table_uuid = ${connection.escape(data.school_table_uuid)}`
      connection.query(sql, function (err, res) {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      })
    })
  }
module.exports = Task;
