// routes/base/WithdrawBudget.route.js

const { authJwt } = require("../../middlewares");
const { WithdrawBudgetController } = require('../../controllers');

module.exports = function (app) {
    // Define your routes here, mapping URL paths to controller functions

    app.post('/withdraw-budget/getWithdrawBudgetBy', authJwt.verifyToken, WithdrawBudgetController.getWithdrawBudgetBy);
    app.post('/withdraw-budget/getWithdrawBudgetById', authJwt.verifyToken, WithdrawBudgetController.getWithdrawBudgetById);
    app.post('/withdraw-budget/insertWithdrawBudget', authJwt.verifyToken, WithdrawBudgetController.insertWithdrawBudget);
    app.post('/withdraw-budget/updateWithdrawBudgetById', authJwt.verifyToken, WithdrawBudgetController.updateWithdrawBudgetById);
    app.post('/withdraw-budget/deleteWithdrawBudgetById', authJwt.verifyToken, WithdrawBudgetController.deleteWithdrawBudgetById);
    // ... Add more routes as needed
};
