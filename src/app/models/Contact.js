import Sequelize, { Model } from 'sequelize';
import BaseModel from "./BaseModel";

class Contact extends BaseModel {
    static init(sequelize){
        super.init({
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: Sequelize.STRING,
            email: Sequelize.STRING,
            status: Sequelize.ENUM('active', 'archived'),
        }, {
            sequelize,
            modelName: 'Contact',
            tableName: 'contacts',
        });
        return this;
    }

    static associate(models){
        this.belongsTo(models.Customer, { foreignKey: 'customer_id'});
    }
}
export default Contact;