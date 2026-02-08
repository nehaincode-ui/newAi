import React from 'react';

export interface BomItem {
  component: string;
  description: string;
  quantity: number | string;
}

export default function BomTable({ data }: { data: BomItem[] }): JSX.Element {
  if (!data || data.length === 0) {
    return <p>No items in BOM.</p>;
  }

  return (
    <div className="bom-table-wrapper">
      <table className="bom-table">
        <thead>
          <tr>
            <th>Component</th>
            <th>Description</th>
            <th>Quantity</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, idx) => (
            <tr key={idx}>
              <td>{item.component}</td>
              <td>{item.description}</td>
              <td>{item.quantity}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
