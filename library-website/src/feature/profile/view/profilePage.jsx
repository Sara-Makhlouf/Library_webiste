import React, { useEffect, useMemo, useState } from "react";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Avatar,
  TextField,
  IconButton,
  Divider,
  CircularProgress,
  Snackbar,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";

import { useQuery, useQueryClient } from "@tanstack/react-query";

import {
  Person,
  Email,
  Phone,
  CalendarMonth,
  Edit,
  CameraAlt,
  ShoppingBag,
  Favorite,
  Stars,
  ArrowBackIosNew,
  Close,
  Save,
  AutoStories,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { profileRepo } from "../repo/profileRepo";

/* =====================================================
   COLORS
===================================================== */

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
  cream: "#FAF6EC",
  gold: "#C9A227",
};

/* =====================================================
   FONTS
===================================================== */

function useProfileFonts() {
  useEffect(() => {
    const id = "profile-fonts";

    if (document.getElementById(id)) return;

    const link = document.createElement("link");

    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Poppins:wght@400;500;600;700&display=swap";

    document.head.appendChild(link);
  }, []);
}

/* =====================================================
   SIDE ORNAMENT
===================================================== */

function SideOrnament({ side = "left" }) {
  const flip = side === "right";

  return (
    <Box
      aria-hidden="true"
      component="svg"
      viewBox="0 0 60 600"
      preserveAspectRatio="xMidYMin slice"
      sx={{
        position: "fixed",
        top: 0,
        bottom: 0,
        [side]: 0,
        width: { xs: 0, md: 30, lg: 40 },
        height: "100%",
        opacity: 0.5,
        pointerEvents: "none",
        zIndex: 1,
        transform: flip ? "scaleX(-1)" : "none",
      }}
    >
      <defs>
        <pattern
          id={`profile-vine-${side}`}
          patternUnits="userSpaceOnUse"
          width="60"
          height="150"
        >
          <path
            d="M8,0 C28,15 4,35 24,50 C44,65 8,85 28,100 C46,113 10,132 24,150"
            fill="none"
            stroke={COLORS.primary}
            strokeWidth="1.4"
          />

          <path
            d="M24,20 C34,18 36,28 26,32 C22,26 20,22 24,20 Z"
            fill={COLORS.primaryLight}
          />

          <path
            d="M14,45 C6,42 6,52 16,54 C18,48 18,46 14,45 Z"
            fill={COLORS.primary}
          />

          <path
            d="M28,72 C38,70 40,80 30,82 C26,76 24,74 28,72 Z"
            fill={COLORS.primaryLight}
          />

          <path
            d="M12,98 C4,96 4,106 14,108 C16,102 16,100 12,98 Z"
            fill={COLORS.primary}
          />

          <path
            d="M26,124 C36,122 38,132 28,134 C24,128 22,126 26,124 Z"
            fill={COLORS.primaryLight}
          />
        </pattern>
      </defs>

      <rect
        x="0"
        y="0"
        width="60"
        height="600"
        fill={`url(#profile-vine-${side})`}
      />
    </Box>
  );
}

/* =====================================================
   HELPERS
===================================================== */

const getValue = (obj, keys, fallback = "") => {
  for (const key of keys) {
    if (
      obj?.[key] !== undefined &&
      obj?.[key] !== null &&
      obj?.[key] !== ""
    ) {
      return obj[key];
    }
  }

  return fallback;
};

const getInitials = (name = "") => {
  const cleanName = String(name || "").trim();

  if (!cleanName) return "U";

  const words = cleanName.split(/\s+/);

  if (words.length === 1) {
    return words[0].substring(0, 2).toUpperCase();
  }

  return `${words[0][0]}${words[1][0]}`.toUpperCase();
};

const getImageUrl = (image) => {
  if (!image) return "";

  if (typeof image === "string") {
    return image;
  }

  return (
    image?.url ||
    image?.path ||
    image?.original_url ||
    image?.originalUrl ||
    ""
  );
};

/* =====================================================
   INFO ITEM
===================================================== */

