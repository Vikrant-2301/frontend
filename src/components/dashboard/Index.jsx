"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";

export default function Dashboard() {
  const router = useRouter();
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: "",
    email: "",
    firstName: "",
    lastName: "",
    professionalTitle: "",
    currentLocation: "",
    phoneNumber: "",
    yearOfGraduation: "",
    nameOfOrganisation: "",
  });
  const [userId, setUserId] = useState("");

  useEffect(() => {
    const role = localStorage.getItem("role");
    const userEmail = localStorage.getItem("email");

    if (role !== "user") {
      router.push("/");
    } else {
      setIsAuthorized(true);
      setUserId(localStorage.getItem("userId") || "");

      // Fetch user data by email
      const fetchUserData = async () => {
        try {
          const response = await fetch(
            `https://backend-09d7.onrender.com/api/v1/auth/users/${userEmail}`
          );
          if (!response.ok) {
            throw new Error("Failed to fetch user data");
          }
          const userData = await response.json();
          console.log("🚀🚀🚀 ~ fetchUserData ~ userData:", userData);

          setUser({
            name: `${userData.firstName} ${userData.lastName}`,
            email: userData.email,
            firstName: userData.firstName,
            lastName: userData.lastName,
            professionalTitle: userData.professionalTitle,
            currentLocation: userData.currentLocation,
            phoneNumber: userData.phoneNumber,
            yearOfGraduation: userData.yearOfGraduation,
            nameOfOrganisation: userData.nameOfOrganisation,
          });

          // Update local storage with fetched data
          localStorage.setItem("firstName", userData.firstName);
          localStorage.setItem("lastName", userData.lastName);
          localStorage.setItem("professionalTitle", userData.professionalTitle);
          localStorage.setItem("currentLocation", userData.currentLocation);
          localStorage.setItem("phoneNumber", userData.phoneNumber);
          localStorage.setItem("yearOfGraduation", userData.yearOfGraduation);
          localStorage.setItem(
            "nameOfOrganisation",
            userData.nameOfOrganisation
          );
        } catch (error) {
          console.error("Error fetching user data:", error);
        }
      };

      fetchUserData();
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.clear(); // Clear local storage
    router.push("/"); // Redirect to the root path
  };

  const handleEdit = () => {
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      const userEmailLocal = localStorage.getItem("email");

      const updatedUser = {
        ...user,
        name: `${user.firstName} ${user.lastName}`.trim(),
      };
      const response = await fetch(
        `https://backend-09d7.onrender.com/api/v1/auth/edit/users?email=${userEmailLocal}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updatedUser),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Failed to update profile");
      }

      const data = await response.json();
      setUser(data);
      setIsEditing(false);

      // Update local storage with new data
      localStorage.setItem("firstName", data.firstName);
      localStorage.setItem("lastName", data.lastName);
      localStorage.setItem("professionalTitle", data.professionalTitle);
      localStorage.setItem("currentLocation", data.currentLocation);
      localStorage.setItem("phoneNumber", data.phoneNumber);
      localStorage.setItem("yearOfGraduation", data.yearOfGraduation);
      localStorage.setItem("nameOfOrganisation", data.nameOfOrganisation);

      alert("Profile updated successfully!");
    } catch (error) {
      console.error("Error updating profile:", error);
      alert(error.message || "Something went wrong. Please try again.");
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  if (!isAuthorized) {
    return null;
  }

  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <div className="grid auto-rows-min gap-4 md:grid-cols-3">
        <div className="aspect-video rounded-xl bg-muted/50" />
        <div className="aspect-video rounded-xl bg-muted/50" />
        <div className="aspect-video rounded-xl bg-muted/50" />
      </div>
      <div className="min-h-[100vh] flex-1 rounded-xl bg-muted/50 md:min-h-min">
        <Card className="w-full max-w-2xl mx-auto mt-8">
          <CardHeader>
            <CardTitle>Profile</CardTitle>
            <CardDescription>
              View and manage your profile information.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <Avatar>
                  <AvatarImage
                    src="https://github.com/shadcn.png"
                    alt="@shadcn"
                  />
                  <AvatarFallback>
                    {user.name ? user.name.charAt(0) : ""}
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium leading-none">
                    {user.name}
                  </p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="firstName">First Name</Label>
                <Input
                  id="firstName"
                  name="firstName"
                  value={user.firstName}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName">Last Name</Label>
                <Input
                  id="lastName"
                  name="lastName"
                  value={user.lastName}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="professionalTitle">Professional Title</Label>
                <Input
                  id="professionalTitle"
                  name="professionalTitle"
                  value={user.professionalTitle}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="currentLocation">Current Location</Label>
                <Input
                  id="currentLocation"
                  name="currentLocation"
                  value={user.currentLocation}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phoneNumber">Phone Number</Label>
                <Input
                  id="phoneNumber"
                  name="phoneNumber"
                  value={user.phoneNumber}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="yearOfGraduation">Year of Graduation</Label>
                <Input
                  id="yearOfGraduation"
                  name="yearOfGraduation"
                  value={user.yearOfGraduation}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="nameOfOrganisation">Name of Organisation</Label>
                <Input
                  id="nameOfOrganisation"
                  name="nameOfOrganisation"
                  value={user.nameOfOrganisation}
                  onChange={handleChange}
                  readOnly={!isEditing}
                />
              </div>
              <div className="flex justify-end gap-2">
                {isEditing ? (
                  <>
                    <Button
                      onClick={() => setIsEditing(false)}
                      variant="outline"
                    >
                      Cancel
                    </Button>
                    <Button onClick={handleSave} variant="default">
                      Save
                    </Button>
                  </>
                ) : (
                  <Button onClick={handleEdit} variant="default">
                    Edit
                  </Button>
                )}
                <Button onClick={handleLogout} variant="destructive">
                  Logout
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
