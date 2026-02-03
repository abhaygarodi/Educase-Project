import {
  TextField,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  Button,
} from "@mui/material";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import "../Styles/Signup.css";

export default function Signup() {
  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      password: "",
      company: "",
      agency: "",
    },
  });
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        // Optionally auto-login or just redirect
        localStorage.setItem("user", JSON.stringify(data)); // Keep for profile compatibility if needed immediately, or remove if Login fetches it.
        // Actually, let's stick to the plan: Signup redirects to generic or login. 
        // But for smoother UX, let's keep the user logged in if we can, or just redirect.
        // The original code set item and redirected.
        // Let's redirect to login to force a login flow, OR set it. 
        // Plan said: "Update onSubmit to POST... Handle success/error".
        // Let's behave like a real app: Signup -> Redirect to Login (or Profile if auto-login).
        // I'll redirect to /profile just like before to minimize friction, by saving to localStorage as well for now.
        localStorage.setItem("user", JSON.stringify(result.user || data));
        navigate("/profile");
      } else {
        alert(result.message || "Signup failed");
      }
    } catch (error) {
      console.error("Signup error:", error);
      alert("Something went wrong. Is the backend running?");
    }
  };

  return (
    <div className="signup-box">
      <div className="heading">
        Create your <br />
        PopX account
      </div>

      <form className="form-box" onSubmit={handleSubmit(onSubmit)}>
        {/* Full Name */}
        <Controller
          name="fullName"
          control={control}
          rules={{ required: "Full name is required" }}
          render={({ field }) => (
            <TextField
              {...field}
              label={
                <>
                  Full Name <span className="required">*</span>
                </>
              }
              error={!!errors.fullName}
              helperText={errors.fullName?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        {/* Phone */}
        <Controller
          name="phone"
          control={control}
          rules={{
            required: "Phone number is required",
            pattern: {
              value: /^[0-9]+$/,
              message: "Only numbers allowed",
            },
            minLength: {
              value: 10,
              message: "Must be 10 digits",
            },
            maxLength: {
              value: 10,
              message: "Must be 10 digits",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label={
                <>
                  Phone number <span className="required">*</span>
                </>
              }
              error={!!errors.phone}
              helperText={errors.phone?.message || " "}
              size="small"
              fullWidth
              inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
            />
          )}
        />

        {/* Email */}
        <Controller
          name="email"
          control={control}
          rules={{
            required: "Email is required",
            pattern: {
              value: /\S+@\S+\.\S+/,
              message: "Invalid email address",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              label={
                <>
                  Email address <span className="required">*</span>
                </>
              }
              error={!!errors.email}
              helperText={errors.email?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        {/* Password */}
        <Controller
          name="password"
          control={control}
          rules={{
            required: "Password is required",
            minLength: {
              value: 6,
              message: "Minimum 6 characters",
            },
          }}
          render={({ field }) => (
            <TextField
              {...field}
              type="password"
              label={
                <>
                  Password <span className="required">*</span>
                </>
              }
              error={!!errors.password}
              helperText={errors.password?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        {/* Company */}
        <Controller
          name="company"
          control={control}
          rules={{ required: "Company name is required" }}
          render={({ field }) => (
            <TextField
              {...field}
              label={
                <>
                  Company name <span className="required">*</span>
                </>
              }
              error={!!errors.company}
              helperText={errors.company?.message || " "}
              size="small"
              fullWidth
            />
          )}
        />

        {/* Radio */}
        <Controller
          name="agency"
          control={control}
          rules={{ required: "Please select an option" }}
          render={({ field }) => (
            <FormControl error={!!errors.agency}>
              <FormLabel>
                Are you an Agency?<span className="required">*</span>
              </FormLabel>
              <RadioGroup row {...field}>
                <FormControlLabel value="yes" control={<Radio />} label="Yes" />
                <FormControlLabel value="no" control={<Radio />} label="No" />
              </RadioGroup>
            </FormControl>
          )}
        />

        {/* Submit */}
        <Button
          type="submit"
          variant="contained"
          className="submit-btn"
          disabled={!isValid}
          sx={{
            backgroundColor: "#6C2EFF",
            textTransform: "none",
            borderRadius: "8px",
            padding: "12px",
            opacity: isValid ? 1 : 0.6,
          }}
        >
          Create Account
        </Button>
      </form>
    </div>
  );
}
