import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Line, AreaChart, Area
} from 'recharts';

import './Clients.css';

const retentionData = [
  { month: 'Oct', lost: -6, gained: 10, avg: 2 },
  { month: 'Nov', lost: -4, gained: 5, avg: 0.5 },
  { month: 'Dec', lost: -5, gained: 10, avg: 2.5 },
  { month: 'Jan', lost: -5, gained: 10, avg: 2 },
  { month: 'Feb', lost: -5, gained: 9, avg: 1 },
  { month: 'Mar', lost: -4, gained: 10, avg: 3 },
];

const satisfactionData = [
  { month: 'Oct', percent: 50 },
  { month: 'Nov', percent: 95 },
  { month: 'Dec', percent: 90 },
  { month: 'Jan', percent: 60 },
  { month: 'Feb', percent: 100 },
  { month: 'Mar', percent: 95 },
];

const availableArticles = [
  { no: 1, name: 'Sophia.L',Rating: 4.7  },
  { no: 2, name: 'Noah.K',Rating: 4.7 },
  { no: 3, name: 'Olivia.M',Rating: 4.7  },
  { no: 4, name: 'Ethan.T', Rating: 4.7 },
  { no: 5, name: 'Ava.J', Rating: 4.7  }
];

const ClientsGraphs = () => (
  <div className='client-container1' style={{ width: "100%", display: "flex", flexDirection: "column" }}>
    <div style={{
      background: "#f6f7fe", padding: 24, borderRadius: 18, boxShadow: "0 3px 13px #dae0f355"
    }}>
      <div style={{ fontWeight: 700, marginBottom: 1, fontSize: 18 }}>Client Retention</div>
      <ResponsiveContainer width="100%" height={260}>
        <BarChart data={retentionData}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="month" />
          <YAxis domain={[-10, 10]} />
          <Tooltip />
          <Legend iconType="rect" />
          <Bar dataKey="lost" name="Lost Clients" fill="blue" barSize={20}  stackId="b"/>
          <Bar dataKey="gained" name="New Clients" fill="#b8d4ff" barSize={20} stackId="a"/>
          <Line
            type="monotone"
            dataKey="avg"
            stroke="#8e99a8"
            strokeDasharray="5 5"
            name="Average Retention"
            dot={false}
            strokeWidth={2}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
    <div className='clients-container2'>
      <div className='subclient1'>
        <div className='ss1' style={{ display: "flex", gap: 4, marginTop: 15,height:'50vh'}}>
      <div style={{
        background: "#f6f7fe",
        padding: 24,
        borderRadius: 18,
        flex: 2, minWidth: 0,
        boxShadow: "0 3px 13px #dae0f355"
      }}>
        <div style={{ fontWeight: 700, marginBottom: 8, fontSize: 16 }}>Clients satisfaction level</div>
        <ResponsiveContainer width="100%" >
          <AreaChart data={satisfactionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" height={20} />
            <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} unit="%" />
            <Tooltip />
            <Area
              type="monotone"
              dataKey="percent"
              stroke="#105bcdff"
              fill="#3961c6ff"
              fillOpacity={0.7}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
    <div className="subclient2">
                  <div className="clients-rating">
                      <h3>Client rating</h3>
                      <table>
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>Name</th>
                            <th>Rating</th>
                          </tr>
                        </thead>
                        <tbody>
                          {availableArticles.map((article) => (
                            <tr key={article.no}>
                              <td>{article.no}</td>
                              <td>{article.name}</td>
                              <td>{article.Rating}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                  </div>
    </div>
      </div>
    
    </div>
  </div>
);

export default ClientsGraphs;
