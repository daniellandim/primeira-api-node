class CustomerResource {
    static toArray(customer, { withContacts = false } = {}) {
        const base = {
            id: customer.id,
            name: customer.name,
            email: customer.email,
            status: customer.status,
            createdAt: customer.createdAt,
            updatedAt: customer.updatedAt,
        };

        if (withContacts && customer.Contacts) {
            base.contacts = customer.Contacts.map((contact) => ({
                id: contact.id,
                name: contact.name,
                email: contact.email,
                status: contact.status,
                createdAt: contact.createdAt,
                updatedAt: contact.updatedAt,
            }));
        }

        return base;
    }

    static collection(customers, options = {}) {
        return customers.map((c) => this.toArray(c, options));
    }
}

export default CustomerResource;
