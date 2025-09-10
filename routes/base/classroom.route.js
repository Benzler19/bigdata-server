// routes/base/classroom.route.js

const { authJwt } = require("../../middlewares");
const { ClassroomController } = require("../../controllers");

module.exports = function (app) {
  // Define your routes here, mapping URL paths to controller functions

  app.post("/classroom/getClassroomBy", authJwt.verifyToken, ClassroomController.getClassroomBy);
  app.post("/classroom/getClassroomById", authJwt.verifyToken, ClassroomController.getClassroomById);
  app.post("/classroom/insertClassroom", authJwt.verifyToken, ClassroomController.insertClassroom);
  app.post("/classroom/updateClassroomById", authJwt.verifyToken, ClassroomController.updateClassroomById);
  app.post("/classroom/deleteClassroomById", authJwt.verifyToken, ClassroomController.deleteClassroomById);
  app.post("/classroom/checkClassRoom", authJwt.verifyToken, ClassroomController.checkClassRoom);
  // ... Add more routes as needed
};
