import { AuthForm } from "@/components/AuthForm";

export const metadata = {
  title: "Hyr | rrituSmm",
  description: "Hyr ose regjistrohu në rrituSmm me Google.",
};

export default function AuthPage() {
  return (
    <div className="bg-[#f4f6f9] px-4 py-10 sm:px-6 lg:py-14">
      <AuthForm />
    </div>
  );
}