function ProfileInfoItem({ icon, label, value }) {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.75,
        p: 2,
        borderRadius: 3,
        background: "#FBFDFB",
        border: `1px solid ${COLORS.border}`,
      }}
    >
      <Box
        sx={{
          width: 42,
          height: 42,
          borderRadius: 2.5,
          background: "#EAF5EB",
          color: COLORS.primary,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        {icon}
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 11.5,
            color: COLORS.muted,
            mb: 0.3,
          }}
        >
          {label}
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,
            fontSize: 14,
            color: COLORS.text,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {value || "Not provided"}
        </Typography>
      </Box>
    </Box>
  );
}

/* =====================================================
   STAT CARD
===================================================== */

function StatCard({ icon, number, label }) {
  return (
    <Card
      elevation={0}
      sx={{
        flex: 1,
        minWidth: { xs: "100%", sm: 180 },
        borderRadius: 3.5,
        border: `1px solid ${COLORS.border}`,
        boxShadow: "0 8px 25px rgba(27,94,32,.05)",
        background: COLORS.card,
      }}
    >
      <CardContent sx={{ p: 2.5 }}>
        <Box
          sx={{
            width: 44,
            height: 44,
            borderRadius: 2.5,
            background: "#EAF5EB",
            color: COLORS.primary,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 1.5,
          }}
        >
          {icon}
        </Box>

        <Typography
          sx={{
            fontFamily: "'Fraunces', serif",
            fontSize: 27,
            fontWeight: 600,
            color: COLORS.text,
            lineHeight: 1,
          }}
        >
          {number}
        </Typography>

        <Typography
          sx={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: 12.5,
            color: COLORS.muted,
            mt: 0.7,
          }}
        >
          {label}
        </Typography>
      </CardContent>
    </Card>
  );
}

/* =====================================================
   EDIT PROFILE DIALOG
===================================================== */

