// routes/base/geographies.route.js

const { authJwt } = require("../../middlewares");
const { GpaController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/gpa/getGpaBy',  GpaController.getGpaBy);
    app.post('/gpa/getGpaById',  GpaController.getGpaById);
    app.post('/gpa/insertGpa',  GpaController.insertGpa);
    app.post('/gpa/updateGpaById', GpaController.updateGpaById);
    app.post('/gpa/deleteGpaById',  GpaController.deleteGpaById);
    // ... Add more routes as needed
};
