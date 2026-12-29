import React, { useState } from 'react';
import './BillPage.css';
import { CiDollar } from "react-icons/ci";
import { SlEnergy } from "react-icons/sl";
import { RiBillLine } from "react-icons/ri";
import { MdDeleteOutline } from "react-icons/md";
import { FaCheckCircle } from "react-icons/fa";

const BillPage = ({ darkMode }) => {
    const [totalUsage, setTotalUsage] = useState(0);
    const [bill, setBill] = useState(0);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');
    const [dataFetched, setDataFetched] = useState(false);

    const ratePerHour = 5;

    const fetchUsageData = async () => {
        setLoading(true);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/devices/calculateUsage`);

            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.message || 'Failed to fetch usage data.');
                return;
            }

            const data = await response.json();

            const usage = parseFloat(data.totalDuration) || 0;
            const calculatedBill = usage * ratePerHour;

            setTotalUsage(usage.toFixed(2));
            setBill(calculatedBill.toFixed(2));
            setDataFetched(true);
        } catch (err) {
            console.error('Fetch Error:', err.message);
            setError('An error occurred while fetching the usage data.');
        } finally {
            setLoading(false);
        }
    };

    const clearUsageData = async () => {
        setLoading(true);
        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/devices/clearUsage`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                const errorData = await response.json();
                setError(errorData.message || 'Failed to clear usage data.');
                return;
            }

            setTotalUsage(0);
            setBill(0);
            setSuccessMessage('All usage data cleared successfully.');
            setDataFetched(false);
            
            setTimeout(() => setSuccessMessage(''), 3000);
        } catch (err) {
            console.error('Clear Error:', err.message);
            setError('An error occurred while clearing the usage data.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className={`bill-page dark:bg-[#081229] bg-gray-50 min-h-screen`}>
            <div className="bill-content-wrapper">
                {/* Header Section */}
                <div className="bill-header">
                    <div className="header-card">
                        <h1 className="bill-title text-white">
                            <span className="title-icon">⚡</span>
                            Electricity Usage & Bill Calculator
                        </h1>
                        <p className="bill-subtitle text-blue-100">
                            Track your energy consumption and manage costs efficiently
                        </p>
                    </div>
                </div>

                {/* Action Button */}
                <div className="action-section">
                    <button
                        onClick={fetchUsageData}
                        disabled={loading}
                        className={`calculate-btn ${darkMode ? 'dark-btn' : 'light-btn'} ${loading ? 'loading' : ''}`}
                    >
                        <div className="btn-content">
                            {loading ? (
                                <>
                                    <div className="spinner"></div>
                                    <span>Calculating...</span>
                                </>
                            ) : (
                                <>
                                    <CiDollar className="btn-icon" />
                                    <span>Calculate Total Bill</span>
                                </>
                            )}
                        </div>
                    </button>
                </div>

                {/* Messages */}
                {successMessage && (
                    <div className={`success-message ${darkMode ? 'dark-success' : 'light-success'}`}>
                        <FaCheckCircle className="success-icon" />
                        <span>{successMessage}</span>
                    </div>
                )}

                {error && (
                    <div className={`error-message ${darkMode ? 'dark-error' : 'light-error'}`}>
                        <span>⚠️</span>
                        <span>{error}</span>
                    </div>
                )}

                {/* Stats Cards */}
                <div className="stats-container">
                    <div className={`stat-card usage-card ${darkMode ? 'dark-card' : 'light-card'}`}>
                        <div className="card-icon-wrapper usage-icon">
                            <SlEnergy className="card-icon" />
                        </div>
                        <div className="card-content">
                            <p className={`card-label ${darkMode ? 'dark-label' : 'light-label'}`}>Total Usage</p>
                            <p className={`card-value ${darkMode ? 'dark-value' : 'light-value'}`}>
                                {totalUsage} <span className="unit">hours</span>
                            </p>
                        </div>
                    </div>

                    <div className={`stat-card bill-card ${darkMode ? 'dark-card' : 'light-card'}`}>
                        <div className="card-icon-wrapper bill-icon">
                            <RiBillLine className="card-icon" />
                        </div>
                        <div className="card-content">
                            <p className={`card-label ${darkMode ? 'dark-label' : 'light-label'}`}>Total Electricity Bill</p>
                            <p className={`card-value bill-value ${darkMode ? 'dark-value' : 'light-value'}`}>
                                ₹{bill}
                            </p>
                        </div>
                    </div>
                </div>

                {/* Clear Button */}
                {dataFetched && (
                    <div className="clear-section">
                        <button
                            onClick={clearUsageData}
                            disabled={loading}
                            className={`clear-btn ${darkMode ? 'dark-clear' : 'light-clear'} ${loading ? 'loading' : ''}`}
                        >
                            <MdDeleteOutline className="clear-icon" />
                            <span>{loading ? 'Clearing...' : 'Clear All Data'}</span>
                        </button>
                    </div>
                )}

                {/* Info Section */}
                <div className={`info-section ${darkMode ? 'dark-info' : 'light-info'}`}>
                    <p className="info-text">
                        <span className="info-icon">ℹ️</span>
                        Rate: ₹{ratePerHour} per hour | Data updates in real-time
                    </p>
                </div>
            </div>
        </div>
    );
};

export default BillPage;