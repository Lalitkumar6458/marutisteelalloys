import { CitiesData } from '@/public/constantData';
import React from 'react'

const SupplierCities = ({ name }) => {
      const chunkedCities = [];

      // Split the listData into chunks of size 6
      for (let i = 0; i < CitiesData.listData.length; i += 6) {
        chunkedCities.push(CitiesData.listData.slice(i, i + 6));
      }
  return (
    <div className="mt-[40px] mb-[40px]">
      <div className="border-b border-slate-200 pb-3">
        <h3 className="text-[1.4rem] md:text-[1.7rem] font-display font-bold text-slate-900">
          Supplying {name} to Following Domestic Cities
        </h3>
      </div>

      <p className=" font-poppins text-[1.1rem] mt-8">{CitiesData.text(name)}</p>
      <div className=" overflow-auto">
        
        <table className="border-collapse border w-full mt-9">
          <thead>
            <tr>
              <th
                colSpan="6"
                className="py-2 bg-gray-600 text-white text-center"
              >
                City We Supply
              </th>
            </tr>
          </thead>
          <tbody>
            {chunkedCities.map((row, rowIndex) => (
              <tr
                key={rowIndex}
                className={rowIndex % 2 === 0 ? "bg-gray-100" : ""}
              >
                {row.map((city, columnIndex) => (
                  <td
                    key={columnIndex}
                    className="border p-2 font-poppins text-[1rem] font-medium"
                  >
                    {city}
                  </td>
                ))}
                {/* Fill the row with empty cells if needed */}
                {row.length < 6 &&
                  Array.from({ length: 6 - row.length }).map(
                    (_, emptyIndex) => (
                      <td
                        key={`empty-${emptyIndex}`}
                        className="border p-2 font-poppins"
                      ></td>
                    )
                  )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default SupplierCities