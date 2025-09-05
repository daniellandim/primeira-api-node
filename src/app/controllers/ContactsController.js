import Contact from "../models/Contact";
import * as Yup from "yup";
import ContactFilter from "../filters/contactFilter";


class ContactsController {

    async index(request, response) {

        const filter = new ContactFilter(request.query).apply().build();

        const where = {
            customer_id: request.params.customerId,
            ...(filter.where || {})
        };

        const contacts = await Contact
            .query()
            .where(where)
            .with(['Customer'])
            .paginate(request);


        return response.json(contacts);

    }

    async show(request, response) {

        const contact = await Contact.query()
            .where({
                customer_id: request.params.customerId,
                id: request.params.id
            })
            .with(['Customer'])
            .first();

        if (!contact) {
            return response.status(404).json()
        }
        return response.json(contact);

    }

    async create(request, response) {
        const schema = Yup.object({
            name: Yup.string().required(),
            email: Yup.string().email().required(),
        });

        if (!(await schema.isValid(request.body))) {
            return response.status(400).json({error: 'Error on validate schema.'})
        }

        const contact = await Contact.create({
            customer_id: request.params.customerId,
            ...request.body
        });
        return response.status(201).json(contact);
    }

    async update(request, response) {
        const schema = Yup.object({
            name: Yup.string(),
            email: Yup.string().email(),
            status: Yup.string(),
        });

        if (!(await schema.isValid(request.body))) {
            return response.status(400).json({error: 'Error on validate schema.'})
        }
        const contact = await Contact.query()
            .where({
                customer_id: request.params.customerId,
                id: request.params.id
            })
            .first();

        if (!contact) {
            return response.status(404).json();
        }

        await contact.update({
            customer_id: request.params.customerId,
            ...request.body
        });
        return response.status(201).json(contact);
    }

    async destroy(request, response) {
        const contact = await Contact.query()
            .where({
                customer_id: request.params.customerId,
                id: request.params.id
            })
            .with(['Customer'])
            .first();

        if (!contact) {
            return response.status(404).json();
        }

        await contact.destroy();

        return response.json();
    }
}

export default new ContactsController();