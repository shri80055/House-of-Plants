import React, { useState } from 'react';
import { useOrders } from '../../context/OrderContext';
import { Search, ChevronDown, Package } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminOrders = () => {
  const { orders, updateOrderStatus } = useOrders();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredOrders = orders.filter(o => 
    o.id.toLowerCase().includes(searchTerm.toLowerCase()) || 
    o.customerEmail.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statuses = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];

  const handleStatusChange = (orderId, newStatus) => {
    updateOrderStatus(orderId, newStatus);
    toast.success(`Order ${orderId} updated to ${newStatus}`);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h2 className="text-xl font-heading font-bold text-forest-900 flex items-center">
          <Package size={24} className="mr-2 text-sage" /> Orders Management
        </h2>
        
        <div className="relative w-full md:w-64">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-forest-400" />
          <input 
            type="text" 
            placeholder="Search by ID or Email..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-offwhite border border-forest-100 rounded-lg focus:outline-none focus:ring-2 focus:ring-sage text-sm"
          />
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-forest-100 text-forest-500 text-sm">
              <th className="pb-3 font-medium">Order ID / Date</th>
              <th className="pb-3 font-medium">Customer</th>
              <th className="pb-3 font-medium">Total</th>
              <th className="pb-3 font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.length === 0 ? (
              <tr>
                <td colSpan="4" className="py-8 text-center text-forest-500">No orders found.</td>
              </tr>
            ) : (
              filteredOrders.map(order => (
                <tr key={order.id} className="border-b border-forest-50 hover:bg-forest-50/50 transition-colors">
                  <td className="py-4">
                    <div className="font-medium text-forest-900 mb-1">{order.id}</div>
                    <div className="text-xs text-forest-500">{new Date(order.date).toLocaleString()}</div>
                  </td>
                  <td className="py-4 text-forest-700">
                    <div className="text-sm">{order.customerEmail}</div>
                    <div className="text-xs text-forest-400">{order.items.length} items</div>
                  </td>
                  <td className="py-4 font-medium text-forest-900">${order.total.toFixed(2)}</td>
                  <td className="py-4">
                    <div className="relative inline-block w-36">
                      <select 
                        value={order.status}
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        className={`w-full appearance-none px-3 py-1.5 pr-8 rounded-lg text-sm font-medium border focus:outline-none cursor-pointer ${
                          order.status === 'Delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                          order.status === 'Shipped' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                          order.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                          'bg-yellow-50 text-yellow-700 border-yellow-200'
                        }`}
                      >
                        {statuses.map(status => (
                          <option key={status} value={status}>{status}</option>
                        ))}
                      </select>
                      <ChevronDown size={14} className="absolute right-2 top-1/2 -translate-y-1/2 text-forest-400 pointer-events-none" />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminOrders;
