import React from "react";

const Subscription = () => {
  return (
    <div className="bg-black text-white py-12 px-6 flex justify-center">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
        {/* Free Plan */}
        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h2 className="text-xl font-bold">Free</h2>
          <p className="text-2xl font-semibold">₹0 / FREE</p>
          <button className="bg-gray-700 text-white px-4 py-2 mt-4 rounded">Get Started</button>
          <ul className="mt-4 text-sm space-y-2">
            <li>✔ Add only 3 projects</li>
            <li>✔ Basic Task Management</li>
            <li>✔ Project Collaboration</li>
            <li>✔ Basic Reporting</li>
            <li>✔ Email Notifications</li>
            <li>✔ Basic Access Control</li>
          </ul>
        </div>

        {/* Monthly Paid Plan */}
        <div className="bg-gray-800 p-6 rounded-xl text-center border-2 border-blue-500">
          <h2 className="text-xl font-bold">Monthly Paid Plan</h2>
          <p className="text-2xl font-semibold">₹799 / MONTHLY</p>
          <button className="bg-blue-500 text-white px-4 py-2 mt-4 rounded">Current Plan</button>
          <ul className="mt-4 text-sm space-y-2">
            <li>✔ Add unlimited projects</li>
            <li>✔ Access to live chat</li>
            <li>✔ Add unlimited team members</li>
            <li>✔ Advanced Reporting</li>
            <li>✔ Priority Support</li>
            <li>✔ Customization Options</li>
            <li>✔ Integration Support</li>
            <li>✔ Advanced Security</li>
            <li>✔ Training and Resources</li>
            <li>✔ Access Control</li>
            <li>✔ Custom Workflows</li>
          </ul>
        </div>

        {/* Annual Paid Plan */}
        <div className="bg-gray-900 p-6 rounded-xl text-center">
          <h2 className="text-xl font-bold">Annual Paid Plan</h2>
          <p className="text-2xl font-semibold">₹6711 / ANNUALLY</p>
          <p className="text-green-500">30% off</p>
          <button className="bg-gray-700 text-white px-4 py-2 mt-4 rounded">Get Started</button>
          <ul className="mt-4 text-sm space-y-2">
            <li>✔ Add unlimited projects</li>
            <li>✔ Access to live chat</li>
            <li>✔ Add unlimited team members</li>
            <li>✔ Advanced Reporting</li>
            <li>✔ Priority Support</li>
            <li>✔ Everything included in the monthly plan</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Subscription;
