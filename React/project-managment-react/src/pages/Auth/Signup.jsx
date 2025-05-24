import { Form, FormField } from "@/components/ui/form";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { FormItem, FormControl, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useDispatch } from "react-redux";
import { register } from "@/Redux/Auth/Action";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector } from "react-redux";

const Signup = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { auth } = useSelector(store => store);

  const form = useForm({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  const onSubmit = (data) => {
    dispatch(register(data));
  };

  useEffect(() => {
    if (auth.jwt) {
      navigate("/");
    }
  }, [auth.jwt, navigate]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md p-8 bg-white shadow-lg rounded-lg"
      >
        <h1 className="text-2xl font-bold text-center mb-6 text-gray-700">Create Account</h1>

        <Form {...form}>
          <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
              control={form.control}
              name="fullName"
              rules={{ required: "Full Name is required" }}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="text"
                      className="border w-full border-gray-300 rounded-md p-3 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="Full Name..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="email"
              rules={{
                required: "Email is required",
                pattern: { value: /^\S+@\S+$/, message: "Invalid email format" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="email"
                      className="border w-full border-gray-300 rounded-md p-3 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="Email..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              rules={{
                required: "Password is required",
                minLength: { value: 6, message: "Password must be at least 6 characters" },
              }}
              render={({ field }) => (
                <FormItem>
                  <FormControl>
                    <Input
                      {...field}
                      type="password"
                      className="border w-full border-gray-300 rounded-md p-3 focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                      placeholder="Password..."
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <motion.div whileHover={{ scale: 1.05 }}>
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-md transition-all duration-300"
                disabled={auth.loading}
              >
                {auth.loading ? "Registering..." : "Register"}
              </Button>
            </motion.div>
          </form>
        </Form>

        {/* {auth.error && (
          <div className="mt-4 text-red-500 text-center">
            {auth.error}
          </div>
        )} */}
      </motion.div>
    </div>
  );
};

export default Signup;