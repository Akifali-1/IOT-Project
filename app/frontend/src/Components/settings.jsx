import React from 'react';

const SettingsPage = ({ darkMode, setDarkMode }) => {
  return (
    <div className="dark:bg-[#081229] sm:mt-12 min-h-screen bg-gray-100 flex flex-col items-center py-8 px-4">
      <div className={`${darkMode ? 'bg-[#1b1e38] text-white border-gray-700' : 'bg-white text-gray-800 border-gray-200'} w-full max-w-4xl shadow-md rounded-lg p-6 border transition-colors duration-200`}>
        <h2 className={`text-2xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'} mb-6`}>Smart Home Settings</h2>

        {/* Wi-Fi Settings */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-3">Wi-Fi Configuration</h3>
          <div className="flex flex-col space-y-4">
            <input
              type="text"
              placeholder="Wi-Fi SSID"
              className="dark:bg-[#1b1e38] dark:text-white dark:placeholder-gray-500 dark:border-gray-600 w-full p-3 border rounded-lg bg-gray-50 border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
            />
            <input
              type="password"
              placeholder="Wi-Fi Password"
              className="dark:bg-[#1b1e38] dark:text-white dark:placeholder-gray-500 dark:border-gray-600 w-full p-3 border rounded-lg bg-gray-50 border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
            />
            <button className="dark:bg-[#355dff] dark:hover:bg-[#2a4dcc] bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors duration-200">
              Save Wi-Fi Settings
            </button>
          </div>
        </div>

        {/* Device Settings */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-3">Device Settings</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Device Name</label>
              <input
                type="text"
                placeholder="Living Room Light"
                className="dark:bg-[#1b1e38] dark:text-white dark:placeholder-gray-500 dark:border-gray-600 w-full p-3 border rounded-lg bg-gray-50 border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Status</label>
              <select
                className="dark:bg-[#1b1e38] dark:text-white dark:border-gray-600 w-full p-3 border rounded-lg bg-gray-50 border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400"
              >
                <option value="on" className="dark:bg-[#1b1e38] dark:text-white">On</option>
                <option value="off" className="dark:bg-[#1b1e38] dark:text-white">Off</option>
              </select>
            </div>
          </div>
        </div>

        {/* User Preferences */}
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-3">User Preferences</h3>
          <div className="flex flex-col space-y-4">
            <label className="flex items-center text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                className="mr-3 h-5 w-5 text-indigo-600 focus:ring-indigo-500 dark:bg-[#1b1e38] dark:border-gray-600 dark:checked:bg-indigo-600 dark:checked:border-indigo-600 border-gray-300 rounded"
              />
              Enable Notifications
            </label>
            <label className="flex items-center text-gray-700 dark:text-gray-300">
              <input
                type="checkbox"
                checked={darkMode}
                onChange={(e) => setDarkMode(e.target.checked)}
                className="mr-3 h-5 w-5 text-indigo-600 focus:ring-indigo-500 dark:bg-[#1b1e38] dark:border-gray-600 dark:checked:bg-indigo-600 dark:checked:border-indigo-600 border-gray-300 rounded"
              />
              Dark Mode
            </label>
          </div>
        </div>

        {/* General Settings */}
        <div>
          <h3 className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-3">General Settings</h3>
          <button className="dark:bg-red-700 dark:hover:bg-red-800 bg-red-600 text-white py-2 px-4 rounded-lg hover:bg-red-700 transition-colors duration-200">
            Reset to Factory Settings
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;