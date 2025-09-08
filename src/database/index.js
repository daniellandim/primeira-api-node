import Sequelize from "sequelize";
import config from "../config/database";
import Customer from "../app/models/Customer";
import Contact from "../app/models/Contact";
import User from "../app/models/User";
import File from "../app/models/File";
import ContactType from "../app/models/ContactType";

const models = [Customer, Contact, File, User, ContactType];

class Database {
    constructor() {
        this.connection = new Sequelize(config);
        this.init();
        this.associate();
    }

    init() {
        models.forEach(model => model.init(this.connection));
    }

    associate() {
        models.forEach(model => {
            if (model.associate) {
                model.associate(this.connection.models)
            }
        })
    }
}

export default new Database();