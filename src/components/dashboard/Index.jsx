"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/useAuth";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import toast from "react-hot-toast";
import {
  Loader2,
  User,
  Shield,
  LogOut,
  FileUp,
  Package,
  ExternalLink,
  Download,
  AlertTriangle,
} from "lucide-react";
import { motion } from "framer-motion";
import ComingSoon from "../ui/comingsoon";
import Loader from "../blocks/Global/loader";
import { updateUser, updatePassword } from "@/hooks/api";
import { products } from "@/components/products/ProductData"; // Import products for the "My Products" section
import UserDashboard from "./UserDashboard";

// --- PROFILE EDITING PANEL ---
const ProfilePanel = ({ user, setUserData }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [localUser, setLocalUser] = useState(user);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setLocalUser(user);
  }, [user]);

  const handleSave = async () => {
    setLoading(true);
    try {
      const updatedUser = await updateUser({
        username: localUser.username,
        firstName: localUser.firstName,
        lastName: localUser.lastName,
        professionalTitle: localUser.professionalTitle,
        currentLocation: localUser.currentLocation,
        phoneNumber: localUser.phoneNumber,
        yearOfGraduation: localUser.yearOfGraduation,
        nameOfOrganisation: localUser.nameOfOrganisation,
      });
      setUserData(updatedUser);
      setLocalUser(updatedUser);
      setIsEditing(false);
      toast.success("Profile updated successfully!");
    } catch (error) {
      toast.error(error.response?.data?.error || "Profile update failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <CardTitle>Personal Information</CardTitle>
          <CardDescription>Update your personal details.</CardDescription>
        </div>
        {isEditing ? (
          <div className="flex gap-2 w-full sm:w-auto">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setIsEditing(false);
                setLocalUser(user);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1" disabled={loading}>
              {loading ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                "Save"
              )}
            </Button>
          </div>
        ) : (
          <Button
            onClick={() => setIsEditing(true)}
            className="w-full sm:w-auto"
          >
            Edit Profile
          </Button>
        )}
      </CardHeader>
      <CardContent>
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
            <div key={field} className="space-y-2">
              <Label htmlFor={field} className="capitalize">
                {field.replace(/([A-Z])/g, " $1")}
              </Label>
              <Input
                id={field}
                name={field}
                value={localUser[field] || ""}
                onChange={(e) =>
                  setLocalUser((prev) => ({
                    ...prev,
                    [e.target.name]: e.target.value,
                  }))
                }
                readOnly={!isEditing}
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

// --- PASSWORD UPDATE PANEL ---
const SecurityPanel = () => {
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      toast.error("New passwords do not match.");
      return;
    }
    setLoading(true);
    try {
      await updatePassword({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success("Password updated successfully!");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    } catch (err) {
      toast.error(err.response?.data?.error || "Failed to update password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Change Password</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4 max-w-md">
          {/* Form fields for current, new, and confirm password */}
          <div className="space-y-2">
            <Label htmlFor="currentPassword">Current Password</Label>
            <Input
              id="currentPassword"
              name="currentPassword"
              type="password"
              value={passwordForm.currentPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  currentPassword: e.target.value,
                }))
              }
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="newPassword">New Password</Label>
            <Input
              id="newPassword"
              name="newPassword"
              type="password"
              value={passwordForm.newPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  newPassword: e.target.value,
                }))
              }
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">Confirm New Password</Label>
            <Input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={passwordForm.confirmPassword}
              onChange={(e) =>
                setPasswordForm((prev) => ({
                  ...prev,
                  confirmPassword: e.target.value,
                }))
              }
              required
            />
          </div>
          <Button type="submit" disabled={loading}>
            {loading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              "Update Password"
            )}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
};

