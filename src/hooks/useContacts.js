import { useState, useEffect } from "react";

const DEMO_CONTACTS = [
  {
    id: 1,
    name: "Lera Timoshenko",
    phone: "+380687775265",
    email: "lera@mail.com",
  },
  {
    id: 2,
    name: "Edwin Johnson",
    phone: "+380671234567",
    email: "edwin@mail.com",
  },
];

export function useContacts() {
  const [contacts, setContacts] = useState(() => {
    const stored = localStorage.getItem("phonebook_contacts");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed;
        } else {
          localStorage.setItem(
            "phonebook_contacts",
            JSON.stringify(DEMO_CONTACTS)
          );
          return DEMO_CONTACTS;
        }
      } catch {
        localStorage.setItem(
          "phonebook_contacts",
          JSON.stringify(DEMO_CONTACTS)
        );
        return DEMO_CONTACTS;
      }
    }
    localStorage.setItem("phonebook_contacts", JSON.stringify(DEMO_CONTACTS));
    return DEMO_CONTACTS;
  });

  useEffect(() => {
    localStorage.setItem("phonebook_contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (contact) => {
    const maxId = contacts.length ? Math.max(...contacts.map((c) => c.id)) : 0;
    setContacts([{ ...contact, id: maxId + 1 }, ...contacts]);
  };

  const updateContact = (updated) => {
    setContacts(contacts.map((c) => (c.id === updated.id ? updated : c)));
  };

  const deleteContact = (id) => {
    setContacts(contacts.filter((c) => c.id !== id));
  };

  return { contacts, addContact, updateContact, deleteContact };
}
