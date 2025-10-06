"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { toast } from "react-hot-toast";
import { useSearchParams } from "next/navigation";

import Button from "@/ui/Button";
import RHFTextField from "@/ui/RHFTextField";
import SpinnerMini from "@/ui/SpinnerMini";
import { useAuth } from "@/context/AuthContext";

const validationSchema = yup.object({
  email: yup.string().email("ایمیل معتبر نیست").required("ایمیل الزامی است"),
  password: yup.string().required("رمز عبور را وارد کنید"),
});

function Signin() {
  const { signin } = useAuth();
  const params = useSearchParams();
  const errorParam = params.get("error");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onTouched",
  });

  const submitHandler = async (data) => {
    await signin(data);
  };

  useEffect(() => {
    if (!errorParam) return;

    switch (errorParam) {
      case "unauthorized":
        toast.error("ابتدا باید وارد حساب خود شوید");
        break;
      case "sessionExpired":
        toast.error("نشست شما منقضی شده است، صفحه را تازه‌سازی کنید");
        break;
      case "serverError":
        toast.error("خطای داخلی سرور رخ داده است");
        break;
      default:
        break;
    }
  }, [errorParam]);

  return (
    <div className="max-w-md mx-auto mt-12 bg-white px-6 py-8 rounded-2xl shadow-md">
      <h2 className="text-center text-2xl font-bold text-secondary-600 mb-8">
        ورود به حساب
      </h2>

      <form onSubmit={handleSubmit(submitHandler)} className="space-y-6">
        <RHFTextField
          label="ایمیل"
          name="email"
          register={register}
          errors={errors}
          dir="ltr"
          isRequired
        />
        <RHFTextField
          label="رمز عبور"
          name="password"
          type="password"
          register={register}
          errors={errors}
          dir="ltr"
          isRequired
        />

        <div>
          {isSubmitting ? (
            <SpinnerMini />
          ) : (
            <Button type="submit" variant="primary" className="w-full">
              ورود
            </Button>
          )}
        </div>
      </form>

      <p className="mt-6 text-sm text-center">
        حساب کاربری نداری؟
        <Link
          href="/signup"
          className="text-secondary-500 font-semibold hover:text-blue-600 mx-1"
        >
          ثبت‌نام کن
        </Link>
      </p>
    </div>
  );
}

export default Signin;