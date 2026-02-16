import React, { useState } from "react";
import {
  Calendar,
  Users,
  UserPlus,
  Activity,
  TrendingUp,
  Clock,
  Phone,
  Mail,
  Search,
  Plus,
  Edit2,
  Trash2,
  Eye,
  X,
} from "lucide-react";
import "./HospitalManagement.css";

// Mock Data
const initialPatients = [
  {
    id: 1,
    name: "Asirinaidu Kinjarapu",
    age: 45,
    gender: "Male",
    phone: "9494201547",
    email: "Asirinaidu@gmail.com",
    address: "Yeragam village,Sarubujjili Mandal",
    bloodGroup: "A+",
    lastVisit: "2026-02-10",
    condition: "Hypertension",
    doctor: "Dr.B.Srinivasarao",
  },
  {
    id: 2,
    name: "Ramani Chinnala",
    age: 32,
    gender: "Female",
    phone: "9826864533",
    email: "ramani@gmail.com",
    address: "Saravakota village,Jalumuru Mandal",
    bloodGroup: "A+",
    lastVisit: "2026-02-12",
    condition: "Diabetes Type 2",
    doctor: "Dr.DurgaPrasad",
  },
  {
    id: 3,
    name: "Deekshit Gaju ",
    age: 8,
    gender: "Male",
    phone: "9492463545",
    email: "Raja@gmail.com",
    address: "Hiramandalam village",
    bloodGroup: "B+",
    lastVisit: "2024-02-14",
    condition: "Fever",
    doctor: "Dr.LaxmiNarayana",
  },
  {
    id: 4,
    name: "Maheswari pagoti",
    age: 41,
    gender: "Female",
    phone: "8666357686",
    email: "maheswari@email.com",
    address: "Palasa",
    bloodGroup: "AB+",
    lastVisit: "2026-02-15",
    condition: "Heart Stroke",
    doctor: "Dr.Ramanamurthy",
  },
  {
    id: 5,
    name: "Jagan Baggu",
    age: 29,
    gender: "Male",
    phone: "9849044323",
    email: "jagan@gmail.com",
    address: "Chintada,Amadalavalasa",
    bloodGroup: "O-",
    lastVisit: "2026-02-16",
    condition: "Shoulder fracture",
    doctor: "Dr.Vidyasagar",
  },
];

const initialDoctors = [
  {
    id: 1,
    name: "Dr.Ramanamurthy",
    specialty: "Cardiology",
    experience: "15 years",
    phone: "9490343022",
    email: "Ramana@gmail.com",
    availability: "Mon-Fri 9AM-5PM",
    patients: 45,
    rating: 4.8,
  },
  {
    id: 2,
    name: "Dr.B.Srinivasarao",
    specialty: "Neurology",
    experience: "18 years",
    phone: "9590354867",
    email: "baggusrinu@gmail.com",
    availability: "Mon-Wed 10AM-6PM",
    patients: 38,
    rating: 4.9,
  },
  {
    id: 3,
    name: "Dr.LaxmiNarayana",
    specialty: "Pediatrics",
    experience: "20 years",
    phone: "9849074326",
    email: "narayana@gmail.com",
    availability: "Tue-Sat 8AM-4PM",
    patients: 52,
    rating: 4.7,
  },
  {
    id: 4,
    name: "Dr.Vidyasagar",
    specialty: "Orthopedics",
    experience: "18 years",
    phone: "8884733652",
    email: "vidyasagar@gmail.com",
    availability: "Mon-Fri 11AM-7PM",
    patients: 41,
    rating: 4.6,
  },
];

