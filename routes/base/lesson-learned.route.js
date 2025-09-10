// routes/base/learningSubGroup.route.js

const { authJwt } = require("../../middlewares");
const { LessonLearnedController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/lesson-learned/getLessonLearnedBy',  LessonLearnedController.getLessonLearnedBy);
    app.post('/lesson-learned/getLessonLearnedById',  LessonLearnedController.getLessonLearnedById);
    app.post('/lesson-learned/insertLessonLearned',  LessonLearnedController.insertLessonLearned);
    app.post('/lesson-learned/updateLessonLearnedById',  LessonLearnedController.updateLessonLearnedById);
    app.post('/lesson-learned/deleteLessonLearnedById', LessonLearnedController.deleteLessonLearnedById);
    // ... Add more routes as needed
};
