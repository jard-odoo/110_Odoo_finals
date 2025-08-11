import React from 'react';
import './TopCard.styles.scss';

const TopCard = ({ Title, DataItemList = [] }) => {
  return (
    <div className='Top-card-title'>
      <h3>{Title}</h3>
      <table>
        <thead>
          <tr>
            <th>Data</th>
          </tr>
        </thead>
        <tbody>
          {DataItemList.map((data, index) => (
            <tr key={index}>
              <td>{data}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TopCard;