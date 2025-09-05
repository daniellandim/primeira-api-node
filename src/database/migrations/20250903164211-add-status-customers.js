'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    up(queryInterface, Sequelize) {
        return queryInterface.addColumn('customers', 'status', {
            type: Sequelize.ENUM('active', 'archived'),
            defaultValue: 'active',
            allowNull: false,
        });
    },

    down(queryInterface, Sequelize) {
        return queryInterface.sequelize.transaction(async transaction => {
            await queryInterface.removeColumn('customers', 'status', {transaction});
            await queryInterface.sequelize.query("DROP TYPE IF EXISTS enum_customers_status;")
        });
    }
};
