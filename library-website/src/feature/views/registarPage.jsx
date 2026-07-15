import React from "react";
import {
  Box,
  TextField,
  CircularProgress,
  Button,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registar } from "../../core/redux/thunks/authThunk";
import { textFieldStyle } from "../helper/style";
import { useNavigate } from "react-router-dom";
export default function RegisterPage() {
    const navigate = useNavigate();
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"))
    const [form,setForm] = useState({
      name:"",
      email:"",
      password:"",
      passwordconfirmation:"",
gender:"",
phone:"",
dateofBirth:"",
    });
    const [errors,setErrors] = useState({  name:"",
      email:"",
      password:"",
      passwordconfirmation:"",
gender:"",
phone:"",
dateofBirth:"",});
    const dispatch= useDispatch();
    const {loading} = useSelector((state) =>state.auth);
    const handerChange = (e) =>{
          const { name } = e.target;

setForm({
        ...form,[e.target.name]: e.target.value

})
setErrors({
      ...errors,
      [name]: "",
    });
    }
const handelRegistar = () =>{
  
    const isValid = validate();


    if (!isValid) return;
  dispatch(registar(form));
}
const validate = () => {

  let tempErrors = {
    name: "",
    email: "",
    password: "",
    passwordconfirmation: "",
    gender: "",
    phone: "",
    dateofBirth: "",
  };

  let valid = true;


  if (!form.name.trim()) {

    tempErrors.name = "Name is required";
    valid = false;

  } 
  else if (form.name.trim().length < 3) {

    tempErrors.name = "Name must be at least 3 characters";
    valid = false;

  }



  if (!form.email.trim()) {

    tempErrors.email = "Email is required";
    valid = false;

  } 
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {

    tempErrors.email = "Enter a valid email address";
    valid = false;

  }



  if (!form.password.trim()) {

    tempErrors.password = "Password is required";
    valid = false;

  } 
  else if (form.password.length < 6) {

    tempErrors.password =
      "Password must be at least 6 characters";

    valid = false;

  }



  if (!form.passwordconfirmation.trim()) {

    tempErrors.passwordconfirmation =
      "Password confirmation is required";

    valid = false;

  } 
  else if (form.passwordconfirmation !== form.password) {

    tempErrors.passwordconfirmation =
      "Passwords do not match";

    valid = false;

  }



  if (!form.gender) {

    tempErrors.gender = "Gender is required";
    valid = false;

  }



  if (!form.phone.trim()) {

    tempErrors.phone = "Phone is required";
    valid = false;

  } 
  else if (!/^09\d{8}$/.test(form.phone)) {

    tempErrors.phone = "Enter a valid phone number";
    valid = false;

  }



  if (!form.dateofBirth) {

    tempErrors.dateofBirth = "Date of birth is required";
    valid = false;

  } 
  else {

    const birthDate = new Date(form.dateofBirth);
    const today = new Date();

    if (birthDate >= today) {

      tempErrors.dateofBirth =
        "Date of birth must be in the past";

      valid = false;

    }

  }



  setErrors(tempErrors);

  return valid;
};

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        minHeight: "100vh",
        fontFamily: "Poppins",
      }}
    >

      <Box
        sx={{
          flex: 1,
          display: { xs: "none", sm: "block" },
          minHeight: { sm: 220, md: "auto" },
          backgroundImage: "url('./registar.jpg')",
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
          p: { xs: 2, sm: 3, md: 4 },
        }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: 620,
            background: "#fff",
            borderRadius: { xs: 3, sm: 5 },
            p: { xs: 3, sm: 4, md: 5 },
            boxShadow: "0 20px 50px rgba(0,0,0,.08)",
          }}
        >
          <Typography
            variant={isMobile ? "h5" : "h4"}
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
              mb: { xs: 3, md: 4 },
              fontFamily: "Poppins",
              fontSize: { xs: 14, sm: 16 },
            }}
          >
            Fill in your information to create your account.
          </Typography>

          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "1fr", sm: "1fr 1fr" },
              gap: 2,
            }}
          >
            <TextField
              fullWidth
              label="Name"
              sx={textFieldStyle}
              value={form.name}
              onChange={handerChange}
                 error={Boolean(errors.name)}

              helperText={errors.name}
            />

            <TextField
              fullWidth
              label="Email"
              sx={textFieldStyle}
                value={form.email}
              onChange={handerChange}
                 error={Boolean(errors.email)}

              helperText={errors.email}
            />

            <TextField
              fullWidth
              label="Phone"
              sx={textFieldStyle}
                value={form.phone}
              onChange={handerChange}
                 error={Boolean(errors.phone)}

              helperText={errors.phone}
            />

          <FormControl fullWidth sx={textFieldStyle}  value={form.gender}
             error={Boolean(errors.gender)}

              helperText={errors.gender}
              onChange={handerChange} >
  <InputLabel>Gender</InputLabel>

  <Select
    defaultValue=""
    label="Gender"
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

    <MenuItem value="male">
      Male
    </MenuItem>

    <MenuItem value="female">
      Female
    </MenuItem>
  </Select>
</FormControl>

            <TextField
              fullWidth
              type="password"
              label="Password"
              sx={textFieldStyle}
                value={form.password}
              onChange={handerChange}
                 error={Boolean(errors.password)}

              helperText={errors.password}
            />

            <TextField
              fullWidth
              type="password"
              label="Confirm Password"
              sx={textFieldStyle}
                value={form.passwordconfirmation}
              onChange={handerChange}
                 error={Boolean(errors.passwordconfirmation)}

              helperText={errors.passwordconfirmation}
            />

          <TextField
  fullWidth
  type="date"
  label="Date Of Birth"
       error={Boolean(errors.dateofBirth)}

              helperText={errors.dateofBirth}
  slotProps={{
    inputLabel: {
      shrink: true,
    },
  }}
  sx={{
    gridColumn: { xs: "span 1", sm: "span 2" },
    ...textFieldStyle,
  }}
    value={form.dateofBirth}
              onChange={handerChange}
/>
          </Box>

          <Button
            fullWidth
            onClick={handelRegistar}
            variant="contained"
            sx={{
              mt: { xs: 3, md: 4 },
              py: 1.6,
              borderRadius: "14px",
              textTransform: "none",
              fontSize: { xs: 15, sm: 17 },
              fontWeight: 600,
              fontFamily: "Poppins",

              background:
                "linear-gradient(90deg,#2E7D32,#43A047)",

              transition: ".3s",

              "&:hover": {
                transform: "translateY(-3px)",
                boxShadow:
                  "0 12px 25px rgba(46,125,50,.35)",

                background:
                  "linear-gradient(90deg,#1B5E20,#2E7D32)",
              },
            }}
          >
 {loading ? <CircularProgress size={25} sx={{color:"#fff"}}></CircularProgress> : "Registar"}             </Button>
          <Box sx={{height: { xs: "16px", sm: "30px" }}}></Box>
          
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
  <Typography sx={{  fontFamily: "Poppins",color: "#3F9E44", fontSize: { xs: 13, sm: 14 } }}>
    Already have an account?
  </Typography>

  <Button
    onClick={() => navigate("/login")}
    sx={{
         fontFamily: "Poppins",
      color: "#2E7D32",
      fontWeight: "bold",
      textTransform: "none",
      ml: 1,
      minWidth: "auto",
      p: 0,
      fontSize: { xs: 13, sm: 14 },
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