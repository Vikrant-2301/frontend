import {
  User,
  Mail,
  Phone,
  Briefcase,
  GraduationCap,
  Building,
  MapPin,
  Pencil,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-start py-3">
    <div className="flex items-center gap-4">
      <div className="p-2 bg-gray-100 rounded-md text-gray-600">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{label}</p>
        <p className="font-semibold text-gray-800 break-words">
          {value || "Not provided"}
        </p>
      </div>
    </div>
  </div>
);

const DetailedInfoCard = ({ user, onEdit }) => {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-bold text-gray-900">
          Detailed Information
        </h3>
        <Button variant="ghost" size="sm" onClick={onEdit}>
          <Pencil size={16} className="mr-2" />
          Edit Profile
        </Button>
      </div>
      <div className="divide-y divide-gray-100">
        <InfoItem
          icon={<User size={18} />}
          label="Full Name"
          value={`${user.firstName} ${user.lastName}`}
        />
        <InfoItem
          icon={<Mail size={18} />}
          label="Email Address"
          value={user.email}
        />
        <InfoItem
          icon={<Phone size={18} />}
          label="Contact Number"
          value={user.phoneNumber}
        />
        <InfoItem
          icon={<Briefcase size={18} />}
          label="Designation"
          value={user.professionalTitle}
        />
        <InfoItem
          icon={<MapPin size={18} />}
          label="Location"
          value={user.currentLocation}
        />
        <InfoItem
          icon={<Building size={18} />}
          label="Organisation/College"
          value={user.nameOfOrganisation}
        />
        <InfoItem
          icon={<GraduationCap size={18} />}
          label="Year of Graduation"
          value={user.yearOfGraduation}
        />
      </div>
    </div>
  );
};

export default DetailedInfoCard;
