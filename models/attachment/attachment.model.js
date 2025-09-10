const db = require("../../configs/db.json");
const { v4: uuidv4 } = require('uuid');
const Task = function (task) {
    this.task = task.task
    this.status = task.status
    this.created_at = new Date()
}

Task.getAttachmentById = function getAttachmentById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `SELECT * FROM ${db["base"]}.tb_attachment AS tb WHERE ref_id = 
        ${connection.escape(data.ref_id)}`;
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: res, require: true });
            }
        });
    });
};

Task.insertAttachment = function insertAttachment(data, connection) {
    return new Promise((resolve, reject) => {
        const attachment_table_uuid = uuidv4()
        let sql =''
        if(data.attachments != ""){
        data.attachments?.map(item=>{
            sql += `
            INSERT INTO ${db["base"]}.tb_attachment 
            (
                attachment_table_uuid,
                file_name,
                base64,
                ref_id,
                create_by
            ) 
            VALUES (
                ${connection.escape(attachment_table_uuid)},
                ${connection.escape(item.file_name)},
                ${connection.escape(item.base64)},
                ${connection.escape(data.ref_id)}, 
                ${connection.escape(item.create_by)}
                );`
        }) 
        connection.query(sql, (err, res) => {
            if (err) {
                reject({ data: [], require: false, err: err });
            } else {
                resolve({ data: { insertId: res.insertId }, require: true });
            }
        });
    } else {
        resolve({ data: [], require: true });
    }
    });
};

Task.updateAttachmentById = function updateAttachmentById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `UPDATE ${db["base"]}.tb_attachment SET 
        base64 = ${connection.escape(data.base64)}, 
        update_date = now(),
        update_by = ${connection.escape(data.update_by)}
        WHERE ref_id = ${connection.escape(data.ref_id)}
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

Task.deleteAttachmentById = function deleteAttachmentById(data, connection) {
    return new Promise((resolve, reject) => {
        let sql = `DELETE FROM ${db["base"]}.tb_attachment WHERE ref_id = ${connection.escape(data.ref_id)}`;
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

