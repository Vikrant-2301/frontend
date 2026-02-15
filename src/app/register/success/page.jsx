import dynamic from "next/dynamic";

const RegistrationSuccess = dynamic(() => import("@/components/success"), { ssr: false });

export const metadata = {
  title: "Registration Successful • DiscoverArch",
};

export default function RegistrationSuccessPage() {
  return <RegistrationSuccess />;
}

