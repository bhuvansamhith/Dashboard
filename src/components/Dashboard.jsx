import React from 'react'
import { useState } from 'react';
import './Dashboard.css';
import ExpensePieChart from './Piechart.jsx';
import d1 from './images/d1.jpg';
import d2 from './images/d2.jpg';
import d3 from './images/d3.jpg';
import d4 from './images/d4.jpg';
import d5 from './images/d5.jpg';
import d6 from './images/d6.jpg';
import d7 from './images/d7.jpg';
import d8 from './images/d8.jpg';
import d9 from './images/d9.jpg';
import d10 from './images/d10.jpg';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

const Dashboard = () => {

  const data = [
  { name: 'Sat', Revenue: 2400, Expense: 1100 },
  { name: 'Sun', Revenue: 1700, Expense: 600 },
  { name: 'Mon', Revenue: 1600, Expense: 1400 },
  { name: 'Tue', Revenue: 2400, Expense: 1900 },
  { name: 'Wed', Revenue: 700, Expense: 1200 },
  { name: 'Thu', Revenue: 2000, Expense: 1200 },
  { name: 'Fri', Revenue: 2000, Expense: 1700 },
];

 const dueFeesData = [
  { id: 1, profilepic: d1, client: 'Shirley.H', company: 'Techsolutions Inc.', amount: '$50000' },
  { id: 2, profilepic: d2, client: 'George.V', company: 'GlobalEats Restaurant Group', amount: '$25000' },
  { id: 3, profilepic: d3, client: 'Robert.S', company: 'HealthCare Plus Medical Services', amount: '$7500' },
  { id: 4, profilepic: d4, client: 'Emily.S', company: 'GreenEnergy Innovations', amount: '$43500' },
  { id: 5, profilepic: d5, client: 'Liam.H', company: 'Express Logistics Solutions', amount: '$32000' },
  { id: 6, profilepic: d6, client: 'Sophia.L', company: 'BlueSky Airlines', amount: '$58000' },
  { id: 7, profilepic: d7, client: 'Noah.K', company: 'SilverLineConstruction', amount: '$12700' },
  { id: 8, profilepic: d8, client: 'Olivia.M', company: 'BrightFuture Education Services', amount: '$52400' },
  { id: 9, profilepic: d9, client: 'Ethan.T', company: 'MediaTech Communications', amount: '$28500' },
  { id: 10,profilepic: d10,  client: 'Ava.J', company: 'Starlight Hotels & Resorts', amount: '$42300' },
];

const individualDueFeesData = [
    { id: 1, profilepic: d1, client: 'John D', company: 'Freelance', amount: '$2000' },
    { id: 2, profilepic: d2, client: 'Anna K', company: 'Consultant', amount: '$5000' },
    { id: 3, profilepic: d3, client: 'Mark L', company: 'Private Client', amount: '$6500' },
  ];  

const eventsData = [
  { id: 1, event: 'Internal Training Workshop on New Accounting Standards', date: 'April 24, 2024' },
  { id: 2, event: 'Client Meeting for Year-End Audit Planning', date: 'May 2, 2024' },
  { id: 3, event: 'External Audit Committee Meeting', date: 'May 10, 2024' },
  { id: 4, event: 'Quality Assurance Review', date: 'May 15-17, 2024' },
  { id: 5, event: 'Continuing Professional Education (CPE) Seminar', date: 'June 5, 2024' },
  { id: 6, event: 'Client Fieldwork for Mid-Year Audit', date: 'June 18-24, 2024' },
  { id: 7, event: 'Audit Report Drafting and Review', date: 'July 3-7, 2024' },
  { id: 8, event: 'Client Presentation of Audit Findings', date: 'July 15, 2024' },
  { id: 9, event: 'Peer Review Meeting with External Audit Firm', date: 'August 2, 2024' },
  { id: 10, event: 'Annual Firm Retreat and Team Building', date: 'August 10, 2024' },
];


  const [activeType, setActiveType] = useState("Company");

  const databutton = activeType === "Company" ? dueFeesData : individualDueFeesData;

  return (
    <div className='dashboard-container'>

      <div className="dashboard-container1">
        <div className="block1">
          <h2>Total tasks</h2>
          <div className='sub-block1'>
              <h2>125</h2>
              <p>1.24%</p>
          </div>
        </div>

        <div className="block1">
          <h2>Tasks Allotted</h2>
          <div className='sub-block1'>
              <h2>112</h2>
              <p>-0.24%</p>
          </div>
        </div>

        <div className="block1">
          <h2>Tasks Completed</h2>
          <div className='sub-block1'>
              <h2>98</h2>
              <p id='nn1'>+0.91%</p>
          </div>
        </div>

        <div className="block1">
          <h2>Tasks Pending</h2>
          <div className='sub-block1'>
              <h2>14</h2>
              <p>+1.02%</p>
          </div>
        </div>
      </div>

      <div className="dashboard-container2">
        
        <div className="bargraph">
          <div className='subbar'>
                <div className="bargraph_title">

                  <h2>Weekly Activity</h2>
                  <div className="custom-legend">
                    <div className="legend-item">
                      <div className="legend-color revenue-color"></div>
                      <span>Revenue</span>
                    </div>
                    <div className="legend-item">
                      <div className="legend-color expense-color"></div>
                      <span>Expense</span>
                    </div>
                  </div>

                </div>

                <ResponsiveContainer width="100%" height={300}>   
                    
                    <BarChart
                        width={200}
                        data={data}
                        barGap={13} 
                        barCategoryGap={30}
                        margin={{ top: 10, right: 40, left: 0, bottom: 10 }}
                    >
                        <CartesianGrid horizontal={true} vertical={false} stroke="#e4e3e3ff" />
                        <XAxis dataKey="name" axisLine={{ stroke: 'transparent' }} tick={{ fill: '#555', fontSize: 12 }} tickLine={{ stroke: '#888' }}  />
                        <YAxis ticks={[0, 500, 1000, 1500, 2000, 2500]} axisLine={{ stroke: 'transparent' }} tick={{ fill: '#555', fontSize: 14 }} tickLine={{ stroke: '#888' }}  />
                        <Tooltip />
                        <Bar dataKey="Revenue" fill="#0540F2" barSize={12} radius={[30, 30, 30, 30]} />
                        <Bar dataKey="Expense" fill="#B2C4FB" barSize={12} radius={[30, 30, 30, 30]} />
                    </BarChart>
                </ResponsiveContainer>
          </div>
        </div>
        <div className="piechart">

          <ExpensePieChart></ExpensePieChart>

        </div>
      </div>
      <div className="dashboard-container3">

      <div className="tables-section">
        <div className="table-card">
          <div className="table-header">
            <h3>Due Fees</h3>
            <div className="tab-buttons">
              <button
            className={activeType === "Company" ? "active" : ""}
            onClick={() => setActiveType("Company")}
            >
            Company
          </button>
          <button
            className={activeType === "Individual" ? "active" : ""}
            onClick={() => setActiveType("Individual")}
          >
            Individual
          </button>
            </div>
          </div>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th></th>
                <th>Name of Client</th>
                <th>Name of Company/Firm</th>
                <th>Due Amount</th>
              </tr>
            </thead>
            <tbody>
              {databutton.map(({ id, profilepic, client, company, amount }) => (
                <tr key={id}>
                  <td>{id}</td>
                  <td><img src={profilepic} alt="bs" id='ppimg' /></td>
                  <td>{client}</td>
                  <td>{company}</td>
                  <td>{amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="table-card">
          <h3 className="table-header">Upcoming Events</h3>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Event</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {eventsData.map(({ id,event, date }, index) => (
                <tr key={index}>
                  <td>{id}</td>
                  <td>{event}</td>
                  <td>{date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      </div>
            

    </div>
  )
}

export default Dashboard