"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import toast from "react-hot-toast";
import { FileInput } from "@/components/ui/file-input";

export default function Dashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    firstName: "",
    lastName: "",
    email: "",
    profilePicture: "",
    professionalTitle: "",
    currentLocation: "",
    phoneNumber: "",
    yearOfGraduation: "",
    nameOfOrganisation: "",
    role: "",
  });

  const [passwordData, setPasswordData] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [adminData, setAdminData] = useState({
    userEmailToPromote: "",
  });

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userEmail = localStorage.getItem("email");

    if (role !== "user" && role !== "admin") {
      // Allow admins to access their dashboard too
      router.push("/");
    } else {
      setIsAuthorized(true);
      if (userEmail) {
        fetchUserData(userEmail);
      }
    }
  }, [router]);

  const fetchUserData = async (email) => {
    try {
      const res = await fetch(
        `https://backend-09d7.onrender.com/api/v1/auth/users/${email}`
      );
      if (!res.ok) throw new Error("Failed to fetch user data");
      const userData = await res.json();
      setUser({ ...userData });
    } catch (error) {
      console.error("Error fetching user:", error);
      toast.error("Could not load user data.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));
  };

  const handleSave = async () => {
    try {
      const res = await fetch(
        `https://backend-09d7.onrender.com/api/v1/auth/users?email=${user.email}`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user),
        }
      );
      if (!res.ok) throw new Error("Update failed");
      const data = await res.json();
      setUser(data);
      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      toast.error("Update failed!");
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    router.push("/");
  };

  const handleProfilePictureChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePic", file);

    try {
      const token = localStorage.getItem("token");
      const res = await fetch(
        "https://backend-09d7.onrender.com/api/v1/auth/upload-profile-picture",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      if (!res.ok) throw new Error("Upload failed");

      const data = await res.json();
      setUser((prev) => ({ ...prev, profilePicture: data.url }));
      toast.success("Profile picture updated!");
    } catch (error) {
      console.error("Error uploading profile picture:", error);
      toast.error("Failed to upload profile picture");
    }
  };

  const handlePasswordUpdate = async () => {
    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error("New passwords don't match!");
      return;
    }

    try {
      const res = await fetch(
        "https://backend-09d7.onrender.com/api/v1/auth/update-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            email: user.email,
            currentPassword: passwordData.currentPassword,
            newPassword: passwordData.newPassword,
          }),
        }
      );

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to update password");
      }

      toast.success("Password updated successfully!");
      setPasswordData({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (error) {
      toast.error(error.message || "Failed to update password");
    }
  };

  const handleForgotPassword = async () => {
    try {
      const res = await fetch(
        "https://backend-09d7.onrender.com/api/v1/auth/reset-password",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: user.email }),
        }
      );

      if (!res.ok) throw new Error("Failed to send reset email");
      toast.success("Password reset email sent!");
    } catch (error) {
      toast.error("Failed to send reset email");
    }
  };

  const handleAssignAdmin = async () => {
    try {
      const res = await fetch(
        "https://backend-09d7.onrender.com/api/v1/auth/assign-admin",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("token")}`,
          },
          body: JSON.stringify({ userEmail: adminData.userEmailToPromote }),
        }
      );

      if (!res.ok) throw new Error("Failed to assign admin role");
      toast.success("Admin role assigned successfully!");
      setAdminData({ userEmailToPromote: "" });
    } catch (error) {
      toast.error("Failed to assign admin role");
    }
  };

  if (!isAuthorized) return null; // Or a loading spinner

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-8">
        <div className="flex items-center gap-6">
          <Avatar className="w-24 h-24">
            <AvatarImage
              src={user.profilePicture || "https://github.com/shadcn.png"}
              alt={user.firstName}
            />
            <AvatarFallback>{user.firstName?.charAt(0)}</AvatarFallback>
          </Avatar>
          <div>
            <h1 className="text-3xl font-bold">
              {user.firstName} {user.lastName}
            </h1>
            <p className="text-muted-foreground text-sm">{user.email}</p>
          </div>
        </div>
        <div className="flex gap-2 mt-4 md:mt-0">
          {isEditing ? (
            <>
              <Button variant="outline" onClick={() => setIsEditing(false)}>
                Cancel
              </Button>
              <Button onClick={handleSave}>Save</Button>
            </>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit Profile</Button>
          )}
          <Button variant="ghost" onClick={handleLogout}>
            Logout
          </Button>
        </div>
      </div>

      <Tabs defaultValue="profile" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="submission">Submission</TabsTrigger>
          <TabsTrigger value="products">My Products</TabsTrigger>
          {user.role === "admin" && (
            <TabsTrigger value="admin">Admin Panel</TabsTrigger>
          )}
        </TabsList>

        <TabsContent value="profile">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              "firstName",
              "lastName",
              "professionalTitle",
              "currentLocation",
              "phoneNumber",
              "yearOfGraduation",
              "nameOfOrganisation",
            ].map((field) => (
              <div key={field}>
                <Label htmlFor={field} className="mb-1 block">
                  {field
                    .replace(/([A-Z])/g, " $1")
                    .replace(/^./, (c) => c.toUpperCase())}
                </Label>
                <Input
                  id={field}
                  name={field}
                  value={user[field] || ""}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
            ))}
          </div>

          {isEditing && (
            <div className="mt-6 max-w-md">
              <Label className="mb-2 block">Update Profile Picture</Label>
              <FileInput onChange={handleProfilePictureChange} />
            </div>
          )}
        </TabsContent>

        <TabsContent value="security">
          <div className="space-y-4 max-w-sm">
            <div>
              <Label htmlFor="currentPassword">Current Password</Label>
              <Input
                type="password"
                id="currentPassword"
                value={passwordData.currentPassword}
                onChange={(e) =>
                  setPasswordData((prev) => ({
                    ...prev,
                    currentPassword: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <Label htmlFor="newPassword">New Password</Label>
              <Input
                type="password"
                id="newPassword"
                value={passwordData.newPassword}
                onChange={(e) =>
                  setPasswordData((prev) => ({
                    ...prev,
                    newPassword: e.target.value,
                  }))
                }
              />
            </div>
            <div>
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <Input
                type="password"
                id="confirmPassword"
                value={passwordData.confirmPassword}
                onChange={(e) =>
                  setPasswordData((prev) => ({
                    ...prev,
                    confirmPassword: e.target.value,
                  }))
                }
              />
            </div>
            <div className="flex gap-4 pt-2">
              <Button onClick={handlePasswordUpdate}>Update Password</Button>
              <Button
                variant="link"
                onClick={handleForgotPassword}
                className="px-0"
              >
                Forgot Password?
              </Button>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="submission">
          <div className="h-[75vh] border rounded-lg overflow-hidden">
            <iframe
              src="https://docs.google.com/forms/d/e/1FAIpQLSddhb7eXAt__0KT8hli3-_NNqnupjeqVQx3uqHct7EbNbk9Tg/viewform?embedded=true"
              width="100%"
              height="100%"
              frameBorder="0"
              marginHeight={0}
              marginWidth={0}
              className="rounded-lg"
              title="Submission Form"
            />
          </div>
        </TabsContent>

        <TabsContent value="products">
          <div>
            <h2 className="text-xl font-semibold mb-2">Your Products</h2>
            <p className="text-gray-600">Download your purchased items here.</p>
            {/* Product list would be mapped and rendered here */}
          </div>
        </TabsContent>

        {user.role === "admin" && (
          <TabsContent value="admin">
            <div className="space-y-4 max-w-sm">
              <div>
                <Label htmlFor="userEmailToPromote">
                  User Email to Promote to Admin
                </Label>
                <Input
                  type="email"
                  id="userEmailToPromote"
                  value={adminData.userEmailToPromote}
                  onChange={(e) =>
                    setAdminData((prev) => ({
                      ...prev,
                      userEmailToPromote: e.target.value,
                    }))
                  }
                />
              </div>
              <Button onClick={handleAssignAdmin}>Assign Admin Role</Button>
            </div>
          </TabsContent>
        )}
      </Tabs>
    </div>
  );
}
