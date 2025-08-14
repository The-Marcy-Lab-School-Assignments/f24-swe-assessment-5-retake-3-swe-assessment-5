class Phone {
  constructor(phoneNumber, contacts = []) {
    this.phoneNumber = phoneNumber;
    this.contacts = contacts;
  }
  makeCall(contactNameOrObject) {
    let contact;
    if (typeof contactNameOrObject === "string") {
      // First check if it's a contact name
      contact = this.contacts.find((c) => c.name === contactNameOrObject);
      if (!contact) {
        // If not a name, check if it's a phone number that matches a contact
        if (/^\d{10}$/.test(contactNameOrObject)) {
          contact = this.contacts.find((c) => c.phoneNumber === contactNameOrObject);
          if (!contact) {
            return `Calling ${contactNameOrObject}...`;
          }
        } else {
          return "Invalid";
        }
      }
    } else {
      contact = contactNameOrObject;
    }

    if (!contact || !contact.phoneNumber || contact.phoneNumber.length !== 10) {
      return "Invalid";
    }
    return contact.name
      ? `Calling ${contact.name}...`
      : `Calling ${contact.phoneNumber}...`;
  }

  removeContact(contactNameOrObject) {
    const contactName =
      typeof contactNameOrObject === "string"
        ? contactNameOrObject
        : contactNameOrObject.name;

    const index = this.contacts.findIndex((cont) => cont.name === contactName);
    if (index === -1) {
      return "Contact not found.";
    }
    const removeContact = this.contacts.splice(index, 1)[0];
    return `${removeContact.name} removed.`;
  }
  addContact(contact) {
    if (
      contact.name === undefined ||
      contact.phoneNumber === undefined ||
      contact.phoneNumber.length !== 10
    ) {
      return "Invalid";
    }

    this.contacts.push(contact);
    return `${contact.name} added.`;
  }
}

class AppleIPhone extends Phone {
  constructor(phoneNumber, model) {
    super(phoneNumber, []);
    this.model = model;
  }
  sendIMessage(contact, message) {
    if (contact instanceof AppleIPhone) {
      return `Message: ${message} - sent from ${this.model}`;
    } else {
      return 'Message could not be sent.';
    }
  }
}

module.exports = {
  Phone,
  AppleIPhone,
};
