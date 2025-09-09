import AbstractResource from './AbstractResource.js';
import ContactTypeResource from './contactTypeResource.js';

class ContactResource extends AbstractResource {
    fields() {
        return {
            id: () => this.resource.id,
            name: () => this.resource.name,
            email: () => this.resource.email,
            status: () => this.resource.status,
            ContactType: () =>
                this.when(
                    !!this.resource.ContactType,
                    ContactTypeResource.make(this.resource.ContactType)),
        };
    }
}

export default ContactResource;
