// import React from 'react';
// import './TopCard.styles.scss';

// const TopCard = ({ Title, DataItemList = [] }) => {
//   return (
//     <div className='Top-card-title'>
//       <h3>{Title}</h3>
//       <table>
//         <thead>
//           <tr>
//             <th>Data</th>
//           </tr>
//         </thead>
//         <tbody>
//           {DataItemList.map((data, index) => (
//             <tr key={index}>
//               <td>{data}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default TopCard;


import React, { useEffect, useState } from "react";
import DataTables from "../dataTable/dataTable";

const TopCard = () => {
  const [apiData, setApiData] = useState(null);

  useEffect(() => {
    // Simulating API call
    const response = {
      success: true,
      data: {
        topProductcategories: [
          { category: "apliance", name: null, ordered: "3" }
        ],
        topProducts: [
          { category: "apliance", name: null, ordered: "3" }
        ],
        topCustomers: [
          { category: "apliance", name: null, ordered: "3" }
        ]
      }
    };
    setApiData(response.data);
  }, []);

  return (
    <div>
      <h1>Reports</h1>
      <DataTables data={apiData} />
    </div>
  );
};

export default TopCard;
