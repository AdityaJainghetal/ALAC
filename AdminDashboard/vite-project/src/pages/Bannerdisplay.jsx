import React, { useEffect, useState } from 'react';
import axios from 'axios';
import DataTable from 'react-data-table-component';

const Bannerdisplay = () => {
  const [banners, setBanners] = useState([]);
  const api = 'http://localhost:8000/banner/alldisplay';

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const response = await axios.get(api);
        setBanners(response.data);
      } catch (error) {
        console.error('Error fetching banners:', error);
      }
    };

    fetchBanners();
  }, []);

  // Define columns for the data table
  const columns = [
    {
      name: 'Images',
      selector: row => row.images,
      cell: row => (
        <div className="flex gap-2 flex-wrap">
          {row.images.map((img, index) => (
            <img
              key={index}
              src={img}
              alt={`Banner ${index}`}
              className="w-20 h-12 object-cover rounded"
            />
          ))}
        </div>
      ),
      sortable: false,
    },
    {
      name: 'URL',
      selector: row => row.URL,
      cell: row => (
        row.URL ? (
          <a
            href={row.URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 hover:underline"
          >
            {row.URL}
          </a>
        ) : 'N/A'
      ),
      sortable: true,
    },
  ];

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">Banner Display</h1>
      <DataTable
        columns={columns}
        data={banners}
        pagination
        highlightOnHover
        responsive
        striped
        customStyles={{
          headCells: {
            style: {
              fontWeight: 'bold',
              fontSize: '16px',
            },
          },
        }}
      />
    </div>
  );
};

export default Bannerdisplay;
