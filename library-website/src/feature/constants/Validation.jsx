export const validate = (form,setErrors) => {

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
