// routes/base/Training.route.js

const { authJwt } = require("../../middlewares");
const { TypeOfAdmissionController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/type-of-admission/getTypeOfAdmissionBy', TypeOfAdmissionController.getTypeOfAdmissionBy);
    app.post('/type-of-admission/getTypeOfAdmissionById', TypeOfAdmissionController.getTypeOfAdmissionById);
    app.post('/type-of-admission/insertTypeOfAdmission', TypeOfAdmissionController.insertTypeOfAdmission);
    app.post('/type-of-admission/updateTypeOfAdmissionById', TypeOfAdmissionController.updateTypeOfAdmissionById);
    app.post('/type-of-admission/deleteTypeOfAdmissionById', TypeOfAdmissionController.deleteTypeOfAdmissionById);
    // ... Add more routes as needed
};
