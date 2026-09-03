import React, { useState } from "react";

import {
  Box,
  TextField,
  CircularProgress,
  Button,
  Typography,
  useMediaQuery,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

import { useSendOtp } from "../hooks/useSendOtp";
import { textFieldStyle } from "../../../core/helper/style";

export default function RegisterPage() {
  const navigate = useNavigate();

  const theme = useTheme();

  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  const sendOtp = useSendOtp();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    gender: "",
    phone: "",
    DOB: "",
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    password: "",
    password_confirmation: "",
    gender: "",
    phone: "",
    DOB: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    const tempErrors = {
      name: "",
      email: "",
      password: "",
      password_confirmation: "",
      gender: "",
      phone: "",
      DOB: "",
    };

    let valid = true;

    // Name
    if (!form.name.trim()) {
      tempErrors.name = "Name is required";
      valid = false;
    } else if (form.name.trim().length < 3) {
      tempErrors.name =
        "Name must be at least 3 characters";
      valid = false;
    }

    // Email
    if (!form.email.trim()) {
      tempErrors.email = "Email is required";
      valid = false;
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        form.email
      )
    ) {
      tempErrors.email =
        "Enter a valid email address";
      valid = false;
    }

    // Password
    if (!form.password.trim()) {
      tempErrors.password =
        "Password is required";
      valid = false;
    } else if (form.password.length < 8) {
      tempErrors.password =
        "Password must be at least 8 characters";
      valid = false;
    }

    // Password confirmation
    if (!form.password_confirmation.trim()) {
      tempErrors.password_confirmation =
        "Password confirmation is required";
      valid = false;
    } else if (
      form.password_confirmation !==
      form.password
    ) {
      tempErrors.password_confirmation =
        "Passwords do not match";
      valid = false;
    }

    // Gender
    if (!form.gender) {
      tempErrors.gender =
        "Gender is required";
      valid = false;
    }

    // Phone
    if (!form.phone.trim()) {
      tempErrors.phone =
        "Phone is required";
      valid = false;
    } else if (
      !/^09\d{8}$/.test(form.phone)
    ) {
      tempErrors.phone =
        "Enter a valid phone number";
      valid = false;
    }

    // DOB
    if (!form.DOB) {
      tempErrors.DOB =
        "Date of birth is required";
      valid = false;
    } else {
      const birthDate = new Date(form.DOB);
      const today = new Date();

      if (birthDate >= today) {
        tempErrors.DOB =
          "Date of birth must be in the past";
        valid = false;
      }
    }

    setErrors(tempErrors);

    return valid;
  };

  const handleRegister = () => {
    const isValid = validate();

    if (!isValid) {
      return;
    }

    // Save registration data temporarily
    sessionStorage.setItem(
      "register_data",
      JSON.stringify(form)
    );

    // Send OTP to email
    sendOtp.mutate(form.email, {
      onSuccess: (data) => {
        console.log(
          "OTP sent successfully:",
          data
        );

        navigate("/verify");
      },

      onError: (error) => {
        console.error(
          "OTP sending failed:",
          error
        );

        const message =
          error.response?.data?.message ||
          "Failed to send verification code.";

        setErrors((prev) => ({
          ...prev,
          email: message,
        }));
      },
    });
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: {
          xs: "column",
          md: "row",
        },
        minHeight: "100vh",
        fontFamily: "Poppins",
      }}
    >
      {/* LEFT - IMAGE */}

      <Box
        sx={{
          flex: 1,

          display: {
            xs: "none",
            sm: "block",
          },

          minHeight: {
            sm: 220,
            md: "auto",
          },

          backgroundImage:
            "url('./registar.jpg')",

          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />


      <Box
        sx={{
          flex: 1,

          display: "flex",

          justifyContent: "center",
          alignItems: "center",

          background: "#F5FBF6",

          p: {
            xs: 2,
            sm: 3,
            md: 4,
          },
        }}
      >
        <Box
          sx={{
            width: "100%",

            maxWidth: 620,

            background: "#fff",

            borderRadius: {
              xs: 3,
              sm: 5,
            },

            p: {
              xs: 3,
              sm: 4,
              md: 5,
            },

            boxShadow:
              "0 20px 50px rgba(0,0,0,.08)",
          }}
        >
          <Typography
            variant={
              isMobile ? "h5" : "h4"
            }
            sx={{
              color: "#2E7D32",
              textAlign: "center",
              fontWeight: 700,
              fontFamily: "Poppins",
              mb: 1,
            }}
          >
            Create Account
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "#777",

              mb: {
                xs: 3,
                md: 4,
              },

              fontFamily: "Poppins",

              fontSize: {
                xs: 14,
                sm: 16,
              },
            }}
          >
            Fill in your information to
            create your account.
          </Typography>

          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: {
                xs: "1fr",
                sm: "1fr 1fr",
              },

              gap: 2,
            }}
          >

            <TextField
              fullWidth
              name="name"
              label="Name"
              sx={textFieldStyle}
              value={form.name}
              onChange={handleChange}
              error={Boolean(errors.name)}
              helperText={errors.name}
            />


            <TextField
              fullWidth
              name="email"
              type="email"
              label="Email"
              sx={textFieldStyle}
              value={form.email}
              onChange={handleChange}
              error={Boolean(errors.email)}
              helperText={errors.email}
            />


            <TextField
              fullWidth
              name="phone"
              label="Phone"
              sx={textFieldStyle}
              value={form.phone}
              onChange={handleChange}
              error={Boolean(errors.phone)}
              helperText={errors.phone}
            />


            <FormControl
              fullWidth
              error={Boolean(errors.gender)}
              sx={textFieldStyle}
            >
              <InputLabel>
                Gender
              </InputLabel>

              <Select
                name="gender"
                value={form.gender}
                label="Gender"
                onChange={handleChange}
                sx={{
                  borderRadius: "14px",
                  backgroundColor: "#fff",

                  "& fieldset": {
                    borderColor: "#C8E6C9",
                  },

                  "&:hover fieldset": {
                    borderColor: "#4CAF50",
                  },

                  "&.Mui-focused fieldset": {
                    borderColor: "#2E7D32",
                    borderWidth: 2,
                  },

                  fontFamily: "Poppins",
                }}
              >
                <MenuItem value="">
                  Select Gender
                </MenuItem>

                <MenuItem value="M">
                  Male
                </MenuItem>

                <MenuItem value="F">
                  Female
                </MenuItem>
              </Select>

              {errors.gender && (
                <FormHelperText>
                  {errors.gender}
                </FormHelperText>
              )}
            </FormControl>


            <TextField
              fullWidth
              name="password"
              type="password"
              label="Password"
              sx={textFieldStyle}
              value={form.password}
              onChange={handleChange}
              error={Boolean(errors.password)}
              helperText={errors.password}
            />


            <TextField
              fullWidth
              name="password_confirmation"
              type="password"
              label="Confirm Password"
              sx={textFieldStyle}
              value={
                form.password_confirmation
              }
              onChange={handleChange}
              error={Boolean(
                errors.password_confirmation
              )}
              helperText={
                errors.password_confirmation
              }
            />


            <TextField
              fullWidth
              name="DOB"
              type="date"
              label="Date Of Birth"
              value={form.DOB}
              onChange={handleChange}
              error={Boolean(errors.DOB)}
              helperText={errors.DOB}
              slotProps={{
                inputLabel: {
                  shrink: true,
                },
              }}
              sx={{
                gridColumn: {
                  xs: "span 1",
                  sm: "span 2",
                },

                ...textFieldStyle,
              }}
            />
          </Box>


          {sendOtp.isError &&
            !sendOtp.error?.response?.data
              ?.errors && (
              <Typography
                sx={{
                  color: "#d32f2f",
                  textAlign: "center",
                  mt: 2,
                  fontFamily: "Poppins",
                }}
              >
                {sendOtp.error?.response?.data
                  ?.message ||
                  "Failed to send verification code."}
              </Typography>
            )}


          <Button
            fullWidth
            onClick={handleRegister}
            variant="contained"
            disabled={sendOtp.isPending}
            sx={{
              mt: {
                xs: 3,
                md: 4,
              },

              py: 1.6,

              borderRadius: "14px",

              textTransform: "none",

              fontSize: {
                xs: 15,
                sm: 17,
              },

              fontWeight: 600,

              fontFamily: "Poppins",

              background:
                "linear-gradient(90deg,#2E7D32,#43A047)",

              transition: ".3s",

              "&:hover": {
                transform:
                  "translateY(-3px)",

                boxShadow:
                  "0 12px 25px rgba(46,125,50,.35)",

                background:
                  "linear-gradient(90deg,#1B5E20,#2E7D32)",
              },
            }}
          >
            {sendOtp.isPending ? (
              <CircularProgress
                size={25}
                sx={{
                  color: "#fff",
                }}
              />
            ) : (
              "Register"
            )}
          </Button>

          <Box
            sx={{
              height: {
                xs: "16px",
                sm: "30px",
              },
            }}
          />

          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              alignItems: "center",
              mt: 2,
              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins",
                color: "#3F9E44",

                fontSize: {
                  xs: 13,
                  sm: 14,
                },
              }}
            >
              Already have an account?
            </Typography>

            <Button
              onClick={() =>
                navigate("/login")
              }
              sx={{
                fontFamily: "Poppins",
                color: "#2E7D32",
                fontWeight: "bold",
                textTransform: "none",
                ml: 1,
                minWidth: "auto",
                p: 0,

                fontSize: {
                  xs: 13,
                  sm: 14,
                },

                "&:hover": {
                  background: "transparent",
                  textDecoration: "underline",
                },
              }}
            >
              Login
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}