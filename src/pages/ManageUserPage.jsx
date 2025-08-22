import React, { useState } from 'react';
import { Upload } from 'lucide-react';

export default function ManageUserPage() {
  const [addUserForm, setAddUserForm] = useState({
    location: '',
    employeeName: '',
    employeeId: '',
    employeeMailId: '',
    chairId: ''
  });

  const [removeUserForm, setRemoveUserForm] = useState({
    location: '',
    employeeName: '',
    employeeId: '',
    employeeMailId: ''
  });

  const handleAddUserChange = (field, value) =>
    setAddUserForm(prev => ({ ...prev, [field]: value }));

  const handleRemoveUserChange = (field, value) =>
    setRemoveUserForm(prev => ({ ...prev, [field]: value }));

  const handleAdd = () => console.log('Adding user:', addUserForm);
  const handleRemove = () => console.log('Removing user:', removeUserForm);
  const handleUpload = () => console.log('Upload file');

  return (
    <div className="min-h-screen bg-[var(--bg-primary)] p-2 sm:p-3">
      <div className="max-w-6xl">

        <h1 className="text-left font-medium text-[22px] leading-[30px] text-[var(--text-primary)] opacity-100 mb-6">
          MANAGE USER
        </h1>

  <div className="bg-[var(--color-white)] rounded-lg shadow-sm p-4 sm:p-6 lg:p-8">
              {/* Add new User */}
          <div className="mb-12">
            <h2 className="text-[var(--text-primary)] font-medium mb-6">
              Add new User
            </h2>

            {/* Responsive grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6 mb-4">
              {/* Location */}
              <div className="col-span-1">
                <label className="block text-[var(--text-primary)] text-xs mb-1">
                  Location
                </label>
                <select
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm bg-[var(--color-white)]"
                  value={addUserForm.location}
                  onChange={(e) => handleAddUserChange('location', e.target.value)}
                >
                  <option value="">Select Location</option>
                  <option value="office1">Office 1</option>
                  <option value="office2">Office 2</option>
                </select>
              </div>

              {/* Employee Name */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Employee Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={addUserForm.employeeName}
                  onChange={(e) => handleAddUserChange('employeeName', e.target.value)}
                />
              </div>

              {/* Employee ID */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Employee ID</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={addUserForm.employeeId}
                  onChange={(e) => handleAddUserChange('employeeId', e.target.value)}
                />
              </div>

              {/* Employee Mail */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Employee Mail ID</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={addUserForm.employeeMailId}
                  onChange={(e) => handleAddUserChange('employeeMailId', e.target.value)}
                />
              </div>

              {/* Chair ID */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Chair ID (optional)</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={addUserForm.chairId}
                  onChange={(e) => handleAddUserChange('chairId', e.target.value)}
                />
              </div>

              {/* Add Button */}
              <div className="flex items-end">
                <button
                  onClick={handleAdd}
                  className="bg-[var(--accent)] hover:opacity-90 text-[var(--color-white)] px-6 py-2 rounded-md text-sm font-medium transition w-full sm:w-auto"
                >
                  Add
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="flex items-center my-6">
              <div className="flex-grow border-t border-[var(--color-light-gray-1)]"></div>
              <span className="px-3 text-[var(--text-primary)] text-sm">or</span>
              <div className="flex-grow border-t border-[var(--color-light-gray-1)]"></div>
            </div>

            {/* Upload input + button */}
            <div className="flex flex-col sm:flex-row gap-3 sm:items-center w-full">
              <div className="flex flex-col sm:flex-row w-full sm:w-[400px]">
                <input
                  type="file"
                  className="flex-1 border border-[var(--color-light-gray-1)] rounded-t-md sm:rounded-l-md sm:rounded-t-none px-3 py-2 text-sm text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
                />
                <button
                  onClick={handleUpload}
                  className="flex items-center justify-center gap-1 px-4 py-2 border border-[var(--color-red)] text-[var(--color-red)] rounded-b-md sm:rounded-r-md sm:rounded-b-none text-sm font-medium hover:bg-red-50 transition w-full sm:w-auto"
                >
                  <Upload size={16} className="text-[var(--color-red)]" />
                  Upload
                </button>
              </div>

              <button
                onClick={handleAdd}
                className="bg-[var(--accent)] hover:opacity-90 text-[var(--color-white)] px-6 py-2 rounded-md text-sm font-medium transition w-full sm:w-auto"
              >
                Add
              </button>
            </div>

            <p className="text-xs text-[var(--text-secondary)] mt-3 leading-relaxed">
              Upload employee database with columns: Employee Name,<br />
              Employee ID, Employee mail ID, Chair ID (optional)<br />
              File format : .xls, .csv
            </p>
          </div>

          {/* Remove User */}
          <div>
            <h2 className="text-[var(--text-primary)] font-medium mb-6">Remove existing User</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6">
              {/* Location */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Location</label>
                <select
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm bg-[var(--color-white)]"
                  value={removeUserForm.location}
                  onChange={(e) => handleRemoveUserChange('location', e.target.value)}
                >
                  <option value="">Select Location</option>
                  <option value="office1">Office 1</option>
                  <option value="office2">Office 2</option>
                </select>
              </div>

              {/* Employee Name */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Employee Name</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={removeUserForm.employeeName}
                  onChange={(e) => handleRemoveUserChange('employeeName', e.target.value)}
                />
              </div>

              {/* Employee ID */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Employee ID</label>
                <input
                  type="text"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={removeUserForm.employeeId}
                  onChange={(e) => handleRemoveUserChange('employeeId', e.target.value)}
                />
              </div>

              {/* Employee Mail */}
              <div>
                <label className="block text-[var(--text-primary)] text-xs mb-1">Employee Mail ID</label>
                <input
                  type="email"
                  className="w-full px-3 py-2 border border-[var(--color-light-gray-1)] rounded-md text-sm"
                  value={removeUserForm.employeeMailId}
                  onChange={(e) => handleRemoveUserChange('employeeMailId', e.target.value)}
                />
              </div>

              {/* Remove Button */}
              <div className="flex items-end">
                <button
                  onClick={handleRemove}
                  className="bg-[var(--accent)] hover:opacity-90 text-[var(--color-white)] px-6 py-2 rounded-md text-sm font-medium transition w-full sm:w-auto"
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
