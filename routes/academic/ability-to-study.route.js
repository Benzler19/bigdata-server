// routes/base/ability-to-study.route.js

const { authJwt } = require("../../middlewares");
const {AbilityToStudyController} = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/ability-to-study/getAbilityToStudyBy', authJwt.verifyToken, AbilityToStudyController.getAbilityToStudyBy);
    app.post('/ability-to-study/getAbilityToStudyById', authJwt.verifyToken, AbilityToStudyController.getAbilityToStudyById);
    app.post('/ability-to-study/insertAbilityToStudy', authJwt.verifyToken, AbilityToStudyController.insertAbilityToStudy);
    app.post('/ability-to-study/updateAbilityToStudyById', authJwt.verifyToken, AbilityToStudyController.updateAbilityToStudyById);
    app.post('/ability-to-study/getAbilityToStudyPP6By', authJwt.verifyToken, AbilityToStudyController.getAbilityToStudyPP6By);
    // ... Add more routes as needed
};
