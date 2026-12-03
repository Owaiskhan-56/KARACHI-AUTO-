import { SignUp } from "@clerk/react";

const SignUpPage = () => {
  return (
    <div className="flex justify-center py-6">
      <SignUp routing="path" path="/sign-up" signInUrl="/sign-in" fallbackRedirectUrl="/" />
    </div>
  );
};

export default SignUpPage;