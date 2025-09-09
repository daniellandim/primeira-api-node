import * as Yup from "yup";
import Customer from "../models/Customer";
import CustomerFilter from "../filters/customerFilter";
import CustomerResource from "../resources/customerResource";


class CustomersController {
    async index(request, response) {
        const filter = new CustomerFilter(request.query).apply().build();

        const customers = await Customer
            .query()
            .where(filter.where)
            .with(['Contacts.ContactType'])
            .paginate(request);

        return response.json({
            data: CustomerResource.collection(customers.data)
                .only({
                    CustomerResource: ['name', 'Contacts'],
                    ContactResource: ['name', 'email', 'ContactType'],
                }),
            meta: customers.meta,
            links: customers.links,
        });
    }

    async show(request, response) {
        try {
            const customers = await Customer.findByPk(request.params.id);
            if (!customers) {
                return response.status(404).json()
            }
            return response.json(customers);
        } catch (err) {
            return response.status(500).json({error: 'Erro ao listar clientes'});
        }
    }

    async create(request, response) {
        const schema = Yup.object({
            name: Yup.string().required(),
            email: Yup.string().email().required(),
        });

        if (!(await schema.isValid(request.body))) {
            return response.status(400).json({error: 'Error on validate schema.'})
        }

        const customer = await Customer.create(request.body);
        return response.status(201).json(customer);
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
        const customer = await Customer.findByPk(request.params.id);

        if (!customer) {
            return response.status(404).json();
        }

        await customer.update(request.body);
        return response.status(201).json(customer);
    }

    async destroy(request, response) {
        const customer = await Customer.find(request.params.id);

        if (!customer) {
            return response.status(404).json();
        }

        await customer.destroy();

        return response.json();
    }
}

export default new CustomersController();