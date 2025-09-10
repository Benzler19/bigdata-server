// models/base/room.model.js
// update fix
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require('../../shared/tools/schoolUUIDHelper'); 

Task.getRoomBy = function getRoomBy(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_building = ""
        let str_room_code = ""
        if (data.building_table_uuid) {
            str_building = `AND tb1.building_table_uuid = ${connection.escape(data.building_table_uuid)}`
          }
          if (data.room_code) {
            str_room_code = `AND tb3.room_code = ${connection.escape(data.room_code)}`
          }
          let sql = `
                    SELECT 
                    tb3.*,
                    CONCAT(tb2.first_name," ",tb2.last_name) AS responsible_person,
                    tb1.building_name
                    FROM ${db["base"]}.tb_room tb3
                    LEFT JOIN ${db["base"]}.tb_staff AS tb2 ON tb3.staff_table_uuid = tb2.staff_table_uuid
                    LEFT JOIN ${db["base"]}.tb_building AS tb1 ON tb3.building_table_uuid = tb1.building_table_uuid
                    WHERE 1  
                    ${mTools.getCondition(school_table_uuid)}
                    ${mTools.getCheckCondition(check_school_table_uuid)}
                    `+ str_building + str_room_code +`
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

Task.getRoomById = function getRoomById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `
                SELECT 
                tb1.*,
                CONCAT(tb2.first_name," ",tb2.last_name) AS responsible_person
                FROM ${db["base"]}.tb_room tb1
                LEFT JOIN ${db["base"]}.tb_staff AS tb2 ON tb1.staff_table_uuid = tb2.staff_table_uuid
                WHERE room_table_uuid = ${connection.escape(data.room_table_uuid)}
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

Task.insertRoom = function insertRoom(data, connection) {
    return new Promise((resolve, reject) => {
        const room_table_uuid = uuidv4();
        let sql = `INSERT INTO ${db["base"]}.tb_room 
        (room_table_uuid, room_name, room_code, building_table_uuid, floor,staff_table_uuid, responsible_person,description, is_active, create_date, create_by) 
        VALUES (
            ${connection.escape(room_table_uuid)},
            ${connection.escape(data.room_name)}, 
            ${connection.escape(data.room_code)}, 
            ${connection.escape(data.building_table_uuid)}, 
            ${connection.escape(data.floor)}, 
            ${connection.escape(data.staff_table_uuid)},
            ${connection.escape(data.responsible_person)}, 
            ${connection.escape(data.description)},
            true,
            now(),
            ${connection.escape(data.create_by)})`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    });
};

Task.updateRoomById = function updateRoomById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_room SET 
        room_name = ${connection.escape(data.room_name)}, 
        room_code = ${connection.escape(data.room_code)}, 
        building_table_uuid = ${connection.escape(data.building_table_uuid)},
        floor = ${connection.escape(data.floor)},
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)},
        responsible_person = ${connection.escape(data.responsible_person)},
        description =${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE room_table_uuid = '${data.room_table_uuid}'`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.deleteRoomById = function deleteRoomById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_room WHERE room_table_uuid = '${data.room_table_uuid}'`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.checkRoom = function checkRoom(data, connection) {
    return new Promise((resolve, reject) => {
      let sql = `SELECT *
                 FROM ${db["base"]}.tb_room AS tb
                 INNER JOIN ${db["base"]}.tb_building AS tb2 ON tb.building_table_uuid = tb2.building_table_uuid
                 WHERE room_name = ${connection.escape(data.room_name)} AND tb2.school_table_uuid = ${connection.escape(data.school_table_uuid)}`
      connection.query(sql, function (err, res) {
        if (err) {
          reject({ data: [], require: false, err: err })
        } else {
          resolve({ data: res, require: true })
        }
      })
    })
  }

  Task.getRoomByBuilding = function getRoomByBuilding(data, connection) {
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    return new Promise((resolve, reject) => {
        let str_building = ""
        let str_room_code = ""
        if (data.building_table_uuid) {
            str_building = `AND tb1.building_table_uuid = ${connection.escape(data.building_table_uuid)}`
          }
          if (data.room_code) {
            str_room_code = `AND tb3.room_code = ${connection.escape(data.room_code)}`
          }
          let sql = `
                    SELECT 
                    tb3.*,
                    CONCAT(tb2.first_name," ",tb2.last_name) AS responsible_person,
                    tb1.building_name
                    FROM ${db["base"]}.tb_room tb3
                    LEFT JOIN ${db["base"]}.tb_staff AS tb2 ON tb3.staff_table_uuid = tb2.staff_table_uuid
                    LEFT JOIN ${db["base"]}.tb_building AS tb1 ON tb3.building_table_uuid = tb1.building_table_uuid
                    WHERE 1 AND tb1.building_table_uuid = ${connection.escape(data.building_table_uuid)}`;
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
