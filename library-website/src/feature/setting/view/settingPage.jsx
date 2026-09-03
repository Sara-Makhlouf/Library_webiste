import React, { useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  IconButton,
  Switch,
  Divider,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Snackbar,
  Alert,
} from "@mui/material";

import {
  Person,
  Lock,
  NotificationsNone,
  DarkMode,
  Language,
  PrivacyTip,
  Description,
  Logout,
  ChevronRight,
  ArrowBackIosNew,
  Settings as SettingsIcon,
  Close,
  WarningAmber,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";


// =====================================================
// COLORS
// =====================================================

const COLORS = {
  primary: "#1B5E20",
  primaryDark: "#123018",
  primaryLight: "#43A047",

  background: "#F7FBF4",
  card: "#FFFFFF",

  text: "#152E17",
  textSecondary: "#6F7D70",
  muted: "#9AA69B",

  border: "#E3EFE4",

  danger: "#C62828",
  dangerLight: "#FFEBEE",

  cream: "#FAF6EC",
};


// =====================================================
// SETTING ROW
// =====================================================

function SettingRow({
  icon,
  title,
  subtitle,
  onClick,
  right,
  danger = false,
}) {
  return (
    <Box
      onClick={onClick}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 2,
        px: { xs: 2, md: 2.5 },
        py: 2,
        cursor: onClick ? "pointer" : "default",
        borderRadius: 3,

        transition: "all .2s ease",

        "&:hover": onClick
          ? {
              background: danger
                ? COLORS.dangerLight
                : "#F7FBF7",
            }
          : {},
      }}
    >
      {/* Icon */}

      <Box
        sx={{
          width: 44,
          height: 44,
          borderRadius: 2.5,

          background: danger
            ? COLORS.dangerLight
            : "#EAF5EB",

          color: danger
            ? COLORS.danger
            : COLORS.primary,

          display: "flex",
          alignItems: "center",
          justifyContent: "center",

          flexShrink: 0,
        }}
      >
        {icon}
      </Box>


      {/* Text */}

      <Box
        sx={{
          flex: 1,
          minWidth: 0,
        }}
      >
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            color: danger
              ? COLORS.danger
              : COLORS.text,
          }}
        >
          {title}
        </Typography>

        {subtitle && (
          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 12,
              color: COLORS.muted,
              mt: 0.35,
            }}
          >
            {subtitle}
          </Typography>
        )}
      </Box>


      {/* Right */}

      {right !== undefined ? (
        right
      ) : onClick ? (
        <ChevronRight
          sx={{
            color: COLORS.muted,
            fontSize: 20,
          }}
        />
      ) : null}
    </Box>
  );
}


// =====================================================
// MAIN SETTINGS PAGE
// =====================================================

