import "../Styles/Login.css";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useForm, Controller } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  const {
    handleSubmit,
    control,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(result.user));
        navigate("/profile");
      } else {
        alert(result.message || "Invalid credentials");
      }
    } catch (error) {
      console.error("Login error:", error);
      alert("Something went wrong. Is the backend running?");
    }
  };

  return (
    <div className="login-box">
      <div className="header-box">
        <div className="heading">
          Signin to your <br />
          PopX account
        </div>

        <div className="lorem">
          <p>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
        </div>
      </div>

      <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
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

        <Button
          type="submit"
          variant="contained"
          disabled={!isValid}
          sx={{
            backgroundColor: "#6C2EFF",
            textTransform: "none",
            borderRadius: "8px",
            padding: "12px",
            marginTop: "16px",
            opacity: isValid ? 1 : 0.6,
          }}
        >
          Login
        </Button>
      </form>
    </div>
  );
}