// --- "MY PRODUCTS" PANEL ---
const MyProductsPanel = ({ userId }) => {
  const [purchased, setPurchased] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!userId) return;
      try {
        // In a real app, this would be an API call: await fetchUserOrders(userId);
        // For this demo, we'll simulate it by checking localStorage
        const allOrders = JSON.parse(
          localStorage.getItem("userOrders") || "{}"
        );
        const userOrders = allOrders[userId] || [];

        // Find the full product details for each purchased product ID
        const purchasedProducts = userOrders
          .map((order) => products.find((p) => p.id === order.productId))
          .filter(Boolean); // Filter out any undefined products

        setPurchased(purchasedProducts);
      } catch (error) {
        toast.error("Could not fetch your purchased products.");
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, [userId]);

  if (loading)
    return (
      <div className="flex justify-center items-center p-8">
        <Loader2 className="animate-spin" />
      </div>
    );

  return (
    <Card>
      <CardHeader>
        <CardTitle>My Products</CardTitle>
        <CardDescription>
          Your purchased resources are available here.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {purchased.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {purchased.map((product) => (
              <div
                key={product.id}
                className="border rounded-lg p-4 flex flex-col justify-between"
              >
                <div>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-32 object-cover rounded-md mb-4"
                  />
                  <h3 className="font-semibold">{product.name}</h3>
                  <p className="text-sm text-gray-500">{product.category}</p>
                </div>
                <a
                  href={product.buyNow}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button className="w-full mt-4">
                    <Download className="mr-2 h-4 w-4" />
                    Download Now
                  </Button>
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-10 border-2 border-dashed rounded-lg">
            <p className="text-gray-500">
              You haven't purchased any products yet.
            </p>
            <Link href="/products">
              <Button variant="link" className="mt-2">
                Explore Resources <ExternalLink className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

// --- MAIN DASHBOARD LAYOUT ---
export default function UserDashboardContent() {
  const { user: authUser, loading: authLoading, logout } = useAuth();
  const router = useRouter();
  const [userData, setUserData] = useState(null);
  const [dataLoading, setDataLoading] = useState(true);
  const [currentView, setCurrentView] = useState("profile");
  const [showVerificationAlert, setShowVerificationAlert] = useState(false);

  const navItems = [
    { title: "Profile", view: "profile", icon: User },
    { title: "Security", view: "security", icon: Shield },
    { title: "My Submissions", view: "submission", icon: FileUp },
    { title: "My Products", view: "products", icon: Package },
  ];

  useEffect(() => {
    if (!authLoading && !authUser) {
      router.push("/auth/login");
    } else if (authUser?.email) {
      const fetchUserData = async () => {
        setDataLoading(true);
        try {
          const baseUrl =
            process.env.NEXT_PUBLIC_API_BASE_URL ||
            "http://localhost:8000/api/v1";
          const token =
            localStorage.getItem("jwtToken") ||
            sessionStorage.getItem("jwtToken");
          const res = await fetch(`${baseUrl}/auth/users/${authUser.email}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
          if (!res.ok) throw new Error("Failed to fetch user data");
          const data = await res.json();
          setUserData(data);
          setShowVerificationAlert(data && data.isVerified === false);
        } catch (error) {
          toast.error("Could not load your profile data.");
        } finally {
          setDataLoading(false);
        }
      };
      fetchUserData();
    }
  }, [authUser, authLoading, router]);

  if (authLoading || dataLoading || !userData) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <Loader />
      </div>
    );
  }

  // Verification alert component
  const VerificationAlert = () => {
    if (!showVerificationAlert) return null;

    const [resendLoading, setResendLoading] = useState(false);
    const [otpSent, setOtpSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [verifyLoading, setVerifyLoading] = useState(false);

    const handleResendVerification = async () => {
      setResendLoading(true);
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_BASE_URL ||
          "http://localhost:8000/api/v1";
        await fetch(`${baseUrl}/auth/resend-verification`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              localStorage.getItem("jwtToken") ||
              sessionStorage.getItem("jwtToken")
            }`,
          },
          body: JSON.stringify({ email: userData.email }),
        });
        toast.success(
          "Verification email has been resent to your inbox. Please enter the OTP below."
        );
        setOtpSent(true);
      } catch (error) {
        toast.error("Failed to resend verification email");
      } finally {
        setResendLoading(false);
      }
    };

    const handleOtpVerification = async () => {
      if (otp.length !== 6) {
        toast.error("Please enter a valid 6-digit OTP.");
        return;
      }
      setVerifyLoading(true);
      try {
        const baseUrl =
          process.env.NEXT_PUBLIC_API_BASE_URL ||
          "http://localhost:8000/api/v1";
        const res = await fetch(`${baseUrl}/auth/verify-account`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${
              localStorage.getItem("jwtToken") ||
              sessionStorage.getItem("jwtToken")
            }`,
          },
          body: JSON.stringify({ otp }),
        });

        const data = await res.json();
        if (!res.ok) throw new Error(data.error);

        toast.success(
          "Account verified successfully! The page will now reload."
        );
        setShowVerificationAlert(false);
        setTimeout(() => window.location.reload(), 2000);
      } catch (error) {
        toast.error(error.message || "OTP verification failed.");
      } finally {
        setVerifyLoading(false);
      }
    };

    return (
      <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <AlertTriangle className="h-5 w-5 text-yellow-400" />
          </div>
          <div className="ml-3 flex-grow">
            <p className="text-sm text-yellow-700">
              Your account is not verified. Please check your email for a
              verification link or click below to resend it.
            </p>
            <div className="mt-4">
              <Button
                variant="outline"
                size="sm"
                className="text-yellow-700 hover:bg-yellow-100"
                onClick={handleResendVerification}
                disabled={resendLoading}
              >
                {resendLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Resend Verification Email"
                )}
              </Button>
            </div>
            {otpSent && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 flex flex-col sm:flex-row items-center gap-2"
              >
                <Input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  maxLength={6}
                  className="max-w-xs"
                />
                <Button
                  size="sm"
                  onClick={handleOtpVerification}
                  disabled={verifyLoading}
                >
                  {verifyLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    "Verify Account"
                  )}
                </Button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const userInitials =
    (userData.firstName?.charAt(0) || "") +
    (
      userData.lastName?.charAt(0) ||
      userData.email.charAt(0) ||
      "U"
    ).toUpperCase();

  const renderContent = () => {
    switch (currentView) {
      case "profile":
        return <UserDashboard />;
      case "security":
        return <SecurityPanel />;
      case "submission":
        return <ComingSoon />;
      case "products":
        return <MyProductsPanel userId={authUser?.userId} />;
      default:
        return <ComingSoon />;
    }
  };

  return (
    <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        <aside className="lg:col-span-3">
          <div className="sticky top-28">
            <div className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-sm border">
              <Avatar className="h-24 w-24 mb-4">
                <AvatarImage
                  src={`https://avatar.vercel.sh/${userData.email}`}
                  alt={userData.firstName}
                />
                <AvatarFallback className="text-3xl">
                  {userInitials}
                </AvatarFallback>
              </Avatar>
              <h2 className="text-xl font-bold">
                {userData.firstName} {userData.lastName}
              </h2>
              <p className="text-sm text-gray-500 truncate w-full">
                {userData.email}
              </p>
            </div>
            <nav className="mt-6 space-y-2">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => setCurrentView(item.view)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    currentView === item.view
                      ? "bg-blue-600 text-white shadow"
                      : "hover:bg-gray-100"
                  }`}
                >
                  <item.icon className="h-5 w-5" />
                  <span>{item.title}</span>
                </button>
              ))}
              <button
                onClick={logout}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold text-red-600 hover:bg-red-50 transition-colors"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </aside>
        <main className="lg:col-span-9">
          <VerificationAlert />
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
