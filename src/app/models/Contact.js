import BaseModel from "./BaseModel";
import Sequelize from 'sequelize';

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
        this.belongsTo(models.ContactType, {
            foreignKey: 'contact_type_id',
            as: 'ContactType'
        });
    }
}
export default Contact;