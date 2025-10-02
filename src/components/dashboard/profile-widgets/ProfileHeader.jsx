import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontal, Eye, Image as ImageIcon } from "lucide-react";

const ProfileHeader = ({ user }) => {
  const userInitials =
    (user.firstName?.charAt(0) || "") +
    (user.lastName?.charAt(0) || user.email.charAt(0) || "U").toUpperCase();

  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
      <div className="flex items-center justify-between mb-4">
        <Avatar className="w-20 h-20 border-4 border-gray-100">
          <AvatarImage
            src={`https://avatar.vercel.sh/${user.email}`}
            alt={user.firstName}
          />
          <AvatarFallback className="text-2xl">{userInitials}</AvatarFallback>
        </Avatar>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full">
              <MoreHorizontal />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem>
              <Eye className="mr-2 h-4 w-4" />
              <span>View Public Profile</span>
            </DropdownMenuItem>
            <DropdownMenuItem>
              <ImageIcon className="mr-2 h-4 w-4" />
              <span>Change Picture</span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <h2 className="text-2xl font-bold text-gray-900">
        {user.firstName} {user.lastName}
      </h2>
      <p className="text-gray-500">
        {user.professionalTitle || "Architecture Enthusiast"}
      </p>
    </div>
  );
};

export default ProfileHeader;
