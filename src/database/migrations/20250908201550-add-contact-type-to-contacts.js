'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
    up(queryInterface, Sequelize) {
        return queryInterface.addColumn('contacts', 'contact_type_id', {
            type: Sequelize.INTEGER,
            allowNull: false,
            references: {
                model: 'contact_types',
                key: 'id'
            },
            onUpdate: 'CASCADE',
            onDelete: 'SET NULL'
        });
    },

    down(queryInterface, Sequelize) {
        return queryInterface.removeColumn('contacts', 'contact_type_id');
    }
};
