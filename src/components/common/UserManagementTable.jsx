"use client"

import { useState } from "react"
// eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import {
  Plus,
  Edit,
  Trash2,
  Search,
  X,
  User,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Shield,
  GraduationCap,
  Save,
  AlertCircle,
  Filter,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"

const UserManagementTable = ({
  users = [],
  onAddUser,
  onEditUser,
  onDeleteUser,
  levels = [],
  roles = [],
  title = "User Management",
  addButtonText = "Add New User",
}) => {
  const [searchTerm, setSearchTerm] = useState("")
  const [showModal, setShowModal] = useState(false)
  const [editingUser, setEditingUser] = useState(null)
  const [selectedRole, setSelectedRole] = useState("")
  const [currentPage, setCurrentPage] = useState(1)
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://127.0.0.1:8000"
  const [usersPerPage] = useState(10)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    dob: "",
    phone_nb: "",
    level_id: "",
    role_id: "",
    password: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    address: "",
    dob: "",
    phone_nb: "",
    role_id: "",
    password: "",
  })

  // Filter users based on search term and role
  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.address?.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesRole = selectedRole === "" || user.role_id === Number.parseInt(selectedRole)

    return matchesSearch && matchesRole
  })

  // Pagination
  const indexOfLastUser = currentPage * usersPerPage
  const indexOfFirstUser = indexOfLastUser - usersPerPage
  const currentUsers = filteredUsers.slice(indexOfFirstUser, indexOfLastUser)
  const totalPages = Math.ceil(filteredUsers.length / usersPerPage)

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber)
  }

  const resetForm = () => {
    setFormData({
      name: "",
      email: "",
      address: "",
      dob: "",
      phone_nb: "",
      level_id: "",
      role_id: "",
      password: "",
    })
    setErrors({
      name: "",
      email: "",
      address: "",
      dob: "",
      phone_nb: "",
      role_id: "",
      password: "",
    })
    setEditingUser(null)
  }

  const handleOpenModal = (user = null) => {
    if (user) {
      setEditingUser(user)
      setFormData({
        name: user.name || "",
        email: user.email || "",
        address: user.address || "",
        dob: user.dob || "",
        phone_nb: user.phone_nb || "",
        level_id: user.level_id || "",
        role_id: user.role_id || "",
        password: "",
      })
    } else {
      resetForm()
    }
    setShowModal(true)
  }

  const handleCloseModal = () => {
    setShowModal(false)
    resetForm()
  }

  const validateForm = () => {
    const newErrors = {
      name: "",
      email: "",
      address: "",
      dob: "",
      phone_nb: "",
      role_id: "",
      password: "",
    }

    let isValid = true

    // Name validation
    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
      isValid = false
    }

    // Email validation
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
      isValid = false
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email"
      isValid = false
    }

    // Phone validation
    if (!formData.phone_nb) {
      newErrors.phone_nb = "Phone number is required"
      isValid = false
    } else if (isNaN(formData.phone_nb)) {
      newErrors.phone_nb = "Phone number must be numeric"
      isValid = false
    }

    // Date of birth validation
    if (!formData.dob) {
      newErrors.dob = "Date of birth is required"
      isValid = false
    }

    // Address validation
    if (!formData.address.trim()) {
      newErrors.address = "Address is required"
      isValid = false
    }

    // Role validation
    if (!formData.role_id) {
      newErrors.role_id = "Role is required"
      isValid = false
    }

    // Password validation (only for new users)
    if (!editingUser) {
      if (!formData.password) {
        newErrors.password = "Password is required"
        isValid = false
      } else if (formData.password.length < 6) {
        newErrors.password = "Password must be at least 6 characters"
        isValid = false
      }
    }

    setErrors(newErrors)
    return isValid
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    if (!validateForm()) {
      setIsLoading(false)
      return
    }

    try {
      if (editingUser) {
        await onEditUser(editingUser.id, { role_id: formData.role_id })
      } else {
        await onAddUser(formData)
      }
      handleCloseModal()
    } catch (err) {
      // Handle API errors
      if (err.response && err.response.data) {
        const apiErrors = err.response.data.errors || {}
        const newErrors = {
          name: apiErrors.name ? apiErrors.name[0] : "",
          email: apiErrors.email ? apiErrors.email[0] : "",
          address: apiErrors.address ? apiErrors.address[0] : "",
          dob: apiErrors.dob ? apiErrors.dob[0] : "",
          phone_nb: apiErrors.phone_nb ? apiErrors.phone_nb[0] : "",
          role_id: apiErrors.role_id ? apiErrors.role_id[0] : "",
          password: apiErrors.password ? apiErrors.password[0] : "",
        }
        setErrors(newErrors)
      } else {
        setErrors({
          ...errors,
          general: err.message || "An error occurred. Please try again.",
        })
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleDelete = async (userId) => {
    if (window.confirm("Are you sure you want to delete this user?")) {
      try {
        await onDeleteUser(userId)
      } catch (err) {
        alert("Error deleting user: " + err.message)
      }
    }
  }

  const getRoleName = (roleId) => {
    const role = roles.find((r) => r.id === roleId)
    return role?.name || "Unknown"
  }

  const getLevelName = (levelId) => {
    const level = levels.find((l) => l.id === levelId)
    return level?.name || "No Level"
  }

  const getRoleBadgeColor = (roleName) => {
    switch (roleName) {
      case "Admin":
        return "bg-red-100 text-red-800 border border-red-200"
      case "Instructor":
        return "bg-blue-100 text-blue-800 border border-blue-200"
      case "Student":
        return "bg-green-100 text-green-800 border border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border border-gray-200"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 p-4 sm:p-6 lg:p-8">
      <div className="max-w-full mx-auto">
        {/* Header Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">{title}</h1>
              <p className="text-gray-600">Manage users, roles, and permissions efficiently</p>
              <div className="flex items-center space-x-4 mt-3">
                <span className="text-sm text-gray-500">Total Users: {users.length}</span>
                <span className="text-sm text-gray-500">•</span>
                <span className="text-sm text-gray-500">Filtered: {filteredUsers.length}</span>
              </div>
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleOpenModal()}
              className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2"
            >
              <Plus className="h-5 w-5" />
              <span>{addButtonText}</span>
            </motion.button>
          </div>
        </div>

        {/* Filters Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 p-6 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by name, email, or address..."
                value={searchTerm}
                onChange={(e) => {
                  setSearchTerm(e.target.value)
                  setCurrentPage(1) // Reset to first page when searching
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
              />
            </div>

            {/* Role Filter */}
            <div className="relative min-w-[200px]">
              <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <select
                value={selectedRole}
                onChange={(e) => {
                  setSelectedRole(e.target.value)
                  setCurrentPage(1) // Reset to first page when filtering
                }}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-all bg-white/80"
              >
                <option value="">All Roles</option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Table Section */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-white/50 overflow-hidden">
          {/* Table Container with proper scrolling */}
          <div className="overflow-x-auto">
            <div className="min-w-[1200px]">
              <div className="max-h-[600px] overflow-y-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-200 sticky top-0 z-10">
                    <tr>
                      <th className="text-left py-4 px-4 font-semibold text-gray-700 text-sm uppercase tracking-wider w-16">
                        ID
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-48">
                        Name
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-64">
                        Email
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-40">
                        Phone
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-64">
                        Address
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-32">
                        Role
                      </th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-32">
                        Level
                      </th>
                      <th className="text-center py-4 px-6 font-semibold text-gray-700 text-sm uppercase tracking-wider w-32">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {currentUsers.map((user, index) => (
                      <motion.tr
                        key={user.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className="hover:bg-white/50 transition-all duration-200 group"
                      >
                        <td className="py-4 px-4">
                          <span className="text-sm font-medium text-gray-600">#{user.id}</span>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                              {user.profile_image ? (
                                <img
                                  src={`${BACKEND_URL}/storage/${user.profile_image}`}
                                  alt={user.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="w-full h-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
                                  <User className="h-5 w-5 text-white" />
                                </div>
                              )}
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="text-sm font-semibold text-gray-800 truncate">{user.name}</p>
                            </div>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                            <span className="text-sm text-gray-600 truncate">{user.email}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <Phone className="h-4 w-4 text-gray-400 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{user.phone_nb}</span>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-2">
                            <MapPin className="h-4 w-4 text-gray-400 flex-shrink-0" />
                            <span className="text-sm text-gray-500 truncate max-w-[200px]" title={user.address}>
                              {user.address}
                            </span>
                          </div>
                        </td>

                        <td className="py-4 px-6">
                          <span
                            className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(getRoleName(user.role_id))}`}
                          >
                            {getRoleName(user.role_id)}
                          </span>
                        </td>

                        <td className="py-4 px-6">
                          <span className="inline-flex px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-xs font-medium border border-purple-200">
                            {getLevelName(user.level_id)}
                          </span>
                        </td>

                        <td className="py-4 px-6">
                          <div className="flex justify-center space-x-2">
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleOpenModal(user)}
                              className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-colors"
                              title="Edit User"
                            >
                              <Edit className="h-4 w-4" />
                            </motion.button>
                            <motion.button
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.9 }}
                              onClick={() => handleDelete(user.id)}
                              className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                              title="Delete User"
                            >
                              <Trash2 className="h-4 w-4" />
                            </motion.button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Empty State */}
          {currentUsers.length === 0 && (
            <div className="text-center py-16">
              <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <User className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-800 mb-2">No users found</h3>
              <p className="text-gray-500 mb-6">
                {searchTerm || selectedRole
                  ? "Try adjusting your search or filters"
                  : "Get started by adding your first user"}
              </p>
              {!searchTerm && !selectedRole && (
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => handleOpenModal()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center space-x-2 mx-auto"
                >
                  <Plus className="h-5 w-5" />
                  <span>Add First User</span>
                </motion.button>
              )}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t border-gray-200 bg-white">
              <div className="text-sm text-gray-600">
                Showing <span className="font-medium">{indexOfFirstUser + 1}-{Math.min(indexOfLastUser, filteredUsers.length)}</span> of{' '}
                <span className="font-medium">{filteredUsers.length}</span> users
              </div>
              
              <div className="flex items-center gap-1">
                {/* Previous Button */}
                <button
                  onClick={() => handlePageChange(currentPage - 1)}
                  disabled={currentPage === 1}
                  className={`p-2 rounded-lg border ${
                    currentPage === 1 
                      ? 'border-gray-200 text-gray-400 cursor-not-allowed' 
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-label="Previous page"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>

                {/* Page Numbers */}
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => handlePageChange(page)}
                    className={`w-9 h-9 rounded-xl font-semibold text-sm transition-all ${
                      currentPage === page
                        ? 'text-white bg-gradient-to-r from-purple-600 to-pink-500 shadow-md'
                        : 'bg-white border border-gray-300 text-gray-700 hover:border-purple-300'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {/* Next Button */}
                <button
                  onClick={() => handlePageChange(currentPage + 1)}
                  disabled={currentPage === totalPages}
                  className={`p-2 rounded-lg border ${
                    currentPage === totalPages
                      ? 'border-gray-200 text-gray-400 cursor-not-allowed'
                      : 'border-gray-300 text-gray-700 hover:bg-gray-50'
                  }`}
                  aria-label="Next page"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Add/Edit Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4"
            onClick={handleCloseModal}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
            >
              <div className="p-8">
                {/* Modal Header */}
                <div className="flex justify-between items-center mb-8">
                  <div>
                    <h3 className="text-3xl font-bold text-gray-800">{editingUser ? "Edit User" : "Add New User"}</h3>
                    <p className="text-gray-600 mt-1">
                      {editingUser
                        ? "Update user information and settings"
                        : "Create a new user account with role and permissions"}
                    </p>
                  </div>
                  <button onClick={handleCloseModal} className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                    <X className="h-6 w-6 text-gray-500" />
                  </button>
                </div>

                {/* General Error Message */}
                {errors.general && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl flex items-center"
                  >
                    <AlertCircle className="h-5 w-5 text-red-500 mr-3 flex-shrink-0" />
                    <p className="text-red-700">{errors.general}</p>
                  </motion.div>
                )}

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-8">
                  {/* Personal Information Section */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <User className="h-5 w-5 mr-2 text-purple-600" />
                      Personal Information
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Name */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <input
                            type="text"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            disabled={!!editingUser}
                            className={`w-full pl-10 pr-4 py-3 border ${
                              errors.name ? "border-red-500" : "border-gray-200"
                            } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors`}
                            placeholder="Enter full name"
                          />
                        </div>
                        {errors.name && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.name}
                          </p>
                        )}
                      </div>

                      {/* Email */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Email Address *</label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <input
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            disabled={!!editingUser}
                            className={`w-full pl-10 pr-4 py-3 border ${
                              errors.email ? "border-red-500" : "border-gray-200"
                            } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors`}
                            placeholder="Enter email address"
                          />
                        </div>
                        {errors.email && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.email}
                          </p>
                        )}
                      </div>

                      {/* Phone */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <input
                            type="tel"
                            value={formData.phone_nb}
                            onChange={(e) => setFormData({ ...formData, phone_nb: e.target.value })}
                            disabled={!!editingUser}
                            className={`w-full pl-10 pr-4 py-3 border ${
                              errors.phone_nb ? "border-red-500" : "border-gray-200"
                            } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors`}
                            placeholder="Enter phone number"
                          />
                        </div>
                        {errors.phone_nb && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.phone_nb}
                          </p>
                        )}
                      </div>

                      {/* Date of Birth */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Date of Birth *</label>
                        <div className="relative">
                          <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <input
                            type="date"
                            value={formData.dob}
                            onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                            disabled={!!editingUser}
                            className={`w-full pl-10 pr-4 py-3 border ${
                              errors.dob ? "border-red-500" : "border-gray-200"
                            } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors`}
                          />
                        </div>
                        {errors.dob && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.dob}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Role & Level Section */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <Shield className="h-5 w-5 mr-2 text-purple-600" />
                      Role & Permissions
                    </h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Role */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">User Role *</label>
                        <div className="relative">
                          <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <select
                            value={formData.role_id}
                            onChange={(e) => setFormData({ ...formData, role_id: e.target.value })}
                            className={`w-full pl-10 pr-4 py-3 border ${
                              errors.role_id ? "border-red-500" : "border-gray-200"
                            } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors`}
                          >
                            <option value="">Select Role</option>
                            {roles.map((role) => (
                              <option key={role.id} value={role.id}>
                                {role.name}
                              </option>
                            ))}
                          </select>
                        </div>
                        {errors.role_id && (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.role_id}
                          </p>
                        )}
                      </div>

                      {/* Level */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Learning Level</label>
                        <div className="relative">
                          <GraduationCap className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                          <select
                            value={formData.level_id}
                            onChange={(e) => setFormData({ ...formData, level_id: e.target.value })}
                            disabled={!!editingUser}
                            className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors"
                          >
                            <option value="">Select Level (Optional)</option>
                            {levels.map((level) => (
                              <option key={level.id} value={level.id}>
                                {level.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Address Section */}
                  <div>
                    <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                      <MapPin className="h-5 w-5 mr-2 text-purple-600" />
                      Address Information
                    </h4>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-3 text-gray-400 h-5 w-5" />
                      <textarea
                        value={formData.address}
                        onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                        disabled={!!editingUser}
                        className={`w-full pl-10 pr-4 py-3 border ${
                          errors.address ? "border-red-500" : "border-gray-200"
                        } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors resize-none`}
                        placeholder="Enter complete address"
                        rows="3"
                      />
                    </div>
                    {errors.address && (
                      <p className="mt-1 text-sm text-red-600 flex items-center">
                        <AlertCircle className="h-4 w-4 mr-1" />
                        {errors.address}
                      </p>
                    )}
                  </div>

                  {/* Password Section - Only for new users */}
                  {!editingUser && (
                    <div>
                      <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                        <Shield className="h-5 w-5 mr-2 text-purple-600" />
                        Security
                      </h4>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                        <input
                          type="password"
                          value={formData.password}
                          onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                          className={`w-full px-4 py-3 border ${
                            errors.password ? "border-red-500" : "border-gray-200"
                          } rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-purple-500 outline-none transition-colors`}
                          placeholder="Enter secure password"
                        />
                        {errors.password ? (
                          <p className="mt-1 text-sm text-red-600 flex items-center">
                            <AlertCircle className="h-4 w-4 mr-1" />
                            {errors.password}
                          </p>
                        ) : (
                          <p className="text-xs text-gray-500 mt-1">Password must be at least 6 characters long</p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Form Actions */}
                  <div className="flex justify-end space-x-4 pt-6 border-t border-gray-200">
                    <button
                      type="button"
                      onClick={handleCloseModal}
                      className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-colors font-medium"
                    >
                      Cancel
                    </button>
                    <motion.button
                      type="submit"
                      disabled={isLoading}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="bg-gradient-to-r from-purple-600 to-pink-500 text-white px-8 py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                          <span>Processing...</span>
                        </>
                      ) : (
                        <>
                          <Save className="h-5 w-5" />
                          <span>{editingUser ? "Update User" : "Create User"}</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </form>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default UserManagementTable