import React from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { TrendingUp, Users, ShoppingBag, DollarSign, Leaf } from 'lucide-react';
import { usePlants } from '../../context/PlantContext';

const data = [
  { name: 'Mon', revenue: 4000, orders: 24 },
  { name: 'Tue', revenue: 3000, orders: 18 },
  { name: 'Wed', revenue: 2000, orders: 12 },
  { name: 'Thu', revenue: 2780, orders: 20 },
  { name: 'Fri', revenue: 1890, orders: 11 },
  { name: 'Sat', revenue: 2390, orders: 15 },
  { name: 'Sun', revenue: 3490, orders: 22 },
];

const StatCard = ({ title, value, icon, trend }) => (
  <div className="bg-white p-6 rounded-2xl border border-forest-50 shadow-sm flex items-center justify-between">
    <div>
      <p className="text-forest-500 text-sm font-medium mb-1">{title}</p>
      <h3 className="text-2xl font-bold text-forest-900">{value}</h3>
      <p className="text-sage text-sm font-medium mt-2 flex items-center">
        <TrendingUp size={14} className="mr-1" /> {trend}
      </p>
    </div>
    <div className="w-12 h-12 bg-forest-50 rounded-xl flex items-center justify-center text-forest-700">
      {icon}
    </div>
  </div>
);

const DashboardOverview = () => {
  const { plants } = usePlants();

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-xl font-heading font-bold text-forest-900">Dashboard Overview</h2>
        <div className="text-sm text-forest-500">Last 7 days</div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Revenue" value="$19,550" trend="+12.5%" icon={<DollarSign size={24} />} />
        <StatCard title="Orders" value="122" trend="+5.2%" icon={<ShoppingBag size={24} />} />
        <StatCard title="Active Customers" value="892" trend="+18.1%" icon={<Users size={24} />} />
        <StatCard title="Inventory Count" value={plants.length.toString()} trend="Total Plants" icon={<Leaf size={24} />} />
      </div>

      <div className="bg-white p-6 rounded-2xl border border-forest-50 shadow-sm mb-8">
        <h3 className="text-lg font-heading font-bold text-forest-900 mb-6">Revenue Over Time</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#16a34a" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#16a34a" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#9ca3af" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}
                itemStyle={{ color: '#064e3b', fontWeight: 'bold' }}
              />
              <Area type="monotone" dataKey="revenue" stroke="#16a34a" strokeWidth={3} fillOpacity={1} fill="url(#colorRevenue)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl border border-forest-50 shadow-sm">
          <h3 className="text-lg font-heading font-bold text-forest-900 mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="flex justify-between items-center p-4 hover:bg-forest-50 rounded-xl transition-colors">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 bg-sage-light/30 rounded-full flex items-center justify-center text-sage-dark font-medium">
                    #{1000 + i}
                  </div>
                  <div>
                    <p className="font-medium text-forest-900">Customer {i}</p>
                    <p className="text-sm text-forest-500">2 items</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-medium text-forest-900">${(Math.random() * 100 + 50).toFixed(2)}</p>
                  <p className="text-sm text-sage">Completed</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-forest-50 shadow-sm">
          <h3 className="text-lg font-heading font-bold text-forest-900 mb-6">Low Stock Alerts</h3>
          <div className="space-y-4">
            {plants.slice(0, 3).map((plant) => (
              <div key={plant.id} className="flex justify-between items-center p-4 border border-red-100 bg-red-50/50 rounded-xl">
                <div className="flex items-center space-x-4">
                  <img src={plant.image} alt={plant.name} className="w-10 h-10 rounded-lg object-cover" />
                  <div>
                    <p className="font-medium text-forest-900">{plant.name}</p>
                    <p className="text-sm text-red-500">Only {Math.floor(Math.random() * 5) + 1} left in stock</p>
                  </div>
                </div>
                <button className="text-sm font-medium text-forest-900 bg-white px-3 py-1 rounded-lg border border-forest-100 hover:bg-forest-50">
                  Restock
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardOverview;
