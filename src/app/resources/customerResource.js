import AbstractResource from './AbstractResource.js';
import ContactResource from './ContactResource.js';

class CustomerResource extends AbstractResource {
    fields() {
        return {
            id: () => this.resource.id,
            name: () => this.resource.name,
            email: () => this.resource.email,
            status: () => this.resource.status,
            createdAt: () => this.resource.createdAt,
            updatedAt: () => this.resource.updatedAt,
            Contacts: () =>
                this.collectionWhen(
                    this.resource.Contacts && this.resource.Contacts.length,
                    this.resource.Contacts,
                    ContactResource
                ),
        };
    }
}

export default CustomerResource;