const initialAppointments = [
  {
    id: 1,
    patientName: "Asirinaidu Kinjarapu",
    doctorName: "Dr.B.Srinivasarao",
    date: "2026-02-20",
    time: "10:00 AM",
    type: "Follow-up",
    status: "Scheduled",
  },
  {
    id: 2,
    patientName: "Ramani Chinnala",
    doctorName: "Dr.DurgaPrasad",
    date: "2026-02-20",
    time: "11:30 AM",
    type: "Consultation",
    status: "Scheduled",
  },
  {
    id: 3,
    patientName: "Deekshit Gaju",
    doctorName: "Dr.LaxmiNarayana",
    date: "2026-02-21",
    time: "2:00 PM",
    type: "Checkup",
    status: "Confirmed",
  },
  {
    id: 4,
    patientName: "Gangadhar Patnala",
    doctorName: "Dr.DurgaPrasad",
    date: "2026-02-17",
    time: "3:30 PM",
    type: "Emergency",
    status: "Urgent",
  },
  {
    id: 5,
    patientName: "Harish Kanda",
    doctorName: "Dr.Ramanamurthy",
    date: "2026-02-22",
    time: "9:00 AM",
    type: "Surgery",
    status: "Confirmed",
  },
];

const departments = [
  {
    id: 1,
    name: "Cardiology",
    head: "Dr.Ramanamurthy",
    doctors: 8,
    beds: 25,
    patients: 45,
  },
  {
    id: 2,
    name: "Neurology",
    head: "Dr.B.Srinivasarao",
    doctors: 6,
    beds: 20,
    patients: 38,
  },
  {
    id: 3,
    name: "Pediatrics",
    head: "Dr.LaxmiNarayana",
    doctors: 10,
    beds: 30,
    patients: 52,
  },
  {
    id: 4,
    name: "Orthopedics",
    head: "Dr.Vidyasagar",
    doctors: 7,
    beds: 22,
    patients: 41,
  },
  {
    id: 5,
    name: "Emergency",
    head: "Dr.DurgaPrasad",
    doctors: 12,
    beds: 15,
    patients: 28,
  },
  {
    id: 6,
    name: "Radiology",
    head: "Dr.Maheshgupta",
    doctors: 5,
    beds: 0,
    patients: 63,
  },
];

