// models/base/school.model.js
const db = require("../../configs/db.json")
const { v4: uuidv4 } = require("uuid")
const Task = function (task) {
  this.task = task.task
  this.status = task.status
  this.created_at = new Date()
}
const mTools = require("../../shared/tools/tools")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")

Task.getReportTalenBy = function getReportTalenBy(data, connection) {
  const school_table_uuid = schoolUUIDHelper.getSchoolUUID()
  const check_school_table_uuid = schoolUUIDHelper.getCheckSchoolUUID()
  return new Promise((resolve, reject) => {
    var str_data = ""
    var str_school_group = ""
    var str_school_table = ""
    var str_talen_conditions = ""
    if (data.parcelObject) {
      if (
        data.parcelObject.school_group &&
        data.parcelObject.school_group.length > 0
      ) {
        str_school_group = `AND tb1.school_group_table_uuid IN (${data.parcelObject.school_group
          .map((id) => connection.escape(id))
          .join(", ")})`
      }

      if (
        data.parcelObject.school_table &&
        data.parcelObject.school_table.length > 0
      ) {
        str_school_table = `AND tb1.school_table_uuid IN (${data.parcelObject.school_table
          .map((id) => connection.escape(id))
          .join(", ")})`
      }
    }
    if (data.data && data.data.length > 0) {
      str_data = `AND tb1.school_group_table_uuid IN (${data.data
        .map((id) => connection.escape(id))
        .join(", ")})`
    }

    let sql =
      `   
    SELECT
    tb1.*,
    tb2.school_group_name,
    SUM(CASE WHEN tb4.music IS NOT NULL AND tb4.music != '' THEN 1 ELSE 0 END) AS total_music,
    SUM(CASE WHEN tb4.sport IS NOT NULL AND tb4.sport != '' THEN 1 ELSE 0 END) AS total_sport,
    SUM(CASE WHEN tb4.communicate IS NOT NULL AND tb4.communicate != '' THEN 1 ELSE 0 END) AS total_communicate,
    SUM(CASE WHEN tb4.art IS NOT NULL AND tb4.art != '' THEN 1 ELSE 0 END) AS total_art,
    SUM(CASE WHEN tb4.etc IS NOT NULL AND tb4.etc != '' THEN 1 ELSE 0 END) AS total_etc,
	  GROUP_CONCAT(CASE WHEN tb4.music IS NOT NULL AND tb4.music != '' THEN tb3.student_table_uuid ELSE NULL END) AS music_uuids,
    GROUP_CONCAT(CASE WHEN tb4.sport IS NOT NULL AND tb4.sport != '' THEN tb3.student_table_uuid ELSE NULL END) AS sport_uuids,
    GROUP_CONCAT(CASE WHEN tb4.communicate IS NOT NULL AND tb4.communicate != '' THEN tb3.student_table_uuid ELSE NULL END) AS communicate_uuids,
    GROUP_CONCAT(CASE WHEN tb4.art IS NOT NULL AND tb4.art != '' THEN tb3.student_table_uuid ELSE NULL END) AS art_uuids,
    GROUP_CONCAT(CASE WHEN tb4.etc IS NOT NULL AND tb4.etc != '' THEN tb3.student_table_uuid ELSE NULL END) AS etc_uuids,
    GROUP_CONCAT(CASE WHEN 
      tb4.music != '' OR 
      tb4.sport != '' OR
      tb4.communicate != '' OR
      tb4.art != '' OR
      tb4.etc != ''
      THEN tb3.student_table_uuid ELSE NULL END) AS student_uuids
FROM ${db["base"]}.tb_school AS tb1
LEFT JOIN ${db["base"]}.tb_school_group AS tb2 ON tb1.school_group_table_uuid = tb2.school_group_table_uuid
LEFT JOIN ${db["base"]}.tb_student AS tb3 ON tb1.school_table_uuid = tb3.school_table_uuid
LEFT JOIN ${db["base"]}.tb_talent AS tb4 ON (tb3.talent_table_uuid COLLATE utf8mb4_0900_ai_ci = tb4.talent_table_uuid COLLATE utf8mb4_0900_ai_ci)
WHERE 1 
` +
      str_school_group +
      str_school_table +
      str_talen_conditions +
      str_data +
      `
${mTools.getCondition(school_table_uuid)}
${mTools.getCheckCondition(check_school_table_uuid)}
GROUP BY tb1.school_table_uuid, tb2.school_group_name
ORDER BY tb2.school_group_name;
 `
    connection.query(sql, (err, res) => {
      if (err) {
        reject({ data: [], require: false, err: err })
      } else {
        resolve({ data: res, require: true })
      }
    })
  })
}

module.exports = Task
