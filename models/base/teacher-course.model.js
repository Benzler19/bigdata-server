// models/base/school.model.js
const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getTeacherCourseBy = function getTeacherCourseBy(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_teacher_course AS tb`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.getTeacherCourseById = function getTeacherCourseById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_teacher_course AS tb WHERE teacher_course_uuid = 
        ${connection.escape(data.teacher_course_uuid)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertTeacherCourse = function insertTeacherCourse(data, connection) {
    return new Promise((resolve, reject) => {
        const teacher_course_uuid = uuidv4()
        let sql = `INSERT INTO ${db["base"]}.tb_teacher_course 
        (teacher_course_uuid, staff_table_uuid, course_table_uuid, is_active, create_date, create_by, 
            school_table_uuid) 
        VALUES (
            ${connection.escape(teacher_course_uuid)},
            ${connection.escape(data.staff_table_uuid)}, 
            ${connection.escape(data.course_table_uuid)}, 
            true,
            now(), 
            ${connection.escape(data.create_by)}, 
            ${connection.escape(data.school_table_uuid)}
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

Task.updateTeacherCourseById = function updateTeacherCourseById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_teacher_course SET 
        staff_table_uuid = ${connection.escape(data.staff_table_uuid)}, 
        course_table_uuid = ${connection.escape(data.course_table_uuid)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)},
        school_table_uuid = ${connection.escape(data.school_table_uuid)}
        WHERE teacher_course_uuid = ${connection.escape(data.teacher_course_uuid)}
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


Task.deleteTeacherCourseById = function deleteTeacherCourseById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_teacher_course WHERE teacher_course_uuid = ${connection.escape(data.teacher_course_uuid)}`;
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

