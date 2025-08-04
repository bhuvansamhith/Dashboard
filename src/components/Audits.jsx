import React from 'react'

import './Audits.css';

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

const Audits = () => {

  const auditdata = [
  { name: 'Oct', financial: 34, internal: 28,external: 13, compliance: 7, it: 17, forensic: 5,performance: 11 },
  { name: 'Nov',financial: 8, internal: 24,external: 11, compliance: 25, it: 14, forensic: 3,performance: 7},
  { name: 'Dec', financial: 23, internal: 17,external: 10, compliance: 13, it: 14, forensic: 32,performance: 5},
  { name: 'Jan', financial: 12, internal: 24,external: 18, compliance: 29, it: 19, forensic: 6,performance: 12},
  { name: 'Feb',financial: 8, internal: 15,external: 12, compliance: 17, it: 23, forensic: 34,performance: 9},
  { name: 'Mar', financial: 15, internal: 18,external: 12, compliance: 6, it: 11, forensic: 3,performance: 8},
];

  return (
    <div className='audits-container'>

                  <div className='audit-barchart1'>
                        <ResponsiveContainer width="100%" height={300}>   
                            
                            <BarChart
                                width={200}
                                data={auditdata}
                                margin={{ top: 20, right: 5, left: -35, bottom: 10 }}
                            >
                                <CartesianGrid horizontal={true} vertical={false} />
                                <XAxis dataKey="name" axisLine={{ stroke: 'black' }} tick={{ fill: '#555', fontSize: 12 }} tickLine={{ stroke: 'black' }}  />
                                <YAxis ticks={[0, 10, 20, 30, 40]} axisLine={{ stroke: 'black' }} tick={{ fill: '#555', fontSize: 14 }} tickLine={{ stroke: 'black' }}  />
                                <Tooltip />
                                <Bar dataKey="financial" fill="#0540F2" barSize={10} />
                                <Bar dataKey="internal" fill="#97aae2ff" barSize={10}  />
                                <Bar dataKey="external" fill="#556badff" barSize={10}  />
                                <Bar dataKey="compliance" fill="#9aaee9ff" barSize={10}  />
                                <Bar dataKey="it" fill="#173081ff" barSize={10}  />
                                <Bar dataKey="forensic" fill="#cbd5f4ff" barSize={10}  />
                                <Bar dataKey="performance" fill="#8295ceff" barSize={10}  />
                            </BarChart>
                        </ResponsiveContainer>

                        <div className="audit-details">
                          <div className="audit-legend">
                            <div className="legend-item">
                              <div className="legend-color revenue-color"></div>
                              <span>Financial audit</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color expense-color"></div>
                              <span>Internal audit</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color revenue-color"></div>
                              <span>External audit</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color expense-color"></div>
                              <span>Compliance audit</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color revenue-color"></div>
                              <span>IT audit</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color expense-color"></div>
                              <span>Forensic audit</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color expense-color"></div>
                              <span>Performance audit</span>
                            </div>
                          </div>
        
                        </div>
                  </div>

                  <div className="audit-barchart2">
                      
                      <div className="total-audit">
                        <h2>Total Audits</h2>
                        <div className='bigbox'>
                          <div className="total-audit1">
                            <div className="subtotal-audit1">
                              <h1  className='Completedcolor' >46</h1>
                              <p>Completed</p>
                            </div>
                            <div className="subtotal-audit1">
                              <h1 className='Inprogresscolor' >14</h1>
                              <p>In progress</p>
                            </div>
                            <div className="subtotal-audit1">
                              <h1 className='Pendingcolor' >11</h1>
                              <p>Pending</p>
                            </div>
                          </div>
                          <div className="subtotal-audit2">
                            <div className="legend-item">
                              <div className="legend-color Completed-color"></div>
                              <span>Completed</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color Inprogress-color"></div>
                              <span>In progress</span>
                            </div>
                            <div className="legend-item">
                              <div className="legend-color Pending-color"></div>
                              <span>Pending</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="internal-audit">
                        <h2>internal Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >16</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >05</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >04</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>

                  </div>

                  <div className="audit-barchart3">

                      <div className="internal-audit">
                        <h2>Financial Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >12</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >03</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >02</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>

                      <div className="internal-audit">
                        <h2>External Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >08</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >02</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >01</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>

                      <div className="internal-audit">
                        <h2>Compliance Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >02</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >01</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >02</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>                      


                  </div>

                  <div className="audit-barchart3">

                      <div className="internal-audit">
                        <h2>IT Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >04</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >01</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >00</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>

                      <div className="internal-audit">
                        <h2>Forensic Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >03</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >02</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >02</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>

                      <div className="internal-audit">
                        <h2>Performance Audits</h2>
                        <div className="internal-audit1">
                          <div className="subinternal-audit1">
                            <h1 className='Completedcolor' >01</h1>
                            <p>Completed</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Inprogresscolor' >00</h1>
                            <p>In progress</p>
                          </div>
                          <div className="subinternal-audit1">
                            <h1 className='Pendingcolor' >00</h1>
                            <p>Pending</p>
                          </div>
                        </div>
                      </div>                      


                  </div>


    </div>
  )
}

export default Audits