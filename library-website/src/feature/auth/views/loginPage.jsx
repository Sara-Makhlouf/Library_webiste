import React, { useState } from "react";

import {
  Box,
  TextField,
  Button,
  Typography,
  CircularProgress,
  useMediaQuery,
} from "@mui/material";
import { useQueryClient } from "@tanstack/react-query";
import { useTheme } from "@mui/material/styles";
import { useNavigate } from "react-router-dom";

import { useLogin } from "../hooks/useLogin";
import { textFieldStyle } from "../../../core/helper/style";

export default function LoginPage() {
  const navigate = useNavigate();

  const theme = useTheme();
const queryClient = useQueryClient();
  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  
  const login = useLogin();

 
  const [form, setForm] = useState({
    phone: "",
    password: "",
  });

  
  const [errors, setErrors] = useState({
    phone: "",
    password: "",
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
      phone: "",
      password: "",
    };

    let valid = true;

    if (!form.phone.trim()) {
      tempErrors.phone = "Phone is required";
      valid = false;
    } else if (!/^09\d{8}$/.test(form.phone)) {
      tempErrors.phone =
        "Enter a valid phone number";
      valid = false;
    }

    if (!form.password.trim()) {
      tempErrors.password =
        "Password is required";
      valid = false;
    } else if (form.password.length < 6) {
      tempErrors.password =
        "Password must be at least 6 characters";
      valid = false;
    }

    setErrors(tempErrors);

    return valid;
  };

  

  const handleLogin = () => {
    const isValid = validate();

    if (!isValid) {
      return;
    }

    login.mutate(form, {
      onSuccess: (data) => {
        console.log("Login successful:", data);

        
if (data?.token) {
  localStorage.setItem(
    "auth_token",
    data.token
  );

  queryClient.invalidateQueries({
    queryKey: ["currentUser"],
  });
}
        navigate("/dashboard");
      },

      onError: (error) => {
        console.error(
          "Login failed:",
          error
        );

        const serverErrors =
          error.response?.data?.errors;

        if (serverErrors) {
          setErrors((prev) => ({
            ...prev,

            phone:
              serverErrors.phone?.[0] ||
              prev.phone,

            password:
              serverErrors.password?.[0] ||
              prev.password,
          }));
        }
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
            "url('./login.jpg')",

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
            Fetch Your Account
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
            Fill in your information to login
            to your account.
          </Typography>


          <Box
            sx={{
              display: "grid",

              gridTemplateColumns: "1fr",

              gap: 2,
            }}
          >

            <TextField
              fullWidth
              label="Phone"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              error={Boolean(errors.phone)}
              helperText={errors.phone}
              sx={textFieldStyle}
            />


            <TextField
              fullWidth
              type="password"
              label="Password"
              name="password"
              value={form.password}
              onChange={handleChange}
              error={Boolean(errors.password)}
              helperText={errors.password}
              sx={textFieldStyle}
            />
          </Box>

        

          {login.isError &&
            !login.error?.response?.data
              ?.errors && (
              <Typography
                sx={{
                  color: "#d32f2f",

                  textAlign: "center",

                  mt: 2,

                  fontFamily: "Poppins",
                }}
              >
                {login.error?.response?.data
                  ?.message ||
                  "Login failed. Please check your credentials."}
              </Typography>
            )}

       
          <Button
            fullWidth
            variant="contained"
            onClick={handleLogin}
            disabled={login.isPending}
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
            {login.isPending ? (
              <CircularProgress
                size={25}
                sx={{
                  color: "#fff",
                }}
              />
            ) : (
              "Login"
            )}
          </Button>

        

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

                color: "#3F9E44",

                fontSize: {
                  xs: 13,
                  sm: 14,
                },
              }}
            >
              Don't have an account?
            </Typography>

            <Button
              onClick={() =>
                navigate("/")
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
                  background:
                    "transparent",

                  textDecoration:
                    "underline",
                },
              }}
            >
              Register
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}