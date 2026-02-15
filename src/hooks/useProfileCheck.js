"use client";

import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

export const useProfileCheck = () => {
    const { user } = useAuth();
    const router = useRouter();

    const isProfileComplete = () => {
        if (!user) return false;
        return (
            user.firstName &&
            user.lastName &&
            user.professionalTitle &&
            user.nameOfOrganisation &&
            user.phoneNumber &&
            user.yearOfGraduation &&
            user.currentLocation
        );
    };

    const checkProfileAndRedirect = (actionName = "perform this action") => {
        if (!user) {
            toast.error(`Please log in to ${actionName}.`);
            router.push("/auth/login");
            return false;
        }

        if (!isProfileComplete()) {
            toast.error(
                `Your profile is incomplete. Please update it to ${actionName}.`,
            );
            router.push("/dashboard/profile?edit=true");
            return false;
        }

        return true;
    };

    return { isProfileComplete, checkProfileAndRedirect };
};