export default function SettingsPage() {
  const navigate = useNavigate();

  const [notifications, setNotifications] =
    useState(true);

  const [darkMode, setDarkMode] =
    useState(false);

  const [deleteDialog, setDeleteDialog] =
    useState(false);

  const [passwordDialog, setPasswordDialog] =
    useState(false);

  const [deleteText, setDeleteText] =
    useState("");

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });


  // ===================================================
  // NAVIGATION
  // ===================================================

  const handleProfile = () => {
    navigate("/profile");
  };


  const handleBack = () => {
    navigate(-1);
  };


  // ===================================================
  // LOGOUT
  // ===================================================

  const handleLogout = () => {
    // هون حط logout الحقيقي تبعك
    // مثلاً:
    //
    // await authRepo.logout();
    // localStorage.removeItem("auth_token");

    localStorage.removeItem("auth_token");

    navigate("/login", {
      replace: true,
    });
  };


  // ===================================================
  // DELETE ACCOUNT
  // ===================================================

  const handleDeleteAccount = async () => {
    if (deleteText !== "DELETE") {
      setSnackbar({
        open: true,
        message: 'Please type "DELETE" to confirm.',
        severity: "error",
      });

      return;
    }

    try {
      /*
        هون اربط API حذف الحساب تبعك.

        مثال:

        await profileRepo.deleteAccount();

        أو:

        await authRepo.deleteAccount();
      */

      localStorage.removeItem("auth_token");

      setDeleteDialog(false);

      navigate("/login", {
        replace: true,
      });
    } catch (error) {
      console.error(
        "Delete account error:",
        error
      );

      setSnackbar({
        open: true,
        message:
          "Unable to delete your account. Please try again.",
        severity: "error",
      });
    }
  };


  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: COLORS.background,
        fontFamily: "'Poppins', sans-serif",
        pb: 8,
      }}
    >

      {/* =================================================
          HEADER
      ================================================= */}

      <Box
        sx={{
          height: {
            xs: 70,
            md: 82,
          },

          background:
            "rgba(247,251,244,.92)",

          backdropFilter: "blur(10px)",

          borderBottom:
            `1px solid ${COLORS.border}`,

          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <Box
          sx={{
            maxWidth: 900,
            height: "100%",
            mx: "auto",
            px: { xs: 2, md: 3 },

            display: "flex",
            alignItems: "center",
            gap: 1.5,
          }}
        >

          <IconButton
            onClick={handleBack}
            sx={{
              color: COLORS.primary,
            }}
          >
            <ArrowBackIosNew
              sx={{ fontSize: 18 }}
            />
          </IconButton>


          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius:
                "50% 50% 50% 4px",

              background:
                "linear-gradient(135deg,#43A047,#1B5E20)",

              color: "#fff",

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              boxShadow:
                "0 6px 16px rgba(27,94,32,.22)",
            }}
          >
            <SettingsIcon
              sx={{ fontSize: 20 }}
            />
          </Box>


          <Typography
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: 25,
              color: COLORS.text,
            }}
          >
            Settings
          </Typography>
        </Box>
      </Box>


      {/* =================================================
          CONTENT
      ================================================= */}

      <Box
        component="main"
        sx={{
          maxWidth: 900,
          mx: "auto",
          px: { xs: 2, md: 3 },
          pt: { xs: 4, md: 6 },
        }}
      >

        {/* Intro */}

        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: {
                xs: 32,
                md: 42,
              },
              color: COLORS.text,
            }}
          >
            Account settings
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 14,
              color: COLORS.textSecondary,
              mt: 0.75,
            }}
          >
            Manage your account and preferences.
          </Typography>
        </Box>


        {/* =================================================
            ACCOUNT
        ================================================= */}

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            color: COLORS.primary,
            textTransform: "uppercase",
            letterSpacing: 1,
            mb: 1,
            ml: 1,
          }}
        >
          Account
        </Typography>


        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border:
              `1px solid ${COLORS.border}`,
            background: COLORS.card,
            boxShadow:
              "0 10px 30px rgba(0,0,0,.035)",
            mb: 3,
          }}
        >
          <CardContent sx={{ p: 1 }}>

            {/* PROFILE */}

            <SettingRow
              icon={<Person />}
              title="My Profile"
              subtitle="View and edit your personal information"
              onClick={handleProfile}
            />

            <Divider
              sx={{
                borderColor: COLORS.border,
              }}
            />


            {/* PASSWORD */}

            <SettingRow
              icon={<Lock />}
              title="Change Password"
              subtitle="Update your account password"
              onClick={() =>
                setPasswordDialog(true)
              }
            />

          </CardContent>
        </Card>


        {/* =================================================
            PREFERENCES
        ================================================= */}

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            color: COLORS.primary,
            textTransform: "uppercase",
            letterSpacing: 1,
            mb: 1,
            ml: 1,
          }}
        >
          Preferences
        </Typography>


        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border:
              `1px solid ${COLORS.border}`,
            background: COLORS.card,
            boxShadow:
              "0 10px 30px rgba(0,0,0,.035)",
            mb: 3,
          }}
        >
          <CardContent sx={{ p: 1 }}>

            {/* NOTIFICATIONS */}

            <SettingRow
              icon={<NotificationsNone />}
              title="Notifications"
              subtitle="Receive updates about orders and books"
              right={
                <Switch
                  checked={notifications}
                  onChange={(event) =>
                    setNotifications(
                      event.target.checked
                    )
                  }
                  onClick={(event) =>
                    event.stopPropagation()
                  }
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked":
                      {
                        color: COLORS.primary,
                      },

                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                      {
                        backgroundColor:
                          COLORS.primary,
                      },
                  }}
                />
              }
            />


            <Divider
              sx={{
                borderColor: COLORS.border,
              }}
            />


            {/* DARK MODE */}

            <SettingRow
              icon={<DarkMode />}
              title="Dark Mode"
              subtitle="Use a darker appearance"
              right={
                <Switch
                  checked={darkMode}
                  onChange={(event) =>
                    setDarkMode(
                      event.target.checked
                    )
                  }
                  onClick={(event) =>
                    event.stopPropagation()
                  }
                  sx={{
                    "& .MuiSwitch-switchBase.Mui-checked":
                      {
                        color: COLORS.primary,
                      },

                    "& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track":
                      {
                        backgroundColor:
                          COLORS.primary,
                      },
                  }}
                />
              }
            />


            <Divider
              sx={{
                borderColor: COLORS.border,
              }}
            />


            {/* LANGUAGE */}

            <SettingRow
              icon={<Language />}
              title="Language"
              subtitle="English"
              onClick={() => {
                setSnackbar({
                  open: true,
                  message:
                    "Language settings coming soon.",
                  severity: "info",
                });
              }}
            />

          </CardContent>
        </Card>


        {/* =================================================
            PRIVACY
        ================================================= */}

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            color: COLORS.primary,
            textTransform: "uppercase",
            letterSpacing: 1,
            mb: 1,
            ml: 1,
          }}
        >
          Privacy & Legal
        </Typography>


        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border:
              `1px solid ${COLORS.border}`,
            background: COLORS.card,
            boxShadow:
              "0 10px 30px rgba(0,0,0,.035)",
            mb: 3,
          }}
        >
          <CardContent sx={{ p: 1 }}>

            <SettingRow
              icon={<PrivacyTip />}
              title="Privacy Policy"
              subtitle="Learn how we protect your information"
              onClick={() => {}}
            />


            <Divider
              sx={{
                borderColor: COLORS.border,
              }}
            />


            <SettingRow
              icon={<Description />}
              title="Terms & Conditions"
              subtitle="Read our terms of service"
              onClick={() => {}}
            />

          </CardContent>
        </Card>


        {/* =================================================
            DANGER ZONE
        ================================================= */}

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 12,
            color: COLORS.danger,
            textTransform: "uppercase",
            letterSpacing: 1,
            mb: 1,
            ml: 1,
          }}
        >
          Account actions
        </Typography>


        <Card
          elevation={0}
          sx={{
            borderRadius: 4,
            border:
              `1px solid #F1D0D0`,
            background: "#FFFDFD",
            boxShadow:
              "0 10px 30px rgba(198,40,40,.035)",
            mb: 3,
          }}
        >
          <CardContent sx={{ p: 1 }}>

            {/* LOGOUT */}

            <SettingRow
              icon={<Logout />}
              title="Log Out"
              subtitle="Sign out from this account"
              onClick={handleLogout}
              danger
            />


            <Divider
              sx={{
                borderColor: "#F1D0D0",
              }}
            />


            {/* DELETE */}

            <SettingRow
              icon={<WarningAmber />}
              title="Delete Account"
              subtitle="Permanently delete your account and data"
              onClick={() =>
                setDeleteDialog(true)
              }
              danger
            />

          </CardContent>
        </Card>


        {/* FOOTER */}

        <Typography
          sx={{
            textAlign: "center",
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11.5,
            color: COLORS.muted,
            mt: 4,
          }}
        >
          Hiber&Waraq
        </Typography>

        <Typography
          sx={{
            textAlign: "center",
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11,
            color: "#B1BBB2",
            mt: 0.5,
          }}
        >
          Your little corner of the library.
        </Typography>

      </Box>


      {/* =================================================
          DELETE ACCOUNT DIALOG
      ================================================= */}

      <Dialog
        open={deleteDialog}
        onClose={() =>
          setDeleteDialog(false)
        }
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: 4,
          },
        }}
      >
        <DialogTitle
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",

            fontFamily: "'Fraunces', serif",
            fontWeight: 600,
            fontSize: 24,
            color: COLORS.text,
          }}
        >
          Delete Account

          <IconButton
            onClick={() =>
              setDeleteDialog(false)
            }
          >
            <Close />
          </IconButton>
        </DialogTitle>


        <DialogContent>

          <Box
            sx={{
              width: 55,
              height: 55,
              borderRadius: 3,
              background:
                COLORS.dangerLight,
              color: COLORS.danger,

              display: "flex",
              alignItems: "center",
              justifyContent: "center",

              mb: 2,
            }}
          >
            <WarningAmber />
          </Box>


          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 600,
              fontSize: 15,
              color: COLORS.text,
              mb: 1,
            }}
          >
            Are you absolutely sure?
          </Typography>


          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 13,
              color: COLORS.textSecondary,
              lineHeight: 1.7,
              mb: 2.5,
            }}
          >
            This action cannot be undone. Your account,
            profile information and associated data will
            be permanently deleted.
          </Typography>


          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 12,
              color: COLORS.textSecondary,
              mb: 1,
            }}
          >
            Type <strong>DELETE</strong> to confirm.
          </Typography>


          <TextField
            fullWidth
            value={deleteText}
            onChange={(event) =>
              setDeleteText(
                event.target.value
              )
            }
            placeholder="DELETE"
            size="small"
          />

        </DialogContent>


        <DialogActions
          sx={{
            px: 3,
            pb: 3,
          }}
        >
          <Button
            onClick={() =>
              setDeleteDialog(false)
            }
            sx={{
              color: COLORS.textSecondary,
              textTransform: "none",
            }}
          >
            Cancel
          </Button>


          <Button
            variant="contained"
            disabled={
              deleteText !== "DELETE"
            }
            onClick={handleDeleteAccount}
            sx={{
              background: COLORS.danger,
              textTransform: "none",
              borderRadius: 2.5,

              "&:hover": {
                background: "#A51F1F",
              },
            }}
          >
            Delete Account
          </Button>
        </DialogActions>
      </Dialog>


      {/* =================================================
          CHANGE PASSWORD DIALOG
      ================================================= */}

      <Dialog
        open={passwordDialog}
        onClose={() =>
          setPasswordDialog(false)
        }
        fullWidth
        maxWidth="xs"
        PaperProps={{
          sx: {
            borderRadius: 4,
          },
        }}
      >
        <DialogTitle
          sx={{
            fontFamily: "'Fraunces', serif",
            fontWeight: 600,
            fontSize: 24,
            color: COLORS.text,
          }}
        >
          Change Password
        </DialogTitle>


        <DialogContent>

          <TextField
            fullWidth
            type="password"
            label="Current Password"
            sx={{ mb: 2, mt: 1 }}
          />

          <TextField
            fullWidth
            type="password"
            label="New Password"
            sx={{ mb: 2 }}
          />

          <TextField
            fullWidth
            type="password"
            label="Confirm New Password"
          />

        </DialogContent>


        <DialogActions
          sx={{
            px: 3,
            pb: 3,
          }}
        >
          <Button
            onClick={() =>
              setPasswordDialog(false)
            }
            sx={{
              textTransform: "none",
              color: COLORS.textSecondary,
            }}
          >
            Cancel
          </Button>


          <Button
            variant="contained"
            onClick={() => {
              setPasswordDialog(false);

              setSnackbar({
                open: true,
                message:
                  "Password updated successfully.",
                severity: "success",
              });
            }}
            sx={{
              background: COLORS.primary,
              borderRadius: 2.5,
              textTransform: "none",

              "&:hover": {
                background:
                  COLORS.primaryDark,
              },
            }}
          >
            Update Password
          </Button>
        </DialogActions>
      </Dialog>


      {/* =================================================
          SNACKBAR
      ================================================= */}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={() =>
          setSnackbar((prev) => ({
            ...prev,
            open: false,
          }))
        }
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "center",
        }}
      >
        <Alert
          severity={snackbar.severity}
          variant="filled"
          onClose={() =>
            setSnackbar((prev) => ({
              ...prev,
              open: false,
            }))
          }
          sx={{
            borderRadius: 2.5,
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
}