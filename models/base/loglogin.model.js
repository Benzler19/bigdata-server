const db = require("../../configs/db.json");
const { v4: uuidv4 } = require("uuid");

const Task = function (task) {
  this.task = task.task;
};

Task.getLogLoginBy = function getLogLoginBy(data, connection) {
  return new Promise((resolve, reject) => {
    const { limit = 10, offset = 0 } = data || {};
    
    let sql = `
      SELECT l1.log_login_table_uuid, 
        l1.user_table_uuid, 
        l1.school_table_uuid, 
        s.school_name,
        l1.username, 
        l1.role_id, 
        r.role_name, 
        l1.date_time
      FROM ${db["base"]}.tb_log_login l1
      INNER JOIN (
        SELECT user_table_uuid, MAX(date_time) as max_date
        FROM ${db["base"]}.tb_log_login
        GROUP BY user_table_uuid
      ) l2 ON l1.user_table_uuid = l2.user_table_uuid 
        AND l1.date_time = l2.max_date
      LEFT JOIN ${db["base"]}.tb_role r ON l1.role_id = r.role_id
      LEFT JOIN ${db["base"]}.tb_school s ON l1.school_table_uuid = s.school_table_uuid
      ORDER BY l1.date_time DESC
      LIMIT ? OFFSET ?
    `;
    
    connection.query(sql, [limit, offset], (err, res) => {
      if (err) {
        console.error("Query Error:", err);
        reject({ data: [], require: false, err: err });
      } else {
        resolve({ data: res, require: true });
      }
    });
  });
};

Task.insertLogLogin = function insertLogLogin(data, connection) {
  return new Promise((resolve, reject) => {
    let log_login_table_uuid = uuidv4();
    let sql = `INSERT INTO ${db["base"]}.tb_log_login SET
                  log_login_table_uuid = ${connection.escape(log_login_table_uuid)},
                  user_table_uuid = ${connection.escape(data.user_table_uuid)},
                  school_table_uuid = ${connection.escape(data.school_table_uuid)},
                  username = ${connection.escape(data.username)},
                  role_id = ${connection.escape(data.role_id)},
                  date_time = now() 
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


module.exports = Task;
