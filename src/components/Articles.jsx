import React from 'react';
import './Articles.css';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

import menu3 from './images/menu3.png'
import plus from './images/plus.png'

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
import Workpiechart from './Workpiechart.jsx';

const mainTableData = [
  {
    no: 1,
    name: 'Emily B',
    image: d1,
    task: 'Prepare and organize documents from ABC Manufacturing for auditor review.',
    deadline: '2024-06-16',
    pastTask: 'Reviewed financial documentation for accuracy and compliance with regulations at Acme Industries.'
  },
  {
    no: 2,
    name: 'John S.',
    image: d2,
    task: 'Compile and format data from XYZ Corporation as requested.',
    deadline: '2024-05-26',
    pastTask: 'Conducted testing of internal controls and documented findings for Beta Corporation.'
  },
  {
    no: 3,
    name: 'Michael J.',
    image: d3,
    task: 'Explain POR Consulting’s processes to auditors.',
    deadline: '2024-06-02',
    pastTask: 'Assisted in the preparation of audit workpapers and reports for Gamma Enterprises.'
  },
  {
    no: 4,
    name: 'Sarah W',
    image: d4,
    task: 'Assist in testing internal controls at LMN Enterprises.',
    deadline: '2024-05-12',
    pastTask: 'Analyzed financial data and identified discrepancies or irregularities at Delta Manufacturing.'
  },
  {
    no: 5,
    name: 'Christopher L.',
    image: d5,
    task: 'Select samples for audit testing at DEF Financial Services.',
    deadline: '2024-06-09',
    pastTask: 'Participated in interviews with client personnel at Epsilon Consulting to gather information and clarify procedures.'
  },
  {
    no: 6,
    name: 'Jessica M.',
    image: d6,
    task: 'Reconcile financial records for accuracy at GHI Retail.',
    deadline: '2024-05-19',
    pastTask: 'Completed assigned audit procedures within specified timeframes for Zeta Pharmaceuticals.'
  },
  {
    no: 7,
    name: 'David T.',
    image: d7,
    task: 'Provide analytical support for financial analysis at JKL Healthcare.',
    deadline: '2024-05-05',
    pastTask: 'Communicated audit findings to management and provided recommendations for improvement at Omega Financial.'
  },
  {
    no: 8,
    name: 'Ashley G.',
    image: d8,
    task: 'Respond promptly to auditor inquiries regarding MNO Logistics.',
    deadline: '2024-06-23',
    pastTask: 'Assisted in the development and implementation of audit programs and procedures for Sigma Technologies.'
  },
];

const availableArticles = [
  { no: 1,image: d1, name: 'Sophia.L', email: 'matthewdavis123@gmail.com' },
  { no: 2,image: d2, name: 'Noah.K', email: 'jessicawhite456@gmail.com' },
  { no: 3,image: d3, name: 'Olivia.M', email: 'andrewjackson789@gmail.com' },
  { no: 4,image: d4, name: 'Ethan.T', email: 'oliviathomas1234@gmail.com' },
  { no: 5,image: d5, name: 'Ava.J', email: 'michaelroberts567@gmail.com' },
];



const Articles = () => {
  const today = new Date();

  return (
    <div className='qq'>

      <div className="articles-page">
      <div className="main-table">
        <div className="table-header">
            <div className='div1'>
              <p>Name</p>
              <input type="text" />
            </div>
            <div className='div2'>
              <select name="" id="">
                <option value="">Experiance:All</option>
                <option value="">1</option>
                <option value="">2</option>
                <option value="">3</option>
                <option value="">4</option>
              </select>
            </div>
            <div className='div3'> 
              <select name="" id="">
                <option value="">Task All</option>
                <option value="">1</option>
                <option value="">2</option>
                <option value="">3</option>
                <option value="">4</option>
              </select>
            </div>
            <div className='div4'>
              <p>Deadline date:</p>
              <input type="text" />
            </div>
            <div className='div5'>
              <img src={menu3} alt="" />
            </div>
            <div className='div6'>
              <img src={plus} alt="" />
            </div>
            
        </div>
        <div className="table-scroll-container">
          <table className="data-table">
            <thead>
              <tr>
                <th>No</th>
                <th></th>
                <th>Name</th>
                <th>Task assigned</th>
                <th>Deadline Date</th>
                <th>Past Tasks</th>
              </tr>
            </thead>
            <tbody>
              {mainTableData.map(({ no, name, image, task,deadline,pastTask }) => (
                <tr key={no}>
                  <td>{no}</td>
                  <td><img src={image} alt="bs" id='ppimg' /></td>
                  <td >{name}</td>
                  <td className='task-cell'>{task}</td>
                  <td>{deadline}</td>
                  <td className='task-cell'>{pastTask}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

              <div className='artical-container2'>

              <div className='articalcon1'>

                  <div className="bottom-section">
                    <div className="available-articles">
                      <h3>Available Articles</h3>
                      <table>
                        <thead>
                          <tr>
                            <th>No.</th>
                            <th>Name</th>
                            <th>Email</th>
                          </tr>
                        </thead>
                        <tbody>
                          {availableArticles.map((article) => (
                            <tr key={article.no}>
                              <td>{article.no}</td>
                              <td>{article.name}</td>
                              <td>{article.email}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                      <div className='bottom-section2' >
                        <Workpiechart></Workpiechart>
                      </div>
                          

                  </div>
                  
                
              </div>

    </div>

    </div>

    
              
    </div>
  );
};


export default Articles;
