const APP_CONFIG = require("../../configs/app")
const jwt = require("jsonwebtoken")
const { UserModel, SchoolGroupModel, SchoolModel } = require("../../models")
const { LogLoginModel } = require("../../models")
const { PermissionModel } = require("../../models")
const schoolUUIDHelper = require("../../shared/tools/schoolUUIDHelper")
const Task = function (task) {
  this.task = task.task
}

Task.checkLogin = async (data, connection) => {
  const result = await UserModel.checkLogin(data, connection)
  if (result.data.length) {
    const { user_id, username, role_id, user_table_uuid, school_table_uuid, check_school_table_uuid, role_name } = result.data[0];
    
    const permissions = await PermissionModel.getPermissionBy({ role_id }, connection)
    if (permissions.require) {
      result.x_access_token = jwt.sign({ user_id }, APP_CONFIG.secret, { expiresIn: 86400, })
      result.permissions_token = jwt.sign({ permissions: permissions.data }, APP_CONFIG.secret, { expiresIn: 86400 })
      result.school_table_uuid = school_table_uuid
    }

    if (result.require) {
      const isNewLogin = !data.x_access_token;
      if (isNewLogin) {
        let log_login = await LogLoginModel.insertLogLogin({
          username: username,
          role_id: role_id,
          user_table_uuid: user_table_uuid,
          school_table_uuid: school_table_uuid
        }, connection);
      }
    }
    // console.log('check school_table_uuid : ', school_table_uuid)
    
    // const permission_pos = permissions.data.find(item => item.menu_code === 'MU0052' && item.permission_view === 1)
    // result.data[0].permission_pos = permission_pos
    // let condition = mTools.getCondition(result.school_table_uuid);
    if (role_id == "1") {
      schoolUUIDHelper.setSchoolUUID()
    } else if (role_id == "2") {
      schoolUUIDHelper.setSchoolUUID()
    } else if (role_id == "3") {
      const school = await SchoolModel.getSchoolById({ school_table_uuid: result.school_table_uuid }, connection)
      const school_group = await SchoolGroupModel.getSchoolGroupById({ school_group_table_uuid: school.data[0].school_group_table_uuid }, connection)
      const list_school_in_group = await SchoolModel.getSchoolWuthGroupById(
        { school_group_table_uuid: school_group.data[0].school_group_table_uuid },
        connection
      )
      const schoolUuids = list_school_in_group.data.map((school) => `'${school.school_table_uuid}'`).join(", ")
      schoolUUIDHelper.setSchoolUUID(schoolUuids)
    } else if (role_id == "4") {
      schoolUUIDHelper.setSchoolUUID(`'${result.school_table_uuid}'`)
    } else if (role_id == "5") {
      schoolUUIDHelper.setSchoolUUID(`'${result.school_table_uuid}'`)
    } else if (role_id == "6") {
      schoolUUIDHelper.setSchoolUUID(`'${result.school_table_uuid}'`)
    } else if (role_id == "35") {
      schoolUUIDHelper.setSchoolUUID(`'${result.school_table_uuid}'`)
    } else if (role_id == "7") {
      schoolUUIDHelper.setSchoolUUID()
    }
  }
  return result
}
Task.checkUser = (data, connection) => UserModel.checkUser(data, connection)
Task.getUserBy = (data, connection) => UserModel.getUserBy(data, connection)
Task.getUserById = (data, connection) => UserModel.getUserById(data, connection)
Task.insertUser = (data, connection) => UserModel.insertUser(data, connection)
Task.updateUserById = (data, connection) => UserModel.updateUserById(data, connection)
Task.deleteUserById = (data, connection) => UserModel.deleteUserById(data, connection)
Task.getLogLoginBy = (data, connection) => LogLoginModel.getLogLoginBy(data, connection)
Task.insertLogLogin = (data, connection) => LogLoginModel.insertLogLogin(data, connection)

module.exports = Task
