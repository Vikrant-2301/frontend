"use client";
import React, { useState } from "react";
import { FaSpinner } from "react-icons/fa";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    academicYear: "",
    dob: "",
    collegeName: "",
    phoneNumber: "",
    registrationType: "individual", // New field for registration type
    teamSize: "", // New field for team size
    teamMembers: [] // New field for team members' data
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email) => {
    return String(email)
      .toLowerCase()
      .match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/);
  };

  const validatePhone = (phone) => {
    return phone.match(/^\d{10}$/);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    // Real-time validation
    const newErrors = { ...errors };
    switch (name) {
      case "email":
        if (!validateEmail(value)) {
          newErrors.email = "Please enter a valid email address";
        } else {
          delete newErrors.email;
        }
        break;
      case "phoneNumber":
        if (!validatePhone(value)) {
          newErrors.phoneNumber = "Phone number must be 10 digits";
        } else {
          delete newErrors.phoneNumber;
        }
        break;
      case "fullName":
        if (value.length < 3) {
          newErrors.fullName = "Name must be at least 3 characters long";
        } else {
          delete newErrors.fullName;
        }
        break;
      default:
        break;
    }
    setErrors(newErrors);
  };

  const handleTeamMemberChange = (index, e) => {
    const { name, value } = e.target;
    const newTeamMembers = [...formData.teamMembers];
    newTeamMembers[index] = {
      ...newTeamMembers[index],
      [name]: value
    };
    setFormData({ ...formData, teamMembers: newTeamMembers });
  };

  const handleRegistrationTypeChange = (e) => {
    const { value } = e.target;
    setFormData({ ...formData, registrationType: value, teamSize: "", teamMembers: [] });
  };

  const handleTeamSizeChange = (e) => {
    const size = e.target.value;
    const teamMembers = Array.from({ length: size }, () => ({ fullName: "", email: "", phoneNumber: "" }));
    setFormData({ ...formData, teamSize: size, teamMembers });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
  
    const newErrors = {};
    if (formData.registrationType === "individual") {
      // Existing validation logic for individual
    } else {
      // Validate team members
      formData.teamMembers.forEach((member, index) => {
        if (!member.fullName) newErrors[`teamMember${index}FullName`] = "Name is required";
        if (!validateEmail(member.email)) newErrors[`teamMember${index}Email`] = "Valid email is required";
        if (!validatePhone(member.phoneNumber)) newErrors[`teamMember${index}PhoneNumber`] = "Valid phone number is required";
      });
    }
  
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsLoading(false);
      return;
    }
  
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));
      console.log("Form submitted:", formData);
      // Reset form
      setFormData({
        fullName: "",
        email: "",
        academicYear: "",
        dob: "",
        collegeName: "",
        phoneNumber: "",
        course:"",
        registrationType: "individual",
        teamSize: "",
        teamMembers: []
      });
    } catch (error) {
      console.error("Submission error:", error);
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white rounded-lg shadow-xl p-8 w-full max-w-4xl transition-all duration-300 transform hover:scale-[1.02]">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">Student Registration</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Registration Type Field */}
            <div className="space-y-2">
              <label htmlFor="registrationType" className="block text-sm font-medium text-gray-700">
                Register As
              </label>
              <select
                id="registrationType"
                name="registrationType"
                value={formData.registrationType}
                onChange={handleRegistrationTypeChange}
                className={`w-full px-4 py-2 rounded-md border ${errors.registrationType ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                aria-label="Registration Type"
              >
                <option value="individual">Individual</option>
                <option value="team">Team</option>
              </select>
            </div>

            {formData.registrationType === "team" && (
              <div className="space-y-2">
                <label htmlFor="teamSize" className="block text-sm font-medium text-gray-700">
                  Number of Team Members
                </label>
                <select
                  id="teamSize"
                  name="teamSize"
                  value={formData.teamSize}
                  onChange={handleTeamSizeChange}
                  className={`w-full px-4 py-2 rounded-md border ${errors.teamSize ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
                  aria-label="Team Size"
                >
                  <option value="">Select Size</option>
                  <option value="2">2 Members</option>
                  <option value="3">3 Members</option>
                  <option value="4">4 Members</option>
                </select>
                {errors.teamSize && (
                  <p className="text-red-500 text-sm" role="alert">{errors.teamSize}</p>
                )}
              </div>
            )}

            {/* Individual Fields */}
{formData.registrationType === "individual" && (
  <>
    {/* Full Name Field */}
    <div className="space-y-2">
      <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">
        Full Name
      </label>
      <input
        type="text"
        id="fullName"
        name="fullName"
        value={formData.fullName}
        onChange={handleInputChange}
        className={`w-full px-4 py-2 rounded-md border ${errors.fullName ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label="Full Name"
        aria-invalid={errors.fullName ? "true" : "false"}
      />
      {errors.fullName && (
        <p className="text-red-500 text-sm" role="alert">{errors.fullName}</p>
      )}
    </div>

    {/* Email Field */}
    <div className="space-y-2">
      <label htmlFor="email" className="block text-sm font-medium text-gray-700">
        Email Address
      </label>
      <input
        type="email"
        id="email"
        name="email"
        value={formData.email}
        onChange={handleInputChange}
        className={`w-full px-4 py-2 rounded-md border ${errors.email ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label="Email Address"
        aria-invalid={errors.email ? "true" : "false"}
        list="email-suggestions"
      />
      <datalist id="email-suggestions">
        <option value="@gmail.com" />
        <option value="@yahoo.com" />
        <option value="@outlook.com" />
      </datalist>
      {errors.email && (
        <p className="text-red-500 text-sm" role="alert">{errors.email}</p>
      )}
    </div>

    {/* Date of Birth Field */}
    <div className="space-y-2">
      <label htmlFor="dob" className="block text-sm font-medium text-gray-700">
        Date of Birth
      </label>
      <input
        type="date"
        id="dob"
        name="dob"
        value={formData.dob}
        onChange={handleInputChange}
        className={`w-full px-4 py-2 rounded-md border ${errors.dob ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label="Date of Birth"
      />
      {errors.dob && (
        <p className="text-red-500 text-sm" role="alert">{errors.dob}</p>
      )}
    </div>


    {/* Course */}
    <div className="space-y-2">
    <label htmlFor="course" className="block text-sm font-medium text-gray-700">
  Course
</label>
<div className="flex items-center">
  <select
    id="course"
    name="course"
    value={formData.course}
    onChange={handleInputChange}
    className={`w-full px-4 py-2 rounded-md border ${errors.course ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
    aria-label="Course"
  >
    <option value="">Select Your Course</option>
    <option value="1">Diploma</option>
    <option value="2">B.Arch.</option>
    <option value="3">M.Arch.</option>
    
  </select>
  
</div>
{errors.course && (
  <p className="text-red-500 text-sm" role="alert">{errors.course}</p>
)}

    </div>

    {/* Academic Year Field */}
    <div className="space-y-2">
    <label htmlFor="academicYear" className="block text-sm font-medium text-gray-700">
  Academic Year
</label>
<div className="flex items-center">
  <select
    id="academicYear"
    name="academicYear"
    value={formData.academicYear}
    onChange={handleInputChange}
    className={`w-full px-4 py-2 rounded-md border ${errors.academicYear ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
    aria-label="Academic Year"
  >
    <option value="">Select Academic Year</option>
    <option value="1">1st Year</option>
    <option value="2">2nd Year</option>
    <option value="3">3rd Year</option>
    <option value="4">4th Year</option>
    <option value="5">5th Year</option>
  </select>
 
</div>
{errors.academicYear && (
  <p className="text-red-500 text-sm" role="alert">{errors.academicYear}</p>
)}

    </div>

    
    {/* College Name Field */}
    <div className="space-y-2">
      <label htmlFor="collegeName" className="block text-sm font-medium text-gray-700">
        College Name
      </label>
      <input
        type="text"
        id="collegeName"
        name="collegeName"
        value={formData.collegeName}
        onChange={handleInputChange}
        className={`w-full px-4 py-2 rounded-md border ${errors.collegeName ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label="College Name"
      />
      {errors.collegeName && (
        <p className="text-red-500 text-sm" role="alert">{errors.collegeName}</p>
      )}
    </div>

    {/* Phone Number Field */}
    <div className="space-y-2">
      <label htmlFor="phoneNumber" className="block text-sm font-medium text-gray-700">
        Phone Number
      </label>
      <input
        type="tel"
        id="phoneNumber"
        name="phoneNumber"
        value={formData.phoneNumber}
        onChange={handleInputChange}
        className={`w-full px-4 py-2 rounded-md border ${errors.phoneNumber ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label="Phone Number"
      />
      {errors.phoneNumber && (
        <p className="text-red-500 text-sm" role="alert">{errors.phoneNumber}</p>
      )}
    </div>
  </>
)}


            {/* Team Member Fields */}
{formData.registrationType === "team" && formData.teamMembers.map((member, index) => (
  <div key={index} className="space-y-4">
    <h3 className="text-lg font-semibold">Team Member {index + 1}</h3>

    {/* Full Name Field */}
    <div className="space-y-2">
      <label htmlFor={`teamMember${index}FullName`} className="block text-sm font-medium text-gray-700">
        Full Name
      </label>
      <input
        type="text"
        id={`teamMember${index}FullName`}
        name="fullName"
        value={member.fullName}
        onChange={(e) => handleTeamMemberChange(index, e)}
        className={`w-full px-4 py-2 rounded-md border ${errors[`teamMember${index}FullName`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label={`Team Member ${index + 1} Full Name`}
      />
      {errors[`teamMember${index}FullName`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMember${index}FullName`]}</p>
      )}
    </div>

    {/* Email Address Field */}
    <div className="space-y-2">
      <label htmlFor={`teamMember${index}Email`} className="block text-sm font-medium text-gray-700">
        Email Address
      </label>
      <input
        type="email"
        id={`teamMember${index}Email`}
        name="email"
        value={member.email}
        onChange={(e) => handleTeamMemberChange(index, e)}
        className={`w-full px-4 py-2 rounded-md border ${errors[`teamMember${index}Email`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label={`Team Member ${index + 1} Email Address`}
      />
      {errors[`teamMember${index}Email`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMember${index}Email`]}</p>
      )}
    </div>

    {/* Date of Birth Field */}
    <div className="space-y-2">
      <label htmlFor={`teamMembers${index}Dob`} className="block text-sm font-medium text-gray-700">
        Date of Birth
      </label>
      <input
        type="date"
        id={`teamMembers${index}Dob`}
        name="dob"
        value={member.dob}
        onChange={(e) => handleTeamMemberChange(index, e)}
        className={`w-full px-4 py-2 rounded-md border ${errors[`teamMembers${index}Dob`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label={`Team Member ${index + 1} Date of Birth`}
      />
      {errors[`teamMembers${index}Dob`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}Dob`]}</p>
      )}
    </div>

    {/* Course */}
    <div className="space-y-2">
      <label htmlFor={`teamMembers${index}Course`} className="block text-sm font-medium text-gray-700">
        Course
      </label>
      <div className="flex items-center">
        <select
          id={`teamMembers${index}Course`}
          name="course"
          value={member.course}
          onChange={(e) => handleTeamMemberChange(index, e)}
          className={`w-full px-4 py-2 rounded-md border ${errors[`teamMembers${index}Course`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
          aria-label={`Team Member ${index + 1} Course`}
        >
          <option value="">Select Your Course</option>
    <option value="1">Diploma</option>
    <option value="2">B.Arch.</option>
    <option value="3">M.Arch.</option>
        </select>
        
      </div>
      {errors[`teamMembers${index}AcademicYear`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}AcademicYear`]}</p>
      )}
    </div>

    {/* Academic Year Field */}
    <div className="space-y-2">
      <label htmlFor={`teamMembers${index}AcademicYear`} className="block text-sm font-medium text-gray-700">
        Academic Year
      </label>
      <div className="flex items-center">
        <select
          id={`teamMembers${index}AcademicYear`}
          name="academicYear"
          value={member.academicYear}
          onChange={(e) => handleTeamMemberChange(index, e)}
          className={`w-full px-4 py-2 rounded-md border ${errors[`teamMembers${index}AcademicYear`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
          aria-label={`Team Member ${index + 1} Academic Year`}
        >
          <option value="">Select Academic Year</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
          <option value="5">5th Year</option>
        </select>
        
      </div>
      {errors[`teamMembers${index}AcademicYear`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}AcademicYear`]}</p>
      )}
    </div>

    {/* College Name Field */}
    <div className="space-y-2">
      <label htmlFor={`teamMembers${index}CollegeName`} className="block text-sm font-medium text-gray-700">
        College Name
      </label>
      <input
        type="text"
        id={`teamMembers${index}CollegeName`}
        name="collegeName"
        value={member.collegeName}
        onChange={(e) => handleTeamMemberChange(index, e)}
        className={`w-full px-4 py-2 rounded-md border ${errors[`teamMembers${index}CollegeName`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label={`Team Member ${index + 1} College Name`}
      />
      {errors[`teamMembers${index}CollegeName`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMembers${index}CollegeName`]}</p>
      )}
    </div>


    {/* Phone Number Field */}
    <div className="space-y-2">
      <label htmlFor={`teamMember${index}PhoneNumber`} className="block text-sm font-medium text-gray-700">
        Phone Number
      </label>
      <input
        type="tel"
        id={`teamMember${index}PhoneNumber`}
        name="phoneNumber"
        value={member.phoneNumber}
        onChange={(e) => handleTeamMemberChange(index, e)}
        className={`w-full px-4 py-2 rounded-md border ${errors[`teamMember${index}PhoneNumber`] ? 'border-red-500' : 'border-gray-300'} focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300`}
        aria-label={`Team Member ${index + 1} Phone Number`}
      />
      {errors[`teamMember${index}PhoneNumber`] && (
        <p className="text-red-500 text-sm" role="alert">{errors[`teamMember${index}PhoneNumber`]}</p>
      )}
    </div>

    

    
    
  </div>
))}


          </div>

          <button
            type="submit"
            className={`w-full bg-blue-600 text-white px-4 py-2 rounded-md font-medium transition-all duration-300 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50 ${
              isLoading ? "opacity-75 cursor-not-allowed" : ""
            }`}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="flex items-center justify-center">
                <FaSpinner className="animate-spin mr-2" />
                Submitting...
              </span>
            ) : (
              "Submit"
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RegistrationForm;
