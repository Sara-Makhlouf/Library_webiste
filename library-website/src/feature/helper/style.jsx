
export const textFieldStyle = {
  "& .MuiOutlinedInput-root": {
    borderRadius: "14px",
    backgroundColor: "#fff",
    transition: ".3s",

    "& fieldset": {
      borderColor: "#C8E6C9",
    },

    "&:hover fieldset": {
      borderColor: "#4CAF50",
    },

    "&.Mui-focused fieldset": {
      borderColor: "#2E7D32",
      borderWidth: 2,
      boxShadow: "0 0 10px rgba(76,175,80,.2)",
    },
  },

  "& .MuiInputLabel-root": {
    color: "#66BB6A",
    fontFamily: "Poppins",
  },

  "& .MuiInputLabel-root.Mui-focused": {
    color: "#2E7D32",
  },

  "& input": {
    fontFamily: "Poppins",
  },
};