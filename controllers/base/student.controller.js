const { StudentService, } = require('../../services')

const Task = function (task) {
    this.task = task.task
}


Task.getStudentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getStudentBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getNumberStudentBy = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getNumberStudentBy(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getStudentById = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getStudentById(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.getStudentByClasroomId = (req, res) => req.useConnection(async (connection, success, error) => {
    try {
        const result = await StudentService.getStudentByClasroomId(req.body, connection)

        success(result)
    } catch (err) {
        error(err)
    }
})
Task.updateStudentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.updateStudentById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.updateStudentEnd = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.updateStudentEnd(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertStudent = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.insertStudent(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertStudentLEC = (req, res) =>
  req.useTransaction(async (connection, success, error) => {
    try {
      await StudentService.insertStudentLEC(req.body, connection);
       success()
    } catch (err) {
      const statusCode = err?.err?.code === "ER_DUP_ENTRY" ? 409 : 400;

      return res.status(statusCode).json({
        data: err?.data || [],
        require: false,
        err: {
          code: err?.err?.code || "UNKNOWN_ERROR",
          message: err?.err?.message || "Unexpected error",
          details: err?.err?.details || null,
        },
      });
    }
  });
Task.deleteStudentById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.deleteStudentById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.insertStudentAddress = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.insertStudentAddress(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})
Task.updateStudentAddressById = (req, res) => req.useTransaction(async (connection, success, error) => {
    try {
        await StudentService.updateStudentAddressById(req.body, connection)

        success()
    } catch (err) {
        error(err)
    }
})

module.exports = Task