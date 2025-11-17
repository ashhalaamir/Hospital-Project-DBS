import React, { useState, useEffect } from 'react';
import { appointmentAPI } from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';

const DoctorDashboard = () => {
  const [activeTab, setActiveTab] = useState('upcoming');
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await appointmentAPI.getAll();
      setAppointments(response.data);
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const markAppointmentCompleted = async (appointmentId) => {
    try {
      await appointmentAPI.markCompleted(appointmentId);
      fetchAppointments(); // Refresh the list
    } catch (error) {
      console.error('Error marking appointment completed:', error);
    }
  };

  const upcomingAppointments = appointments.filter(apt => apt.status === 'scheduled');
  const completedAppointments = appointments.filter(apt => apt.status === 'completed');

  if (loading) {
    return <LoadingSpinner />;
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Doctor Dashboard</h1>
        <p className="text-gray-600 mt-2">Welcome back, Dr. Sarah Johnson</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Upcoming Appointments</h3>
          <p className="text-3xl font-bold text-blue-600">{upcomingAppointments.length}</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Completed Today</h3>
          <p className="text-3xl font-bold text-green-600">0</p>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-700 mb-2">Total Completed</h3>
          <p className="text-3xl font-bold text-gray-600">{completedAppointments.length}</p>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex space-x-8">
          <button
            onClick={() => setActiveTab('upcoming')}
            className={`pb-4 px-1 border-b-2 font-medium ${
              activeTab === 'upcoming'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Upcoming ({upcomingAppointments.length})
          </button>
          <button
            onClick={() => setActiveTab('completed')}
            className={`pb-4 px-1 border-b-2 font-medium ${
              activeTab === 'completed'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            }`}
          >
            Completed ({completedAppointments.length})
          </button>
        </div>
      </div>

      {/* Appointments Container */}
      <div className="space-y-6">
        {activeTab === 'upcoming' ? (
          upcomingAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white rounded-lg shadow-md p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{appointment.patientName}</h3>
                  <p className="text-gray-600">{appointment.age} years • {appointment.gender}</p>
                  <p className="text-sm text-gray-500">Patient ID: {appointment.patientId}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div className="bg-gray-50 rounded-lg p-4">
                  <span className="text-sm font-medium text-gray-500">Date</span>
                  <p className="text-gray-900 font-semibold">{appointment.date}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <span className="text-sm font-medium text-gray-500">Time</span>
                  <p className="text-gray-900 font-semibold">{appointment.time}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <span className="text-sm font-medium text-gray-500">Reason for Visit</span>
                  <p className="text-gray-900 font-semibold">{appointment.reason}</p>
                </div>
              </div>

              <button
                onClick={() => markAppointmentCompleted(appointment.id)}
                className="w-full md:w-auto bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-6 rounded-lg transition duration-200"
              >
                Mark as Completed & Create Prescription
              </button>
            </div>
          ))
        ) : (
          completedAppointments.map((appointment) => (
            <div key={appointment.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-green-500">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">{appointment.patientName}</h3>
                  <p className="text-gray-600">{appointment.age} years • {appointment.gender}</p>
                  <p className="text-sm text-gray-500">Patient ID: {appointment.patientId}</p>
                </div>
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                  Completed
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <span className="text-sm font-medium text-gray-500">Date</span>
                  <p className="text-gray-900 font-semibold">{appointment.date}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <span className="text-sm font-medium text-gray-500">Time</span>
                  <p className="text-gray-900 font-semibold">{appointment.time}</p>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <span className="text-sm font-medium text-gray-500">Reason for Visit</span>
                  <p className="text-gray-900 font-semibold">{appointment.reason}</p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Empty States */}
      {activeTab === 'upcoming' && upcomingAppointments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No upcoming appointments</p>
        </div>
      )}

      {activeTab === 'completed' && completedAppointments.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-500 text-lg">No completed appointments</p>
        </div>
      )}
    </div>
  );
};

export default DoctorDashboard;