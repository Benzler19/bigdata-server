const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (Task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");
Task.getClassroomBy = function getClassroomBy(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = "";
    let str_school = "";
    var str_uuids = "";
    let str_staff_table_uuid = "";
    if (data.year_class_table_uuid != "" && data.year_class_table_uuid !== undefined) {
      condition += `AND year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}`;
    }
    if (data.school_table_uuid != "" && data.school_table_uuid !== undefined) {
      str_school = `AND tb1.school_table_uuid = ${connection.escape(data.school_table_uuid)}`;
    }
    if (data.uuids) {
      str_uuids = `AND tb1.classroom_table_uuid IN (${data.uuids.map((id) => connection.escape(id)).join(", ")})`;
    }
    if (data.staff_table_uuid) {
      str_staff_table_uuid = `AND tb1.staff_table_uuid = "${data.staff_table_uuid}"`;
    }
    const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
    const school_table_uuid = schoolUUIDHelper.getSchoolUUID();

    let sql =
      `
                SELECT 
                tb1.*,
                CONCAT(tb2.first_name," ",tb2.last_name) AS staff_name
                FROM ${db["base"]}.tb_classroom AS tb1
                LEFT JOIN ${db["base"]}.tb_staff AS tb2 ON tb1.staff_table_uuid = tb2.staff_table_uuid
                WHERE true 
                ` +
      str_school +
      str_uuids +
      str_staff_table_uuid +
      `
                ${mTools.getCheckCondition(check_school_table_uuid)}
                ${condition}
                ORDER BY
                SUBSTRING_INDEX(tb1.classroom_name, '/', 1), 
                CAST(SUBSTRING_INDEX(tb1.classroom_name, '/', -1) AS SIGNED) ASC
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

Task.getClassroomById = function getClassroomById(data, connection) {
  return new Promise((resolve, reject) => {
    let condition = ""
    if(data.staff_table_uuid != "" && data.staff_table_uuid != undefined){
      condition += `AND tb1.staff_table_uuid = ${connection.escape(data.staff_table_uuid)} OR tb1.staff_table_uuid_2 = ${connection.escape(data.staff_table_uuid)}`
    }
    if(data.classroom_table_uuid != "" && data.classroom_table_uuid != undefined){
      condition += `AND tb1.classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}`
    }
    let sql = `
                SELECT 
                tb1.*,
                CONCAT(tb2.first_name," ",tb2.last_name) AS staff_name
                FROM ${db["base"]}.tb_classroom tb1
                LEFT JOIN ${db["base"]}.tb_staff AS tb2 ON tb1.staff_table_uuid = tb2.staff_table_uuid
                WHERE 1
                ${condition}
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

Task.insertClassroom = function insertClassroom(data, connection) {
  return new Promise((resolve, reject) => {
    const classroom_table_uuid = uuidv4();
    let sql = `
        INSERT INTO ${db["base"]}.tb_classroom SET 
          classroom_table_uuid = ${connection.escape(classroom_table_uuid)},
          classroom_name = ${connection.escape(data.classroom_name)},
          classroom_code = ${connection.escape(data.classroom_code)},
          staff_table_uuid = ${connection.escape(data.staff_table_uuid)},
          staff_table_uuid_2 = ${connection.escape(data.staff_table_uuid_2)},
          program = ${connection.escape(data.program)},
          description = ${connection.escape(data.description)},
          is_active = true,
          create_date = now(),
          create_by = ${connection.escape(data.create_by)},
          year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)},
          school_table_uuid = ${connection.escape(data.school_table_uuid)}
            `;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res.insertId }, require: true });
      }
    });
  });
};

Task.updateClassroomById = function updateClassroomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `UPDATE ${db["base"]}.tb_classroom SET 
        classroom_name = ${connection.escape(data.classroom_name)},
        classroom_code = ${connection.escape(data.classroom_code)},
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)},
        staff_table_uuid_2 = ${connection.escape(data.staff_table_uuid_2)},
        program = ${connection.escape(data.program)},
        description = ${connection.escape(data.description)},
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        year_class_table_uuid = ${connection.escape(data.year_class_table_uuid)}
        WHERE classroom_table_uuid = ${connection.escape(data.classroom_table_uuid)}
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

Task.deleteClassroomById = function deleteClassroomById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `DELETE FROM ${db["base"]}.tb_classroom WHERE classroom_table_uuid = ${connection.escape(
      data.classroom_table_uuid
    )}`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.checkClassRoom = function checkClassRoom(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT *
               FROM ${db["base"]}.tb_classroom AS tb
               WHERE classroom_name = ${connection.escape(data.classroom_name)} AND school_table_uuid = ${connection.escape(data.school_table_uuid)}`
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
