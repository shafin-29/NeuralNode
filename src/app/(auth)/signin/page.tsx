import { SigninForm } from "@/features/auth/components/signin-form";
import { requireUnauth } from "@/lib/auth-utils";

const Page = async () => {
  await requireUnauth();
  return <SigninForm />;
};

export default Page;
