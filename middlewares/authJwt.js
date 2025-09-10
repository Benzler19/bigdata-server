const jwt = require("jsonwebtoken")
const APP_CONFIG = require("../configs/app")
const schoolUUIDHelper = require("../shared/tools/schoolUUIDHelper")

module.exports = {
  verifyToken: (req, res, next) => {
    let token = req.headers["x-access-token"]

    if (!token) {
      return res.status(403).send({
        data: [],
        require: false,
        unauthorized: true,
        error: "No token provided!",
      })
    } else {
      jwt.verify(token, APP_CONFIG.secret, (err, decoded) => {
        if (err) {
          return res.status(401).send({
            data: [],
            require: false,
            unauthorized: true,
            error: "Unauthorized!",
          })
        }

        next()
      })
    }

    if (
      req.headers["check_school_table_uuid"] == "null" ||
      req.headers["check_school_table_uuid"] === "logout" ||
      req.headers["check_school_table_uuid"] === "" ||
      req.headers["check_school_table_uuid"] === undefined ||
      req.headers["check_school_table_uuid"] === "undefined" ||
      req.headers["check_school_table_uuid"] === null
    ) {
      schoolUUIDHelper.setCheckSchoolUUID()
    } else if (
      req.headers["check_school_table_uuid"] != "null" &&
      req.headers["check_school_table_uuid"] != null &&
      req.headers["check_school_table_uuid"] != undefined
    ) {
      const check_school_table_uuid = req.headers["check_school_table_uuid"]
      schoolUUIDHelper.setCheckSchoolUUID(`'${check_school_table_uuid}'`)
    }
    if (
      req.headers["school_table_uuid"] == undefined ||
      req.headers["school_table_uuid"] == "" ||
      req.headers["school_table_uuid"] == "null" ||
      req.headers["school_table_uuid"] == null
    ) {
      schoolUUIDHelper.setSchoolUUID(undefined)
    } else {
      const school_table_uuid = req.headers["school_table_uuid"]
      if (
        req.headers["school_in_group"] != "" &&
        req.headers["school_in_group"] != undefined &&
        req.headers["school_in_group"] != "null"
      ) {
        const group_table_school_uuid = req.headers["school_in_group"]
        schoolUUIDHelper.setSchoolUUID(`${group_table_school_uuid}`)
      } else {
        schoolUUIDHelper.setSchoolUUID(`'${school_table_uuid}'`)
      }
    }

    if (
      req.headers["check_academic_year_table_uuid"] == "null" ||
      req.headers["check_academic_year_table_uuid"] === "logout" ||
      req.headers["check_academic_year_table_uuid"] === "" ||
      req.headers["check_academic_year_table_uuid"] === undefined ||
      req.headers["check_academic_year_table_uuid"] === "undefined"
    ) {
      schoolUUIDHelper.setCheckacAdemicYearUUID()
      schoolUUIDHelper.setCheckYearTermUUID()
    } else if (
      req.headers["check_academic_year_table_uuid"] != "null" &&
      req.headers["check_academic_year_table_uuid"] != null &&
      req.headers["check_academic_year_table_uuid"] != undefined
    ) {
      const check_academic_year_table_uuid = req.headers["check_academic_year_table_uuid"]
      const check_year_term = req.headers["check_year_term"]
      schoolUUIDHelper.setCheckYearTermUUID(`'${check_year_term}'`)
      schoolUUIDHelper.setCheckacAdemicYearUUID(`'${check_academic_year_table_uuid}'`)
    }
  },
}
