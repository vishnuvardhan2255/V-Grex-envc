import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Bell, Mic, Settings, ShoppingBag, BarChart, MessageCircle, Calendar, Upload, Users } from "lucide-react";
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from "recharts";

export default function SellerDashboard() {
  const [language, setLanguage] = useState("English");
  const data = [
    { name: "Week 1", sales: 4000 },
    { name: "Week 2", sales: 3000 },
    { name: "Week 3", sales: 5000 },
    { name: "Week 4", sales: 7000 },
  ];

  return (
    <div className="flex h-screen bg-pink-50 text-gray-800 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-4 flex flex-col justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-pink-500 mb-8">Seller Dashboard</h1>
          <nav className="space-y-4">
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <BarChart size={20} /> Dashboard Overview
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <Upload size={20} /> Upload Products
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <Calendar size={20} /> Live Events
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <ShoppingBag size={20} /> Orders & Payments
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <Users size={20} /> Analytics & Reports
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <MessageCircle size={20} /> Messages / Chat
            </a>
            <a href="#" className="flex items-center gap-3 text-gray-600 hover:text-pink-500">
              <Settings size={20} /> Settings
            </a>
          </nav>
        </div>
        <div className="text-sm text-gray-500">© 2025 Seller Dashboard</div>
      </aside>

      {/* Main Panel */}
      <main className="flex-1 p-6 overflow-y-auto">
        {/* Header */}
        <header className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-medium">Welcome back, Seller!</h2>
            <p className="text-gray-500 text-sm">Manage your fashion & lifestyle store easily</p>
          </div>
          <div className="flex items-center gap-4">
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="border border-gray-300 rounded-lg p-1 text-sm"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Telugu</option>
              <option>Tamil</option>
            </select>
            <Bell className="text-gray-600 hover:text-pink-500 cursor-pointer" />
            <img
              src="https://i.pravatar.cc/40"
              alt="Profile"
              className="w-10 h-10 rounded-full border-2 border-pink-300"
            />
          </div>
        </header>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Card className="bg-white shadow-sm border border-pink-100">
            <CardContent className="p-4 text-center">
              <h3 className="text-sm text-gray-500">Total Sales</h3>
              <p className="text-2xl font-semibold text-pink-500">₹75,000</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm border border-pink-100">
            <CardContent className="p-4 text-center">
              <h3 className="text-sm text-gray-500">Total Clients</h3>
              <p className="text-2xl font-semibold text-pink-500">320</p>
            </CardContent>
          </Card>
          <Card className="bg-white shadow-sm border border-pink-100">
            <CardContent className="p-4 text-center">
              <h3 className="text-sm text-gray-500">Next Event</h3>
              <p className="text-2xl font-semibold text-pink-500">2d 14h</p>
            </CardContent>
          </Card>
        </div>

        {/* Upload Section */}
        <section className="bg-white shadow-md rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-medium mb-3 flex items-center gap-2 text-pink-500">
            <Upload size={20} /> Upload New Product
          </h3>
          <form className="grid gap-4 md:grid-cols-2">
            <input type="text" placeholder="Product Name" className="border border-gray-300 rounded-lg p-2" />
            <input type="text" placeholder="Category" className="border border-gray-300 rounded-lg p-2" />
            <input type="number" placeholder="Price" className="border border-gray-300 rounded-lg p-2" />
            <input type="file" className="border border-gray-300 rounded-lg p-2" />
          </form>
          <div className="flex items-center gap-3 mt-4">
            <Button className="bg-pink-500 hover:bg-pink-600 text-white">Upload Product</Button>
            <Button variant="outline" className="flex items-center gap-2 border-pink-300 text-pink-500">
              <Mic size={16} /> Voice Upload
            </Button>
          </div>
        </section>

        {/* Chart Section */}
        <section className="bg-white shadow-md rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-medium mb-3 text-pink-500">Weekly Sales Overview</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="sales" stroke="#ec4899" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </section>

        {/* Live Events Section */}
        <section className="bg-white shadow-md rounded-2xl p-6">
          <h3 className="text-lg font-medium mb-3 text-pink-500">Live Event Schedule</h3>
          <div className="border border-pink-100 rounded-lg p-4 text-center text-gray-500">
            📅 Your next fashion sale is on <b>Nov 10, 2025</b> at 5:00 PM
          </div>
        </section>
      </main>
    </div>
  );
}