export default function HospitalManagementSystem() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [patients, setPatients] = useState(initialPatients);
  const [doctors, setDoctors] = useState(initialDoctors);
  const [appointments, setAppointments] = useState(initialAppointments);
  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState("");
  const [selectedItem, setSelectedItem] = useState(null);

  const openModal = (type, item = null) => {
    setModalType(type);
    setSelectedItem(item);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedItem(null);
    setModalType("");
  };

  // Add Patient
  const handleAddPatient = (patientData) => {
    const newPatient = {
      id: patients.length + 1,
      ...patientData,
      lastVisit: new Date().toISOString().split("T")[0],
    };
    setPatients([...patients, newPatient]);
    closeModal();
  };

  // Edit Patient
  const handleEditPatient = (patientData) => {
    setPatients(
      patients.map((p) =>
        p.id === selectedItem.id ? { ...p, ...patientData } : p,
      ),
    );
    closeModal();
  };

  // Delete Patient
  const handleDeletePatient = (id) => {
    if (window.confirm("Are you sure you want to delete this patient?")) {
      setPatients(patients.filter((p) => p.id !== id));
      closeModal();
    }
  };

  // Add Doctor
  const handleAddDoctor = (doctorData) => {
    const newDoctor = {
      id: doctors.length + 1,
      ...doctorData,
      patients: 0,
      rating: 4.5,
    };
    setDoctors([...doctors, newDoctor]);
    closeModal();
  };

  // Edit Doctor
  const handleEditDoctor = (doctorData) => {
    setDoctors(
      doctors.map((d) =>
        d.id === selectedItem.id ? { ...d, ...doctorData } : d,
      ),
    );
    closeModal();
  };

  // Delete Doctor
  const handleDeleteDoctor = (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      setDoctors(doctors.filter((d) => d.id !== id));
      closeModal();
    }
  };

  // Add Appointment
  const handleAddAppointment = (appointmentData) => {
    const newAppointment = {
      id: appointments.length + 1,
      ...appointmentData,
      status: "Scheduled",
    };
    setAppointments([...appointments, newAppointment]);
    closeModal();
  };

  // Edit Appointment
  const handleEditAppointment = (appointmentData) => {
    setAppointments(
      appointments.map((a) =>
        a.id === selectedItem.id ? { ...a, ...appointmentData } : a,
      ),
    );
    closeModal();
  };

  // Delete Appointment
  const handleDeleteAppointment = (id) => {
    if (window.confirm("Are you sure you want to delete this appointment?")) {
      setAppointments(appointments.filter((a) => a.id !== id));
      closeModal();
    }
  };

  const filteredPatients = patients.filter(
    (p) =>
      p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.phone.includes(searchTerm) ||
      p.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const filteredDoctors = doctors.filter(
    (d) =>
      d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      d.specialty.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const filteredAppointments = appointments.filter(
    (a) =>
      a.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      a.doctorName.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  return (
    <div className="hospital-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div className="logo">
          <Activity size={32} color="#fff" />
          <h2 className="logo-text">Baggu Sarojinidevi Hospital+</h2>
        </div>

        <nav className="nav">
          <button
            className={`nav-button ${activeTab === "dashboard" ? "active" : ""}`}
            onClick={() => setActiveTab("dashboard")}
          >
            <TrendingUp size={20} />
            <span>Dashboard</span>
          </button>
          <button
            className={`nav-button ${activeTab === "patients" ? "active" : ""}`}
            onClick={() => setActiveTab("patients")}
          >
            <Users size={20} />
            <span>Patients</span>
          </button>
          <button
            className={`nav-button ${activeTab === "doctors" ? "active" : ""}`}
            onClick={() => setActiveTab("doctors")}
          >
            <UserPlus size={20} />
            <span>Doctors</span>
          </button>
          <button
            className={`nav-button ${activeTab === "appointments" ? "active" : ""}`}
            onClick={() => setActiveTab("appointments")}
          >
            <Calendar size={20} />
            <span>Appointments</span>
          </button>
          <button
            className={`nav-button ${activeTab === "departments" ? "active" : ""}`}
            onClick={() => setActiveTab("departments")}
          >
            <Activity size={20} />
            <span>Departments</span>
          </button>
        </nav>
      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Header */}
        <div className="header">
          <div>
            <h1 className="page-title">
              {activeTab === "dashboard" && "Dashboard"}
              {activeTab === "patients" && "Patient Management"}
              {activeTab === "doctors" && "Doctor Management"}
              {activeTab === "appointments" && "Appointments"}
              {activeTab === "departments" && "Departments"}
            </h1>
            <p className="page-subtitle">@Baggu Sarojinidevi Hospital</p>
            <p className="page-subtitle">సర్వేసంతు నిరామాయా</p>
          </div>
          <div className="header-right">
            <div className="date-display">
              <Clock size={16} />
              <span>
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>

        {/* Content Area */}
        <div className="content">
          {activeTab === "dashboard" && (
            <Dashboard
              patients={patients}
              doctors={doctors}
              appointments={appointments}
              departments={departments}
            />
          )}
          {activeTab === "patients" && (
            <Patients
              patients={filteredPatients}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              openModal={openModal}
            />
          )}
          {activeTab === "doctors" && (
            <Doctors
              doctors={filteredDoctors}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              openModal={openModal}
            />
          )}
          {activeTab === "appointments" && (
            <Appointments
              appointments={filteredAppointments}
              searchTerm={searchTerm}
              setSearchTerm={setSearchTerm}
              openModal={openModal}
            />
          )}
          {activeTab === "departments" && (
            <Departments departments={departments} />
          )}
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <Modal
          modalType={modalType}
          selectedItem={selectedItem}
          closeModal={closeModal}
          onAddPatient={handleAddPatient}
          onEditPatient={handleEditPatient}
          onDeletePatient={handleDeletePatient}
          onAddDoctor={handleAddDoctor}
          onEditDoctor={handleEditDoctor}
          onDeleteDoctor={handleDeleteDoctor}
          onAddAppointment={handleAddAppointment}
          onEditAppointment={handleEditAppointment}
          onDeleteAppointment={handleDeleteAppointment}
        />
      )}
    </div>
  );
}

