const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");
const Task = function (task) {
  this.task = task.task;
  this.status = task.status;
  this.created_at = new Date();
};
const mTools = require("../../shared/tools/tools");
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper");
Task.getStudentInScholarshipBy = function getStudentInScholarshipBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID();
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID();
  return new Promise((resolve, reject) => {
    let str_scholarship = "";
    let str_student = "";
    let str_uuids_all = "";
    if (data.scholarship_table_uuid != "" && data.scholarship_table_uuid !== undefined) {
      str_scholarship = `AND tb1.scholarship_table_uuid = ${connection.escape(data.scholarship_table_uuid)}`;
    }
    if (data.student_table_uuid != "" && data.student_table_uuid !== undefined) {
      str_student = `AND tb1.student_table_uuid = ${connection.escape(data.student_table_uuid)}`;
    }
    if(data.uuids_all != "" && data.uuids_all != null){
      str_uuids_all += `AND tb1.student_table_uuid IN (${data.uuids_all
        .map((id) => connection.escape(id))
        .join(", ")})`
    }
    let sql = `SELECT * FROM ${db["base"]}.tb_student_in_scholarship AS tb1
    LEFT JOIN ${db["base"]}.tb_student AS tb2 ON tb1.student_table_uuid = tb2.student_table_uuid COLLATE utf8mb4_general_ci
                LEFT JOIN ${db["base"]}.tb_year_class AS tb3 ON tb2.year_class_table_uuid = tb3.year_class_table_uuid
                LEFT JOIN ${db["base"]}.tb_classroom AS tb4 ON tb2.classroom_table_uuid = tb4.classroom_table_uuid
                LEFT JOIN ${db["base"]}.tb_scholarship AS tb5 ON tb1.scholarship_table_uuid = tb5.scholarship_table_uuid
                WHERE 1 ${str_scholarship} ${str_student} ${str_uuids_all}
                ORDER BY 
                tb3.year_class_name ASC,
                CAST(SUBSTRING_INDEX(tb4.classroom_name, '/', -1) AS SIGNED) ASC,
                tb2.student_code ASC
            ;`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.getStudentInScholarshipById = function getStudentInScholarshipById(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = `SELECT * FROM ${db["base"]}.tb_student_in_scholarship AS tb WHERE student_in_scholarship_table_uuid = ${connection.escape(
      data.student_in_scholarship_table_uuid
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

Task.insertStudentInScholarship = function insertStudentInScholarship(data, connection) {
  return new Promise((resolve, reject) => {
    let sql = "";
    data.target?.map((item) => {
      const student_in_scholarship_table_uuid = uuidv4();
      sql += `INSERT INTO ${db["base"]}.tb_student_in_scholarship
            (
              student_in_scholarship_table_uuid, scholarship_table_uuid, student_table_uuid,
              is_active, create_date, create_by
            ) 
            VALUES (
                ${connection.escape(student_in_scholarship_table_uuid)},
                ${connection.escape(data.scholarship_table_uuid)},
                ${connection.escape(item.student_table_uuid)},
                true,
                now(), 
                ${connection.escape(data.create_by)}
                );`;
    });
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: { insertId: res.insertId }, require: true });
      }
    });
  });
};

Task.updateStudentInScholarshipById = function updateStudentInScholarshipById(data, connection) {
  return new Promise((resolve, reject) => {
    if (data.target != "") {
      data.target?.map((item) => {
        let check_sql = `
        SELECT * FROM ${db["base"]}.tb_student_in_scholarship AS tb 
        WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)}
        AND scholarship_table_uuid = ${connection.escape(data.scholarship_table_uuid)}
        `;
        connection.query(check_sql, (err, res_check) => {
          if (err) {
            reject({ data: [], require: false, err: err });
          } else {
            if (res_check == "") {
              let student_in_scholarship_table_uuid = uuidv4();
              let sql = `INSERT INTO ${db["base"]}.tb_student_in_scholarship
              (
                student_in_scholarship_table_uuid, scholarship_table_uuid, student_table_uuid,
                is_active, update_date, update_by
              ) 
              VALUES (
                  ${connection.escape(student_in_scholarship_table_uuid)},
                  ${connection.escape(data.scholarship_table_uuid)},
                  ${connection.escape(item.student_table_uuid)},
                  true,
                  now(), 
                  ${connection.escape(data.update_by)}
                  );`;
              connection.query(sql, (err, res) => {
                if (err) {
                  reject({ data: [], require: false, err: err });
                } else {
                  resolve({ data: res, require: true });
                }
              });
            } else {
              resolve({ data: [], require: true });
            }
          }
        });
      });
    } else {
      resolve({ data: [], require: true });
    }
  });
};

Task.deleteStudentInScholarshipById = function deleteStudentInScholarshipById(data, connection) {
  return new Promise((resolve, reject) => {
    var str_delete_student_in_scholarship = "";
    var str_delete_scholarship = "";
    if (data.student_in_scholarship_table_uuid) {
      str_delete_student_in_scholarship = `AND student_in_scholarship_table_uuid = '${data.student_in_scholarship_table_uuid}'`;
    }
    if (data.scholarship_table_uuid) {
      str_delete_scholarship = `AND scholarship_table_uuid = '${data.scholarship_table_uuid}'`;
    }
    let sql =
      `
  DELETE FROM ${db["base"]}.tb_student_in_scholarship
  WHERE 1
  ` +
      str_delete_student_in_scholarship +
      str_delete_scholarship +
      `
  ;`;
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.deleteAllStudentInScholarshipById = function deleteAllStudentInScholarshipById(data, connection) {
  return new Promise((resolve, reject) => {
    if (data.deleteSource != "") {
      data.deleteSource?.map((item) => {
        let check_sql = `
                        SELECT * FROM ${db["base"]}.tb_student_in_scholarship AS tb 
                        WHERE student_table_uuid = ${connection.escape(item.student_table_uuid)}
                        AND scholarship_table_uuid = ${connection.escape(data.scholarship_table_uuid)}
                    `;
        connection.query(check_sql, (err, res_check) => {
          if (err) {
            reject({ data: [], require: false, err: err });
          } else {
            if (res_check != "") {
              let sql = `
                                    DELETE FROM ${db["base"]}.tb_student_in_scholarship 
                                    WHERE student_in_scholarship_table_uuid = '${res_check[0].student_in_scholarship_table_uuid}'
                                ;`;
              connection.query(sql, (err, res) => {
                if (err) {
                  reject({ data: [], require: false, err: err });
                } else {
                  resolve({ data: res, require: true });
                }
              });
            } else {
              resolve({ data: [], require: true });
            }
          }
        });
      });
    } else {
      resolve({ data: [], require: true });
    }
  });
};

module.exports = Task;
