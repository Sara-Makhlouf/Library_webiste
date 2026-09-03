import React, { useRef, useState } from "react";

import {
  Box,
  Typography,
  TextField,
  Button,
  useMediaQuery,
  CircularProgress,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

import { useRegister } from "../hooks/useRegistar";

export default function VerifyOtpPage() {
  const navigate = useNavigate();

  const theme = useTheme();

  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  const register = useRegister();

  const inputRefs = useRef([]);

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const [error, setError] = useState("");

  const handleChange = (value, index) => {
    if (!/^\d*$/.test(value)) {
      return;
    }

    if (value.length > 1) {
      return;
    }

    const newOtp = [...otp];

    newOtp[index] = value;

    setOtp(newOtp);

    setError("");

    // Move to next input
    if (
      value &&
      index < otp.length - 1
    ) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (event, index) => {
    if (
      event.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleVerify = () => {
    const code = otp.join("");

    if (code.length !== 6) {
      setError(
        "Please enter the 6-digit verification code."
      );

      return;
    }

    const savedData =
      sessionStorage.getItem(
        "register_data"
      );

    if (!savedData) {
      setError(
        "Registration data was not found. Please register again."
      );

      return;
    }

    const registerData =
      JSON.parse(savedData);

    const finalData = {
      ...registerData,
      otp_code: code,
    };

    register.mutate(finalData, {
      onSuccess: (data) => {
        console.log(
          "Registration successful:",
          data
        );

        const token = data?.data?.token;

        if (token) {
          localStorage.setItem(
            "auth_token",
            token
          );
        }

        sessionStorage.removeItem(
          "register_data"
        );

        navigate("/dashboard");
      },

      onError: (error) => {
        console.error(
          "Registration failed:",
          error
        );

        const message =
          error.response?.data?.message ||
          "Invalid or expired verification code.";

        setError(message);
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
      {/* =========================
          LEFT - IMAGE
      ========================== */}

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
            "url('./otp.jpg')",

          backgroundSize: "cover",

          backgroundPosition: "center",
        }}
      />

      {/* =========================
          RIGHT - OTP CARD
      ========================== */}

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
              sm: 5,
              md: 6,
            },

            boxShadow:
              "0 20px 50px rgba(0,0,0,.08)",

            textAlign: "center",
          }}
        >
          {/* Icon */}

          <Box
            sx={{
              width: 80,
              height: 80,

              borderRadius: "50%",

              background: "#E8F5E9",

              display: "flex",

              justifyContent: "center",

              alignItems: "center",

              margin: "0 auto 24px",

              color: "#2E7D32",

              fontSize: 36,
            }}
          >
            🔐
          </Box>

          {/* Title */}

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
            Verify Your Account
          </Typography>

          {/* Description */}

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

              lineHeight: 1.7,
            }}
          >
            We have sent a verification code
            <br />
            to your email address.
            <br />
            Please enter the 6-digit code below.
          </Typography>

          {/* OTP Inputs */}

          <Box
            sx={{
              display: "flex",

              justifyContent: "center",

              gap: {
                xs: 0.8,
                sm: 1.5,
              },

              mb: 2,
            }}
          >
            {otp.map((value, index) => (
              <TextField
                key={index}
                inputRef={(element) => {
                  inputRefs.current[index] =
                    element;
                }}
                value={value}
                onChange={(e) =>
                  handleChange(
                    e.target.value,
                    index
                  )
                }
                onKeyDown={(e) =>
                  handleKeyDown(e, index)
                }
                inputProps={{
                  maxLength: 1,
                  inputMode: "numeric",

                  style: {
                    textAlign: "center",
                    fontSize: "22px",
                    fontWeight: 600,
                    padding: "14px 0",
                    color: "#2E7D32",
                  },
                }}
                sx={{
                  width: {
                    xs: 40,
                    sm: 52,
                  },

                  "& .MuiOutlinedInput-root": {
                    borderRadius: "12px",

                    backgroundColor: "#fff",

                    "& fieldset": {
                      borderColor:
                        "#C8E6C9",
                    },

                    "&:hover fieldset": {
                      borderColor:
                        "#4CAF50",
                    },

                    "&.Mui-focused fieldset": {
                      borderColor:
                        "#2E7D32",

                      borderWidth: 2,
                    },
                  },
                }}
              />
            ))}
          </Box>

          {/* Error */}

          {error && (
            <Typography
              sx={{
                color: "#d32f2f",

                fontSize: 14,

                fontFamily: "Poppins",

                mb: 2,
              }}
            >
              {error}
            </Typography>
          )}

          {/* Verify Button */}

          <Button
            fullWidth
            variant="contained"
            onClick={handleVerify}
            disabled={register.isPending}
            sx={{
              mt: 1,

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
            {register.isPending ? (
              <CircularProgress
                size={25}
                sx={{
                  color: "#fff",
                }}
              />
            ) : (
              "Verify Code"
            )}
          </Button>

          {/* Resend */}

          <Box
            sx={{
              display: "flex",

              flexWrap: "wrap",

              justifyContent: "center",

              alignItems: "center",

              mt: 3,

              textAlign: "center",
            }}
          >
            <Typography
              sx={{
                fontFamily: "Poppins",

                color: "#777",

                fontSize: {
                  xs: 13,
                  sm: 14,
                },
              }}
            >
              Didn't receive the code?
            </Typography>

            <Button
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
                  background:
                    "transparent",

                  textDecoration:
                    "underline",
                },
              }}
            >
              Resend Code
            </Button>
          </Box>

          {/* Back */}

          <Button
            onClick={() =>
              navigate("/")
            }
            sx={{
              mt: 2,

              color: "#777",

              textTransform: "none",

              fontFamily: "Poppins",

              fontSize: 13,

              "&:hover": {
                background: "transparent",

                color: "#2E7D32",
              },
            }}
          >
            Back to Register
          </Button>
        </Box>
      </Box>
    </Box>
  );
}