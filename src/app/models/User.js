import Sequelize from 'sequelize';
import bcrypt from 'bcryptjs';
import BaseModel from "./BaseModel";

class User extends BaseModel {
    static init(sequelize) {
        super.init({
            id: {
                type: Sequelize.INTEGER,
                primaryKey: true,
                autoIncrement: true,
            },
            name: Sequelize.STRING,
            password: Sequelize.VIRTUAL,
            email: Sequelize.STRING,
            password_hash: Sequelize.STRING,
        }, {
            sequelize,
        });

        this.addHook("beforeSave", async user => {
            if(user.password){
                user.password_hash= await bcrypt.hash(user.password, 8);
            }
        });
    }

    static associate(models) {
        this.belongsTo(models.File, { foreignKey: "file_id" });
    }

    checkPassword(password) {
        return bcrypt.compare(password, this.password_hash);
    }
}

export default User;