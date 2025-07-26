"use client"

import { useState, useEffect, useContext } from "react";
 // eslint-disable-next-line no-unused-vars
import { AnimatePresence, motion } from "framer-motion"
import { Users, UserPlus, Shield, GraduationCap } from "lucide-react";
import UserManagementTable from "../../components/common/UserManagementTable";
import NavbarAdmin from "./NavbarAdmin";
import { userAPI } from "../../api";
import { AuthContext } from "../../context/AuthContext";

const UsersAdmin = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [levels, setLevels] = useState([]);
  const [roles, setRoles] = useState([
    { id: 2, name: "Instructor" },
    { id: 3, name: "Student" }
  ]);
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalAdmins: 0,
    totalInstructors: 0,
    totalStudents: 0,
  });

  useEffect(() => {
    fetchUsers();
    fetchLevels();
  }, []);

 const fetchUsers = async () => {
  try {
    const response = await userAPI.getAllUsers();
    const allUsers = response.data;

    const filteredUsers = allUsers.filter((user) => user.role_id !== 1);

    setUsers(filteredUsers);

    // Stats still based on full list (optional, depends on your use case)
    const totalUsers = allUsers.length;
    const totalAdmins = allUsers.filter((user) => user.role_id === 1).length;
    const totalInstructors = allUsers.filter((user) => user.role_id === 2).length;
    const totalStudents = allUsers.filter((user) => user.role_id === 3).length;

    setStats({ totalUsers, totalAdmins, totalInstructors, totalStudents });
  } catch (error) {
    console.error("Failed to fetch users:", error);
  }
};


  const fetchLevels = async () => {
    try {
      const response = await userAPI.getLevels();
      setLevels(response.data);
    } catch (error) {
      console.error("Failed to fetch levels:", error);
    }
  };

 const handleAddUser = async (userData) => {
  try {
    // Transform data to match API expectations if needed
      const payload = {
      name: userData.name,
      email: userData.email,
      password: userData.password,
      phone_nb: userData.phone_nb,
      address: userData.address,
      dob: userData.dob,
      role_id: parseInt(userData.role_id),
    
    };

        
    await userAPI.createUser(payload);
    fetchUsers();
  } catch (error) {
    console.error("Failed to add user:", error);
    // Add better error handling that shows validation messages
    if (error.response?.data?.errors) {
      const errorMessages = Object.values(error.response.data.errors).flat().join('\n');
      alert(`Validation errors:\n${errorMessages}`);
    } else {
      alert(error.message || "Failed to add user");
    }
  }
};
 const handleEditUser = async (userId, userData) => {
  try {
    await userAPI.updateUserRole(userId, { role_id: userData.role_id });
    fetchUsers();
  } catch (error) {
    console.error("Failed to update user role:", error);
  }
};


  const handleDeleteUser = async (userId) => {
    try {
      await userAPI.deleteUserById(userId);
      fetchUsers();
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      icon: Users,
      color: "from-blue-500 to-blue-600",
      bgColor: "from-blue-50 to-blue-100",
    },
    // {
    //   title: "Administrators",
    //   value: stats.totalAdmins,
    //   icon: Shield,
    //   color: "from-red-500 to-red-600",
    //   bgColor: "from-red-50 to-red-100",
    // },
    {
      title: "Instructors",
      value: stats.totalInstructors,
      icon: GraduationCap,
      color: "from-purple-500 to-purple-600",
      bgColor: "from-purple-50 to-purple-100",
    },
    {
      title: "Students",
      value: stats.totalStudents,
      icon: UserPlus,
      color: "from-green-500 to-green-600",
      bgColor: "from-green-50 to-green-100",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-indigo-50 mt-15">
      <NavbarAdmin />
      <div className="p-4 sm:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center">
              <h1 className="text-4xl font-bold text-gray-800 mb-4">User Management</h1>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                Manage all users in your Lebanese Sign Language learning platform. Add new users, edit existing ones,
                and control access permissions.
              </p>
            </motion.div>
          </div>

       <div className="mb-8 flex justify-center">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 w-full max-w-5xl px-4">
          {statCards.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`bg-gradient-to-br ${stat.bgColor} rounded-2xl p-6 border border-white/50 shadow-lg`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-600 mb-1">{stat.title}</p>
                    <p className="text-3xl font-bold text-gray-800">{stat.value}</p>
                  </div>
                  <div className={`w-12 h-12 bg-gradient-to-r ${stat.color} rounded-xl flex items-center justify-center`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>


          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <UserManagementTable
              users={users}
              levels={levels}
              roles={roles}
              onAddUser={handleAddUser}
              onEditUser={handleEditUser}
              onDeleteUser={handleDeleteUser}
              title="All Users"
              addButtonText="Add New User"
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default UsersAdmin;
