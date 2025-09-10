// routes/base/title.route.js

const { authJwt } = require("../../middlewares");
const { YearClassController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/year-class/getYearClassBy', authJwt.verifyToken, YearClassController.getYearClassBy);
    app.post('/year-class/getYearClassById', authJwt.verifyToken, YearClassController.getYearClassById);
    app.post('/year-class/insertYearClass', authJwt.verifyToken, YearClassController.insertYearClass);
    app.post('/year-class/updateYearClassById', authJwt.verifyToken, YearClassController.updateYearClassById);
    app.post('/year-class/deleteYearClassById', authJwt.verifyToken, YearClassController.deleteYearClassById);
    // ... Add more routes as needed
};
