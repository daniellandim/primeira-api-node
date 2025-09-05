import * as Yup from "yup";
import User from "../models/User";
import UserFilter from "../filters/userFilter";
import WelcomeEmailJob from "../../app/jobs/WelcomeEmailJob";
import Queue from "../../lib/Queue";

class UsersController {
    async index(request, response) {

        const filter = new UserFilter(request.query).apply().build();

        const users = await User
            .query()
            .where(filter.where)
            .orderBy('id', 'ASC')
            .first();

        return response.json(users);

    }

    async show(request, response) {

        const user = await User.findByPk(request.params.id);
        if (!user) {
            return response.status(404).json()
        }
        const {id, name, email, createdAt, updatedAt} = user;

        return response.json({id, name, email, createdAt, updatedAt});

    }

    async create(request, response) {
        const schema = Yup.object({
                    name: Yup.string().required(),
                    email: Yup.string().email().required(),
                    password: Yup.string().required().min(8),
                    password_confirmation: Yup.string().when(
                        'password',
                        (password, field) =>
                            password ? field.required().oneOf([Yup.ref('password')]) : field
                    ),
                }
            )
        ;

        if (!(await schema.isValid(request.body))) {
            return response.status(400).json({error: 'Error on validate schema.'})
        }

        const {id, name, email} = await User.create(request.body);

        await Queue.add(WelcomeEmailJob.key, {name, email});

        return response.status(201).json({id, name, email});
    }

    async update(request, response) {
        const schema = Yup.object({
            name: Yup.string().notRequired(),
            email: Yup.string().email().notRequired(),
            oldPassword: Yup.string().min(8).notRequired(),
            password: Yup.string()
                .min(8)
                .when("oldPassword", {
                    is: (val) => !!val,
                    then: (schema) => schema.required(),
                    otherwise: (schema) => schema.notRequired(),
                }),

            password_confirmation: Yup.string().when("password", {
                is: (val) => !!val,
                then: (schema) => schema.required().oneOf([Yup.ref("password")]),
                otherwise: (schema) => schema.notRequired(),
            }),
        });

        try {
            await schema.validate(request.body, {abortEarly: false});
        } catch (err) {
            console.log(err.errors);
            return response.status(400).json({errors: err.errors});
        }

        if (!(await schema.isValid(request.body))) {
            return response.status(400).json({error: 'Error on validate schema.'})
        }

        const user = await User.find(request.params.id);

        if (!user) {
            return response.status(404).json();
        }

        const {oldPassword} = request.body;
        if (oldPassword && !(await user.checkPassword(oldPassword))) {
            return response.status(401).json({error: 'Password does not match.'});
        }

        const {id, name, email, fileId} = await user.update(request.body);
        return response.status(201).json({id, name, email, fileId});
    }

    async destroy(request, response) {
        const user = await User.find(request.params.id);
        if (!user) {
            return response.status(404).json();
        }
        await user.destroy();
        return response.json();
    }
}

export default new UsersController();