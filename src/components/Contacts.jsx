import React, { useState } from 'react';
import './Contacts.css';

const contactsData = [
  {
    no: 1,
    clientName: 'Shirley.H',
    companyName: 'Techsolutions Inc.',
    regionAddress: '23 Rajpur Road, Kolkata, West Bengal',
    email: 'johndoe1234@gmail.com',
    phone: '+91 98765 43210',
  },
  {
    no: 2,
    clientName: 'George.V',
    companyName: 'GlobalEats Restaurant Group',
    regionAddress: '45 Gandhi Nagar, Mumbai, Maharashtra',
    email: 'emilysmith5678@gmail.com',
    phone: '+91 87654 32109',
  },
  {
    no: 3,
    clientName: 'Robert.S',
    companyName: 'HealthCare Plus Medical Services',
    regionAddress: '12 Patel Street, New Delhi, Delhi',
    email: 'davidjones789@gmail.com',
    phone: '+91 76543 21098',
  },
  {
    no: 4,
    clientName: 'Emily.S',
    companyName: 'GreenEnergy Innovations',
    regionAddress: '78 Shivaji Nagar, Bangalore, Karnataka',
    email: 'sarahbrown123@gmail.com',
    phone: '+91 65432 10987',
  },
  {
    no: 5,
    clientName: 'Liam.H',
    companyName: 'Express Logistics Solutions',
    regionAddress: '56 Gandhi Chowk, Chennai, Tamil Nadu',
    email: 'alexanderwilson456@gmail.com',
    phone: '+91 54321 09876',
  },
  {
    no: 6,
    clientName: 'Sophia.L',
    companyName: 'BlueSky Airlines',
    regionAddress: '34 Gurgaon Avenue, Hyderabad, Telangana',
    email: 'lisajohnson890@gmail.com',
    phone: '+91 43210 98765',
  },
  {
    no: 7,
    clientName: 'Noah.K',
    companyName: 'SilverLineConstruction',
    regionAddress: '90 Varanasi Lane, Lucknow, Uttar Pradesh',
    email: 'matthewdavis123@gmail.com',
    phone: '+91 32109 87654',
  },
  {
    no: 8,
    clientName: 'Olivia.M',
    companyName: 'BrightFuture Education Services',
    regionAddress: '67 Jaipur Road, Ahmedabad, Gujarat',
    email: 'jessicawhite456@gmail.com',
    phone: '+91 21098 76543',
  },
  {
    no: 9,
    clientName: 'Ethan.T',
    companyName: 'MediaTech Communications',
    regionAddress: '32 Bhopal Street, Pune, Maharashtra',
    email: 'andrewjackson789@gmail.com',
    phone: '+91 10987 65432',
  },
  {
    no: 10,
    clientName: 'Ava.J',
    companyName: 'Starlight Hotels & Resorts',
    regionAddress: '88 Kochi Circle, Kochi, Kerala',
    email: 'oliviathomas123@gmail.com',
    phone: '+91 9876 54321',
  },
  {
    no: 11,
    clientName: 'Andrew.S',
    companyName: 'Elsiyan solutions',
    regionAddress: '11 Chandigarh Street, Chandigarh, Punjab',
    email: 'michaelroberts567@gmail.com',
    phone: '+91 98765 43210',
  },
];

function ContactsContent() {
  const [searchTerm, setSearchTerm] = useState('');
  const [clientType, setClientType] = useState('All');
  const [region, setRegion] = useState('All');
  const [companyName, setCompanyName] = useState('All');

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  const handleAddClient = () => {
    alert('Add Client button clicked');
  };

  const filteredContacts = contactsData.filter((contact) => {
    const matchesSearch =
      contact.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.regionAddress.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      contact.phone.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="content-container">
      <div className="header">
        <h1>Contacts</h1>
        <div className="profile-section">
          <input
            type="text"
            placeholder="Search for something"
            value={searchTerm}
            onChange={handleSearchChange}
            className="search-input"
          />
          
        </div>
      </div>

      <div className="filters-section">
        <div className="dropdowns">
          <select value={clientType} onChange={(e) => setClientType(e.target.value)}>
            <option>Client type: All</option>
          </select>
          <select value={region} onChange={(e) => setRegion(e.target.value)}>
            <option>Region: All</option>
          </select>
          <select value={companyName} onChange={(e) => setCompanyName(e.target.value)}>
            <option>Company name: All</option>
          </select>
        </div>
        <button className="add-client-btn" onClick={handleAddClient}>+ Add Client</button>
      </div>
      <div className="table-wrapper">
        <table className="contacts-table">
          <thead>
            <tr>
              <th>No.</th>
              <th>Client name</th>
              <th>Company name</th>
              <th>Region/Address</th>
              <th>E-mail</th>
              <th>Phone number</th>
            </tr>
          </thead>
          <tbody>
            {filteredContacts.map((contact) => (
              <tr key={contact.no}>
                <td>{contact.no}</td>
                <td>{contact.clientName}</td>
                <td>{contact.companyName}</td>
                <td>{contact.regionAddress}</td>
                <td>{contact.email}</td>
                <td>{contact.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ContactsContent;