// Dashboard Component
function Dashboard({ patients, doctors, appointments, departments }) {
  const stats = [
    {
      label: "Total Patients",
      value: patients.length,
      icon: Users,
      color: "#3b82f6",
      bg: "#dbeafe",
    },
    {
      label: "Total Doctors",
      value: doctors.length,
      icon: UserPlus,
      color: "#10b981",
      bg: "#d1fae5",
    },
    {
      label: "Appointments Today",
      value: appointments.filter(
        (a) => a.date === new Date().toISOString().split("T")[0],
      ).length,
      icon: Calendar,
      color: "#f59e0b",
      bg: "#fef3c7",
    },
    {
      label: "Departments",
      value: departments.length,
      icon: Activity,
      color: "#8b5cf6",
      bg: "#ede9fe",
    },
  ];

  return (
    <div>
      {/* Stats Grid */}
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card">
            <div className="stat-icon" style={{ backgroundColor: stat.bg }}>
              <stat.icon size={24} color={stat.color} />
            </div>
            <div>
              <p className="stat-label">{stat.label}</p>
              <h3 className="stat-value">{stat.value}</h3>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="dashboard-grid">
        <div className="card">
          <h3 className="card-title">Recent Appointments</h3>
          <div className="appointment-list">
            {appointments.slice(0, 5).map((apt) => (
              <div key={apt.id} className="appointment-item">
                <div>
                  <p className="appointment-patient">{apt.patientName}</p>
                  <p className="appointment-doctor">{apt.doctorName}</p>
                </div>
                <div className="appointment-right">
                  <p className="appointment-time">
                    {apt.date} • {apt.time}
                  </p>
                  <span className={`badge badge-${apt.status.toLowerCase()}`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title">Department Overview</h3>
          <div className="department-list">
            {departments.slice(0, 6).map((dept) => (
              <div key={dept.id} className="department-item">
                <div>
                  <p className="department-name">{dept.name}</p>
                  <p className="department-head">{dept.head}</p>
                </div>
                <div className="department-stats">
                  <span className="department-stat">
                    {dept.doctors} Doctors
                  </span>
                  <span className="department-stat">
                    {dept.patients} Patients
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// Patients Component
function Patients({ patients, searchTerm, setSearchTerm, openModal }) {
  return (
    <div>
      <div className="table-header">
        <div className="search-container">
          <Search size={20} color="#6b7280" />
          <input
            type="text"
            placeholder="Search patients by name, phone, or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button
          className="primary-button"
          onClick={() => openModal("addPatient")}
        >
          <Plus size={20} />
          <span>Add Patient</span>
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr className="table-header-row">
              <th className="table-header-cell">Patient Name</th>
              <th className="table-header-cell">Age/Gender</th>
              <th className="table-header-cell">Contact</th>
              <th className="table-header-cell">Blood Group</th>
              <th className="table-header-cell">Last Visit</th>
              <th className="table-header-cell">Condition</th>
              <th className="table-header-cell">Actions</th>
            </tr>
          </thead>
          <tbody>
            {patients.map((patient) => (
              <tr key={patient.id} className="table-row">
                <td className="table-cell">
                  <div>
                    <p className="table-cell-title">{patient.name}</p>
                    <p className="table-cell-subtitle">ID: #{patient.id}</p>
                  </div>
                </td>
                <td className="table-cell">
                  {patient.age} / {patient.gender}
                </td>
                <td className="table-cell">
                  <div>
                    <p className="table-cell-title">{patient.phone}</p>
                    <p className="table-cell-subtitle">{patient.email}</p>
                  </div>
                </td>
                <td className="table-cell">
                  <span className="blood-badge">{patient.bloodGroup}</span>
                </td>
                <td className="table-cell">{patient.lastVisit}</td>
                <td className="table-cell">{patient.condition}</td>
                <td className="table-cell">
                  <div className="action-buttons">
                    <button
                      className="action-button"
                      onClick={() => openModal("viewPatient", patient)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="action-button"
                      onClick={() => openModal("editPatient", patient)}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => openModal("deletePatient", patient)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

//Doctors Component
function Doctors({ doctors, searchTerm, setSearchTerm, openModal }) {
  return (
    <div>
      <div className="table-header">
        <div className="search-container">
          <Search size={20} color="#6b7280" />
          <input
            type="text"
            placeholder="Search doctors by name or specialty..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button
          className="primary-button"
          onClick={() => openModal("addDoctor")}
        >
          <Plus size={20} />
          <span>Add Doctor</span>
        </button>
      </div>

      {doctors.length === 0 ? (
        <div
          className="card"
          style={{ textAlign: "center", padding: "60px 20px" }}
        >
          <Users size={48} color="#9ca3af" style={{ margin: "0 auto 16px" }} />
          <h3
            style={{ fontSize: "18px", color: "#6b7280", marginBottom: "8px" }}
          >
            No doctors found
          </h3>
          <p style={{ fontSize: "14px", color: "#9ca3af" }}>
            {searchTerm
              ? "Try adjusting your search"
              : 'Click "Add Doctor" to add your first doctor'}
          </p>
        </div>
      ) : (
        <div className="doctor-grid">
          {doctors.map((doctor) => (
            <div key={doctor.id} className="doctor-card">
              <div className="doctor-header">
                <div className="doctor-avatar">
                  {doctor.name.split(" ")[1]
                    ? doctor.name.split(" ")[1][0]
                    : doctor.name[0]}
                </div>
                <div className="doctor-rating">⭐ {doctor.rating}</div>
              </div>
              <h3 className="doctor-name">{doctor.name}</h3>
              <p className="doctor-specialty">{doctor.specialty}</p>
              <div className="doctor-info">
                <div className="doctor-info-item">
                  <Clock size={16} color="#6b7280" />
                  <span>{doctor.experience}</span>
                </div>
                <div className="doctor-info-item">
                  <Users size={16} color="#6b7280" />
                  <span>{doctor.patients} Patients</span>
                </div>
              </div>
              <div className="doctor-contact">
                <div className="doctor-contact-item">
                  <Phone size={14} />
                  <span>{doctor.phone}</span>
                </div>
                <div className="doctor-contact-item">
                  <Mail size={14} />
                  <span>{doctor.email}</span>
                </div>
              </div>
              <p className="doctor-availability">🕒 {doctor.availability}</p>
              <div className="doctor-actions">
                <button
                  className="doctor-action-btn"
                  onClick={() => openModal("viewDoctor", doctor)}
                >
                  View Details
                </button>
                <button
                  className="doctor-action-btn"
                  onClick={() => openModal("editDoctor", doctor)}
                >
                  Edit
                </button>
                <button
                  className="doctor-action-btn"
                  style={{ backgroundColor: "#fee2e2", color: "#ef4444" }}
                  onClick={() => openModal("deleteDoctor", doctor)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
// Appointments Component
function Appointments({ appointments, searchTerm, setSearchTerm, openModal }) {
  return (
    <div>
      <div className="table-header">
        <div className="search-container">
          <Search size={20} color="#6b7280" />
          <input
            type="text"
            placeholder="Search appointments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <button
          className="primary-button"
          onClick={() => openModal("addAppointment")}
        >
          <Plus size={20} />
          <span>New Appointment</span>
        </button>
      </div>

      <div className="card">
        <table className="table">
          <thead>
            <tr className="table-header-row">
              <th className="table-header-cell">Appointment ID</th>
              <th className="table-header-cell">Patient</th>
              <th className="table-header-cell">Doctor</th>
              <th className="table-header-cell">Date & Time</th>
              <th className="table-header-cell">Type</th>
              <th className="table-header-cell">Status</th>
              <th className="table-header-cell">Actions</th>
            </tr>
          </thead>
          <tbody>
            {appointments.map((apt) => (
              <tr key={apt.id} className="table-row">
                <td className="table-cell">#{apt.id}</td>
                <td className="table-cell">{apt.patientName}</td>
                <td className="table-cell">{apt.doctorName}</td>
                <td className="table-cell">
                  <div>
                    <p className="table-cell-title">{apt.date}</p>
                    <p className="table-cell-subtitle">{apt.time}</p>
                  </div>
                </td>
                <td className="table-cell">{apt.type}</td>
                <td className="table-cell">
                  <span className={`badge badge-${apt.status.toLowerCase()}`}>
                    {apt.status}
                  </span>
                </td>
                <td className="table-cell">
                  <div className="action-buttons">
                    <button
                      className="action-button"
                      onClick={() => openModal("viewAppointment", apt)}
                    >
                      <Eye size={16} />
                    </button>
                    <button
                      className="action-button"
                      onClick={() => openModal("editAppointment", apt)}
                    >
                      <Edit2 size={16} />
                    </button>
                    <button
                      className="action-button delete"
                      onClick={() => openModal("deleteAppointment", apt)}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Departments Component
function Departments({ departments }) {
  return (
    <div>
      <div className="department-grid">
        {departments.map((dept) => (
          <div key={dept.id} className="department-card">
            <div className="department-card-header">
              <h3 className="department-card-title">{dept.name}</h3>
              <Activity size={24} color="#3b82f6" />
            </div>
            <p className="department-card-head">Head: {dept.head}</p>
            <div className="department-card-stats">
              <div className="department-card-stat">
                <span className="department-card-stat-label">Doctors</span>
                <span className="department-card-stat-value">
                  {dept.doctors}
                </span>
              </div>
              <div className="department-card-stat">
                <span className="department-card-stat-label">Beds</span>
                <span className="department-card-stat-value">{dept.beds}</span>
              </div>
              <div className="department-card-stat">
                <span className="department-card-stat-label">Patients</span>
                <span className="department-card-stat-value">
                  {dept.patients}
                </span>
              </div>
            </div>
            <button className="department-card-button">View Details</button>
          </div>
        ))}
      </div>
    </div>
  );
}

// Modal Component
function Modal({
  modalType,
  selectedItem,
  closeModal,
  onAddPatient,
  onEditPatient,
  onDeletePatient,
  onAddDoctor,
  onEditDoctor,
  onDeleteDoctor,
  onAddAppointment,
  onEditAppointment,
  onDeleteAppointment,
}) {
  const [formData, setFormData] = useState({});

  React.useEffect(() => {
    if (selectedItem) {
      setFormData(selectedItem);
    }
  }, [selectedItem]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (modalType === "addPatient") {
      onAddPatient(formData);
    } else if (modalType === "editPatient") {
      onEditPatient(formData);
    } else if (modalType === "addDoctor") {
      onAddDoctor(formData);
    } else if (modalType === "editDoctor") {
      onEditDoctor(formData);
    } else if (modalType === "addAppointment") {
      onAddAppointment(formData);
    } else if (modalType === "editAppointment") {
      onEditAppointment(formData);
    }
  };

  return (
    <div className="modal-overlay" onClick={closeModal}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 className="modal-title">
            {modalType === "viewPatient" && "Patient Details"}
            {modalType === "addPatient" && "Add New Patient"}
            {modalType === "editPatient" && "Edit Patient"}
            {modalType === "deletePatient" && "Delete Patient"}
            {modalType === "viewDoctor" && "Doctor Details"}
            {modalType === "addDoctor" && "Add New Doctor"}
            {modalType === "editDoctor" && "Edit Doctor"}
            {modalType === "deleteDoctor" && "Delete Doctor"}
            {modalType === "viewAppointment" && "Appointment Details"}
            {modalType === "addAppointment" && "Schedule Appointment"}
            {modalType === "editAppointment" && "Edit Appointment"}
            {modalType === "deleteAppointment" && "Delete Appointment"}
          </h2>
          <button className="close-button" onClick={closeModal}>
            <X size={24} />
          </button>
        </div>

        <div className="modal-body">
          {/* View Patient */}
          {modalType === "viewPatient" && selectedItem && (
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Full Name:</span>
                <span className="detail-value">{selectedItem.name}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Age:</span>
                <span className="detail-value">{selectedItem.age}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Gender:</span>
                <span className="detail-value">{selectedItem.gender}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Blood Group:</span>
                <span className="detail-value">{selectedItem.bloodGroup}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{selectedItem.phone}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{selectedItem.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Address:</span>
                <span className="detail-value">{selectedItem.address}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Condition:</span>
                <span className="detail-value">{selectedItem.condition}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Assigned Doctor:</span>
                <span className="detail-value">{selectedItem.doctor}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Last Visit:</span>
                <span className="detail-value">{selectedItem.lastVisit}</span>
              </div>
            </div>
          )}

          {/* View Doctor */}
          {modalType === "viewDoctor" && selectedItem && (
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Full Name:</span>
                <span className="detail-value">{selectedItem.name}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Specialty:</span>
                <span className="detail-value">{selectedItem.specialty}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Experience:</span>
                <span className="detail-value">{selectedItem.experience}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Phone:</span>
                <span className="detail-value">{selectedItem.phone}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Email:</span>
                <span className="detail-value">{selectedItem.email}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Availability:</span>
                <span className="detail-value">
                  {selectedItem.availability}
                </span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Total Patients:</span>
                <span className="detail-value">{selectedItem.patients}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Rating:</span>
                <span className="detail-value">⭐ {selectedItem.rating}</span>
              </div>
            </div>
          )}

          {/* View Appointment */}
          {modalType === "viewAppointment" && selectedItem && (
            <div className="details-grid">
              <div className="detail-item">
                <span className="detail-label">Appointment ID:</span>
                <span className="detail-value">#{selectedItem.id}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Patient Name:</span>
                <span className="detail-value">{selectedItem.patientName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Doctor Name:</span>
                <span className="detail-value">{selectedItem.doctorName}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Date:</span>
                <span className="detail-value">{selectedItem.date}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Time:</span>
                <span className="detail-value">{selectedItem.time}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Type:</span>
                <span className="detail-value">{selectedItem.type}</span>
              </div>
              <div className="detail-item">
                <span className="detail-label">Status:</span>
                <span className="detail-value">{selectedItem.status}</span>
              </div>
            </div>
          )}

          {/* Add/Edit Patient Form */}
          {(modalType === "addPatient" || modalType === "editPatient") && (
            <form className="form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                className="input"
                value={formData.name || ""}
                onChange={handleInputChange}
                required
              />
              <div className="form-row">
                <input
                  type="number"
                  name="age"
                  placeholder="Age"
                  className="input"
                  value={formData.age || ""}
                  onChange={handleInputChange}
                  required
                />
                <select
                  name="gender"
                  className="input"
                  value={formData.gender || ""}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="input"
                value={formData.phone || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="input"
                value={formData.email || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="address"
                placeholder="Address"
                className="input"
                value={formData.address || ""}
                onChange={handleInputChange}
                required
              />
              <select
                name="bloodGroup"
                className="input"
                value={formData.bloodGroup || ""}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
              <input
                type="text"
                name="condition"
                placeholder="Medical Condition"
                className="input"
                value={formData.condition || ""}
                onChange={handleInputChange}
              />
              <input
                type="text"
                name="doctor"
                placeholder="Assigned Doctor"
                className="input"
                value={formData.doctor || ""}
                onChange={handleInputChange}
              />
              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  {modalType === "addPatient"
                    ? "Add Patient"
                    : "Update Patient"}
                </button>
              </div>
            </form>
          )}

          {/* Add/Edit Doctor Form */}
          {(modalType === "addDoctor" || modalType === "editDoctor") && (
            <form className="form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="name"
                placeholder="Doctor Name"
                className="input"
                value={formData.name || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="specialty"
                placeholder="Specialty (e.g., Cardiology)"
                className="input"
                value={formData.specialty || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="experience"
                placeholder="Experience (e.g., 10 years)"
                className="input"
                value={formData.experience || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number"
                className="input"
                value={formData.phone || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                className="input"
                value={formData.email || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="text"
                name="availability"
                placeholder="Availability (e.g., Mon-Fri 9AM-5PM)"
                className="input"
                value={formData.availability || ""}
                onChange={handleInputChange}
                required
              />
              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  {modalType === "addDoctor" ? "Add Doctor" : "Update Doctor"}
                </button>
              </div>
            </form>
          )}

          {/* Add/Edit Appointment Form */}
          {(modalType === "addAppointment" ||
            modalType === "editAppointment") && (
            <form className="form" onSubmit={handleSubmit}>
              <input
                type="text"
                name="patientName"
                placeholder="Patient Name"
                className="input"
                value={formData.patientName || ""}
                onChange={handleInputChange}
                required
              />
              <select
                name="doctorName"
                className="input"
                value={formData.doctorName || ""}
                onChange={handleInputChange}
                required
              >
                <option value="">Select Doctor</option>
                <option value="Dr.Ramanamurthy">
                  Dr.Ramanamurthy (Cardiology)
                </option>
                <option value="Dr.B.Srinivasarao">
                  Dr.B.Srinivasarao (Neurology)
                </option>
                <option value="Dr.LaxmiNarayana">
                  Dr.LaxmiNarayana (Pediatrics)
                </option>
                <option value="Dr.Vidyasagar">
                  Dr.Vidyasagar (Orthopedics)
                </option>
              </select>
              <input
                type="date"
                name="date"
                className="input"
                value={formData.date || ""}
                onChange={handleInputChange}
                required
              />
              <input
                type="time"
                name="time"
                className="input"
                value={formData.time || ""}
                onChange={handleInputChange}
                required
              />
              <select
                name="type"
                className="input"
                value={formData.type || ""}
                onChange={handleInputChange}
                required
              >
                <option value="">Appointment Type</option>
                <option value="Consultation">Consultation</option>
                <option value="Follow-up">Follow-up</option>
                <option value="Checkup">Checkup</option>
                <option value="Emergency">Emergency</option>
                <option value="Surgery">Surgery</option>
              </select>
              {modalType === "editAppointment" && (
                <select
                  name="status"
                  className="input"
                  value={formData.status || ""}
                  onChange={handleInputChange}
                  required
                >
                  <option value="">Select Status</option>
                  <option value="Scheduled">Scheduled</option>
                  <option value="Confirmed">Confirmed</option>
                  <option value="Urgent">Urgent</option>
                  <option value="Completed">Completed</option>
                </select>
              )}
              <textarea
                name="notes"
                placeholder="Notes (optional)"
                className="textarea"
                value={formData.notes || ""}
                onChange={handleInputChange}
              />
              <div className="form-actions">
                <button
                  type="button"
                  className="cancel-button"
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button type="submit" className="submit-button">
                  {modalType === "addAppointment"
                    ? "Schedule Appointment"
                    : "Update Appointment"}
                </button>
              </div>
            </form>
          )}

          {/* Delete Confirmation */}
          {(modalType === "deletePatient" ||
            modalType === "deleteDoctor" ||
            modalType === "deleteAppointment") &&
            selectedItem && (
              <div>
                <p
                  style={{
                    marginBottom: "24px",
                    fontSize: "15px",
                    color: "#6b7280",
                  }}
                >
                  Are you sure you want to delete this{" "}
                  {modalType.replace("delete", "").toLowerCase()}? This action
                  cannot be undone.
                </p>
                {modalType === "deletePatient" && (
                  <p style={{ marginBottom: "24px", fontWeight: "600" }}>
                    Patient: {selectedItem.name}
                  </p>
                )}
                {modalType === "deleteDoctor" && (
                  <p style={{ marginBottom: "24px", fontWeight: "600" }}>
                    Doctor: {selectedItem.name}
                  </p>
                )}
                {modalType === "deleteAppointment" && (
                  <p style={{ marginBottom: "24px", fontWeight: "600" }}>
                    Appointment: {selectedItem.patientName} with{" "}
                    {selectedItem.doctorName}
                  </p>
                )}
                <div className="form-actions">
                  <button
                    type="button"
                    className="cancel-button"
                    onClick={closeModal}
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    className="submit-button"
                    style={{ backgroundColor: "#ef4444" }}
                    onClick={() => {
                      if (modalType === "deletePatient")
                        onDeletePatient(selectedItem.id);
                      else if (modalType === "deleteDoctor")
                        onDeleteDoctor(selectedItem.id);
                      else if (modalType === "deleteAppointment")
                        onDeleteAppointment(selectedItem.id);
                    }}
                  >
                    Delete
                  </button>
                </div>
              </div>
            )}
        </div>
      </div>
    </div>
  );
}