function EditProfileDialog({
  open,
  onClose,
  profile,
  onSaved,
}) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    date_of_birth: "",
  });

  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  /* ---------------------------------------------
     Fill form from profile
  --------------------------------------------- */

  useEffect(() => {
    if (!profile || !open) return;

    const name = getValue(
      profile,
      ["name", "full_name", "username"],
      ""
    );

    const email = getValue(profile, ["email"], "");

    const phone = getValue(
      profile,
      ["phone", "phone_number", "mobile"],
      ""
    );

    const date = getValue(
      profile,
      ["date_of_birth", "birth_date", "DOB"],
      ""
    );

    const imageValue = getValue(profile, [
      "avatar",
      "image",
      "profile_image",
      "profile_picture",
      "photo",
    ]);

    setForm({
      name: String(name || ""),
      email: String(email || ""),
      phone: String(phone || ""),
      date_of_birth: date
        ? String(date).substring(0, 10)
        : "",
    });

    setImage(null);
    setPreview(getImageUrl(imageValue));
    setError("");
  }, [profile, open]);

  /* ---------------------------------------------
     Change input
  --------------------------------------------- */

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* ---------------------------------------------
     Change image
  --------------------------------------------- */

  const handleImageChange = (event) => {
    const file = event.target.files?.[0];

    if (!file) return;

    setImage(file);

    const objectUrl = URL.createObjectURL(file);

    setPreview(objectUrl);
  };

  /* ---------------------------------------------
     Submit
  --------------------------------------------- */

  const handleSubmit = async () => {
    try {
      setLoading(true);
      setError("");

      const data = {
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone.trim(),
        date_of_birth: form.date_of_birth,
      };

      if (image) {
        data.image = image;
      }

      console.log("Updating profile with:", data);

      const updatedProfile =
        await profileRepo.editProfile(data);

      console.log(
        "Updated profile response:",
        updatedProfile
      );

      await onSaved(updatedProfile);

      onClose();
    } catch (err) {
      console.error(
        "Update profile error:",
        err
      );

      const backendMessage =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.response?.data?.errors;

      if (typeof backendMessage === "object") {
        setError(
          Object.values(backendMessage)
            .flat()
            .join(" ")
        );
      } else {
        setError(
          backendMessage ||
            "Something went wrong while updating your profile."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={loading ? undefined : onClose}
      fullWidth
      maxWidth="sm"
      PaperProps={{
        sx: {
          borderRadius: 4,
          overflow: "hidden",
        },
      }}
    >
      <DialogTitle
        sx={{
          fontFamily: "'Fraunces', serif",
          fontWeight: 600,
          fontSize: 25,
          color: COLORS.text,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          pb: 1,
        }}
      >
        Edit Profile

        <IconButton
          onClick={onClose}
          disabled={loading}
          sx={{
            color: COLORS.textSecondary,
          }}
        >
          <Close />
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ pt: "12px !important" }}>
        {error && (
          <Alert
            severity="error"
            sx={{
              mb: 2,
              borderRadius: 2,
            }}
          >
            {error}
          </Alert>
        )}

        {/* Avatar */}

        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            mb: 3,
          }}
        >
          <Box sx={{ position: "relative" }}>
            <Avatar
              src={preview}
              sx={{
                width: 105,
                height: 105,
                background: COLORS.primary,
                fontFamily: "'Fraunces', serif",
                fontSize: 32,
                border: "5px solid #EAF5EB",
              }}
            >
              {!preview &&
                getInitials(form.name)}
            </Avatar>

            <IconButton
              component="label"
              disabled={loading}
              sx={{
                position: "absolute",
                right: -5,
                bottom: -5,
                width: 38,
                height: 38,
                background: COLORS.primary,
                color: "#fff",
                border: "3px solid #fff",

                "&:hover": {
                  background: COLORS.primaryDark,
                },
              }}
            >
              <CameraAlt sx={{ fontSize: 18 }} />

              <input
                hidden
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </IconButton>
          </Box>
        </Box>

        {/* Form */}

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
            label="Full Name"
            name="name"
            value={form.name}
            onChange={handleChange}
            disabled={loading}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            disabled={loading}
          />

          <TextField
            fullWidth
            label="Phone"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            disabled={loading}
          />

          <TextField
            fullWidth
            label="Date of Birth"
            name="date_of_birth"
            type="date"
            value={form.date_of_birth}
            onChange={handleChange}
            disabled={loading}
            InputLabelProps={{
              shrink: true,
            }}
          />
        </Box>
      </DialogContent>

      <DialogActions
        sx={{
          px: 3,
          pb: 3,
          gap: 1,
        }}
      >
        <Button
          onClick={onClose}
          disabled={loading}
          sx={{
            color: COLORS.textSecondary,
            textTransform: "none",
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          Cancel
        </Button>

        <Button
          variant="contained"
          startIcon={
            loading ? (
              <CircularProgress
                size={17}
                sx={{ color: "#fff" }}
              />
            ) : (
              <Save />
            )
          }
          disabled={loading}
          onClick={handleSubmit}
          sx={{
            background: COLORS.primary,
            borderRadius: 2.5,
            px: 3,
            py: 1.1,
            textTransform: "none",
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 600,

            "&:hover": {
              background: COLORS.primaryDark,
            },
          }}
        >
          {loading ? "Saving..." : "Save Changes"}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

/* =====================================================
   MAIN PAGE
===================================================== */

export default function ProfilePage() {
  useProfileFonts();

  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [editOpen, setEditOpen] = useState(false);

  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  /* ===================================================
     GET PROFILE
  =================================================== */

  const {
    data: profile,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["customer-profile"],
    queryFn: profileRepo.getProfile,
  });

  /* ===================================================
     NORMALIZED PROFILE
  =================================================== */

  const user = useMemo(() => {
    if (!profile) return null;

    const name = getValue(
      profile,
      ["name", "full_name", "username"],
      "Reader"
    );

    const email = getValue(
      profile,
      ["email"],
      ""
    );

    const phone = getValue(
      profile,
      ["phone", "phone_number", "mobile"],
      ""
    );

    const dateOfBirth = getValue(
      profile,
      ["date_of_birth", "birth_date", "DOB"],
      ""
    );

    const image = getImageUrl(
      getValue(profile, [
        "avatar",
        "image",
        "profile_image",
        "profile_picture",
        "photo",
      ])
    );

    const points = getValue(
      profile,
      ["points", "loyalty_points", "user_points"],
      0
    );

    const orders = getValue(
      profile,
      ["orders_count", "total_orders"],
      0
    );

    const favorites = getValue(
      profile,
      ["favorites_count", "wishlist_count"],
      0
    );

    return {
      name,
      email,
      phone,
      dateOfBirth,
      image,
      points,
      orders,
      favorites,
    };
  }, [profile]);

  /* ===================================================
     SAVE CALLBACK
  =================================================== */

  const handleSaved = async (updatedProfile) => {
    /*
      مباشرة حدّث React Query بالبيانات الجديدة
      حتى ما نضطر ننتظر الـ GET.
    */

    if (updatedProfile) {
      queryClient.setQueryData(
        ["customer-profile"],
        updatedProfile
      );
    }

    /*
      بعدها نعمل refetch من السيرفر
      حتى نتأكد أن البيانات فعلاً محفوظة.
    */

    await queryClient.invalidateQueries({
      queryKey: ["customer-profile"],
    });

    setSnackbar({
      open: true,
      message: "Profile updated successfully.",
      severity: "success",
    });
  };

  /* ===================================================
     LOADING
  =================================================== */

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: COLORS.background,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Box sx={{ textAlign: "center" }}>
          <CircularProgress
            sx={{ color: COLORS.primary }}
          />

          <Typography
            sx={{
              mt: 2,
              fontFamily: "'Poppins', sans-serif",
              color: COLORS.textSecondary,
            }}
          >
            Loading your profile...
          </Typography>
        </Box>
      </Box>
    );
  }

  /* ===================================================
     ERROR
  =================================================== */

  if (isError) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: COLORS.background,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          px: 2,
        }}
      >
        <Card
          elevation={0}
          sx={{
            maxWidth: 500,
            width: "100%",
            borderRadius: 4,
            border: `1px solid ${COLORS.border}`,
            textAlign: "center",
            p: 4,
          }}
        >
          <Typography
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: 26,
              color: COLORS.text,
              mb: 1,
            }}
          >
            Couldn't load your profile
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              color: COLORS.textSecondary,
              fontSize: 14,
              mb: 3,
            }}
          >
            {error?.response?.data?.message ||
              "Please try again later."}
          </Typography>

          <Button
            variant="contained"
            onClick={() =>
              queryClient.invalidateQueries({
                queryKey: ["customer-profile"],
              })
            }
            sx={{
              background: COLORS.primary,
              textTransform: "none",
              borderRadius: 2.5,
            }}
          >
            Try Again
          </Button>
        </Card>
      </Box>
    );
  }

  /* ===================================================
     PAGE
  =================================================== */

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: COLORS.background,
        fontFamily: "'Poppins', sans-serif",
        pb: 8,
      }}
    >
      <SideOrnament side="left" />
      <SideOrnament side="right" />

      {/* =================================================
          SIMPLE BACK HEADER
      ================================================= */}

      <Box
        sx={{
          height: { xs: 64, md: 72 },
          borderBottom: `1px solid ${COLORS.border}`,
          background: "rgba(247,251,244,.95)",
          backdropFilter: "blur(10px)",
          position: "sticky",
          top: 0,
          zIndex: 20,
        }}
      >
        <Box
          sx={{
            maxWidth: 1180,
            height: "100%",
            mx: "auto",
            px: { xs: 2, md: 4 },
            display: "flex",
            alignItems: "center",
          }}
        >
          <IconButton
            onClick={() => navigate("/settings")}
            aria-label="Back to settings"
            sx={{
              color: COLORS.primary,
              width: 44,
              height: 44,

              "&:hover": {
                background: "#EAF5EB",
              },
            }}
          >
            <ArrowBackIosNew
              sx={{
                fontSize: 18,
              }}
            />
          </IconButton>
        </Box>
      </Box>

      {/* =================================================
          MAIN
      ================================================= */}

      <Box
        component="main"
        sx={{
          maxWidth: 1180,
          mx: "auto",
          px: { xs: 2, md: 4 },
          pt: { xs: 4, md: 6 },
        }}
      >
        {/* Page Heading */}

        <Box sx={{ mb: 4 }}>
          <Typography
            sx={{
              fontFamily: "'Fraunces', serif",
              fontWeight: 600,
              fontSize: {
                xs: 34,
                sm: 42,
                md: 48,
              },
              lineHeight: 1.1,
              color: COLORS.text,
            }}
          >
            My Profile
          </Typography>

          <Typography
            sx={{
              fontFamily: "'Poppins', sans-serif",
              color: COLORS.textSecondary,
              fontSize: 14.5,
              mt: 1,
            }}
          >
            Your little corner of the library.
          </Typography>
        </Box>

        {/* =================================================
            PROFILE HERO
        ================================================= */}

        <Card
          elevation={0}
          sx={{
            borderRadius: 5,
            overflow: "hidden",
            border: `1px solid ${COLORS.border}`,
            boxShadow:
              "0 20px 50px rgba(27,94,32,.08)",
            mb: 3,
          }}
        >
          <Box
            sx={{
              height: { xs: 105, md: 140 },
              background:
                "linear-gradient(135deg,#1B5E20,#123018)",
              position: "relative",
              overflow: "hidden",

              "&::before": {
                content: '""',
                position: "absolute",
                width: 230,
                height: 230,
                borderRadius: "50%",
                border:
                  "1px solid rgba(255,255,255,.08)",
                right: -70,
                top: -90,
              },

              "&::after": {
                content: '""',
                position: "absolute",
                width: 150,
                height: 150,
                borderRadius: "50%",
                border:
                  "1px solid rgba(255,255,255,.06)",
                right: 100,
                top: -75,
              },
            }}
          />

          <Box
            sx={{
              px: { xs: 2.5, md: 4 },
              pb: 3,
            }}
          >
            <Box
              sx={{
                display: "flex",
                flexDirection: {
                  xs: "column",
                  md: "row",
                },
                alignItems: {
                  xs: "center",
                  md: "flex-end",
                },
                gap: 2.5,
                mt: { xs: -5, md: -6 },
                position: "relative",
              }}
            >
              {/* Avatar */}

              <Avatar
                src={user?.image}
                sx={{
                  width: { xs: 100, md: 120 },
                  height: { xs: 100, md: 120 },
                  background:
                    "linear-gradient(135deg,#43A047,#1B5E20)",
                  border: "6px solid #fff",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,.12)",
                  fontFamily: "'Fraunces', serif",
                  fontSize: 36,
                  fontWeight: 600,
                  flexShrink: 0,
                }}
              >
                {!user?.image &&
                  getInitials(user?.name)}
              </Avatar>

              {/* Name */}

              <Box
                sx={{
                  flex: 1,
                  minWidth: 0,
                  textAlign: {
                    xs: "center",
                    md: "left",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily: "'Fraunces', serif",
                    fontSize: {
                      xs: 26,
                      md: 31,
                    },
                    fontWeight: 600,
                    color: COLORS.text,
                  }}
                >
                  {user?.name}
                </Typography>

                <Typography
                  sx={{
                    fontFamily: "'Poppins', sans-serif",
                    fontSize: 13.5,
                    color: COLORS.textSecondary,
                    mt: 0.5,
                  }}
                >
                  {user?.email ||
                    "Welcome to your reading space"}
                </Typography>
              </Box>

              {/* Edit */}

              <Button
                variant="contained"
                startIcon={<Edit />}
                onClick={() => setEditOpen(true)}
                sx={{
                  background: COLORS.primary,
                  borderRadius: 2.5,
                  px: 2.5,
                  py: 1.15,
                  textTransform: "none",
                  fontFamily: "'Poppins', sans-serif",
                  fontWeight: 600,
                  boxShadow:
                    "0 8px 20px rgba(27,94,32,.22)",

                  "&:hover": {
                    background: COLORS.primaryDark,
                  },
                }}
              >
                Edit Profile
              </Button>
            </Box>
          </Box>
        </Card>

        {/* =================================================
            STATS
        ================================================= */}

        <Box
          sx={{
            display: "flex",
            flexDirection: {
              xs: "column",
              sm: "row",
            },
            gap: 2,
            mb: 3,
          }}
        >
          <StatCard
            icon={<ShoppingBag />}
            number={user?.orders ?? 0}
            label="Orders"
          />

          <StatCard
            icon={<Stars />}
            number={user?.points ?? 0}
            label="Reading Points"
          />

          <StatCard
            icon={<Favorite />}
            number={user?.favorites ?? 0}
            label="Favorites"
          />
        </Box>

        {/* =================================================
            INFORMATION + READING CARD
        ================================================= */}

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              md: "1.3fr .7fr",
            },
            gap: 3,
          }}
        >
          {/* Personal Information */}

          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              border: `1px solid ${COLORS.border}`,
              boxShadow:
                "0 10px 30px rgba(0,0,0,.04)",
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2.5, md: 3.5 },
              }}
            >
              <Typography
                sx={{
                  fontFamily: "'Fraunces', serif",
                  fontSize: 24,
                  fontWeight: 600,
                  color: COLORS.text,
                }}
              >
                Personal Information
              </Typography>

              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 13,
                  color: COLORS.muted,
                  mt: 0.5,
                  mb: 2.5,
                }}
              >
                The details connected to your account.
              </Typography>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                  },
                  gap: 1.5,
                }}
              >
                <ProfileInfoItem
                  icon={<Person />}
                  label="Full Name"
                  value={user?.name}
                />

                <ProfileInfoItem
                  icon={<Email />}
                  label="Email Address"
                  value={user?.email}
                />

                <ProfileInfoItem
                  icon={<Phone />}
                  label="Phone Number"
                  value={user?.phone}
                />

                <ProfileInfoItem
                  icon={<CalendarMonth />}
                  label="Date of Birth"
                  value={
                    user?.dateOfBirth
                      ? String(
                          user.dateOfBirth
                        ).substring(0, 10)
                      : ""
                  }
                />
              </Box>
            </CardContent>
          </Card>

          {/* Reading Card */}

          <Card
            elevation={0}
            sx={{
              borderRadius: 4,
              border: `1px solid ${COLORS.border}`,
              background: COLORS.cream,
              overflow: "hidden",
              position: "relative",
            }}
          >
            <CardContent
              sx={{
                p: { xs: 2.5, md: 3.5 },
                position: "relative",
                zIndex: 1,
              }}
            >
              <AutoStories
                sx={{
                  color: COLORS.gold,
                  fontSize: 34,
                  mb: 2,
                }}
              />

              <Typography
                sx={{
                  fontFamily: "'Fraunces', serif",
                  fontWeight: 600,
                  fontSize: 24,
                  color: COLORS.text,
                  lineHeight: 1.2,
                }}
              >
                Keep turning pages.
              </Typography>

              <Typography
                sx={{
                  fontFamily: "'Poppins', sans-serif",
                  fontSize: 13,
                  color: "#8A7B5E",
                  lineHeight: 1.7,
                  mt: 1.5,
                }}
              >
                Every book you discover is another
                little journey waiting for you.
              </Typography>

              <Divider
                sx={{
                  my: 2.5,
                  borderColor: "#E8DEC8",
                }}
              />

              <Typography
                sx={{
                  fontFamily: "'Fraunces', serif",
                  fontStyle: "italic",
                  fontSize: 17,
                  color: COLORS.text,
                  lineHeight: 1.5,
                }}
              >
                "A reader lives a thousand lives
                before he dies."
              </Typography>
            </CardContent>

            <Box
              sx={{
                position: "absolute",
                width: 160,
                height: 160,
                borderRadius: "50%",
                border: "1px solid #E8DEC8",
                right: -70,
                bottom: -70,
              }}
            />
          </Card>
        </Box>
      </Box>

      {/* =================================================
          EDIT DIALOG
      ================================================= */}

      <EditProfileDialog
        open={editOpen}
        onClose={() => setEditOpen(false)}
        profile={profile}
        onSaved={handleSaved}
      />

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
