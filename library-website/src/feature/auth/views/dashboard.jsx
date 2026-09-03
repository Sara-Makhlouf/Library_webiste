import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
  TextField,
  Drawer,
  useMediaQuery,
} from "@mui/material";

import { useTheme } from "@mui/material/styles";

import {
  AutoStories,
  Psychology,
  Science,
  Museum,
  ChildCare,
  ArrowForwardIos,
  HistoryEdu,
  Menu as MenuIcon,
  Close,
  East,
  FormatQuote,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";

// =========================
// FONTS
// =========================
function useBooklyFonts() {
  useEffect(() => {
    const id = "bookly-fonts";

    if (document.getElementById(id)) return;

    const link = document.createElement("link");

    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Poppins:wght@400;500;600;700&display=swap";

    document.head.appendChild(link);
  }, []);
}

// =========================
// ORNAMENTAL SIDE BORDERS
// =========================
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
          id={`vine-${side}`}
          patternUnits="userSpaceOnUse"
          width="60"
          height="150"
        >
          <path
            d="M8,0 C28,15 4,35 24,50 C44,65 8,85 28,100 C46,113 10,132 24,150"
            fill="none"
            stroke="#2E7D32"
            strokeWidth="1.4"
          />

          <path
            d="M24,20 C34,18 36,28 26,32 C22,26 20,22 24,20 Z"
            fill="#43A047"
          />

          <path
            d="M14,45 C6,42 6,52 16,54 C18,48 18,46 14,45 Z"
            fill="#2E7D32"
          />

          <path
            d="M28,72 C38,70 40,80 30,82 C26,76 24,74 28,72 Z"
            fill="#43A047"
          />

          <path
            d="M12,98 C4,96 4,106 14,108 C16,102 16,100 12,98 Z"
            fill="#2E7D32"
          />

          <path
            d="M26,124 C36,122 38,132 28,134 C24,128 22,126 26,124 Z"
            fill="#43A047"
          />
        </pattern>
      </defs>

      <rect
        x="0"
        y="0"
        width="60"
        height="600"
        fill={`url(#vine-${side})`}
      />
    </Box>
  );
}

// =========================
// HERO ILLUSTRATION
// =========================
function StackedBooksArt() {
  return (
    <Box
      component="svg"
      role="img"
      aria-label="Illustration of a stack of books with a small growing vine"
      viewBox="0 0 320 320"
      sx={{
        width: "100%",
        height: "100%",
      }}
    >
      <ellipse
        cx="160"
        cy="262"
        rx="108"
        ry="14"
        fill="#1B5E20"
        opacity="0.08"
      />

      <rect
        x="66"
        y="228"
        width="188"
        height="26"
        rx="4"
        fill="#1B5E20"
      />

      <rect
        x="66"
        y="228"
        width="188"
        height="6"
        rx="3"
        fill="#43A047"
        opacity="0.5"
      />

      <rect
        x="84"
        y="198"
        width="156"
        height="26"
        rx="4"
        fill="#2E7D32"
      />

      <rect
        x="84"
        y="198"
        width="156"
        height="6"
        rx="3"
        fill="#7CC684"
        opacity="0.5"
      />

      <rect
        x="72"
        y="168"
        width="176"
        height="26"
        rx="4"
        fill="#123018"
      />

      <rect
        x="72"
        y="168"
        width="176"
        height="6"
        rx="3"
        fill="#43A047"
        opacity="0.4"
      />

      <path
        d="M96,158 C96,150 108,146 160,146 C212,146 224,150 224,158 L224,164 C224,156 212,152 160,152 C108,152 96,156 96,164 Z"
        fill="#F5FBF6"
        stroke="#D9EEDB"
        strokeWidth="1.5"
      />

      <path
        d="M96,158 C120,152 140,152 160,156 L160,164 C140,160 120,160 96,164 Z"
        fill="#EAF3EA"
      />

      <path
        d="M224,158 C200,152 180,152 160,156 L160,164 C180,160 200,160 224,164 Z"
        fill="#EAF3EA"
      />

      <path
        d="M160,146 C158,126 176,118 168,98 C162,84 172,72 168,58"
        fill="none"
        stroke="#2E7D32"
        strokeWidth="2.5"
      />

      <path
        d="M168,100 C180,96 184,108 172,112 C168,106 164,102 168,100 Z"
        fill="#43A047"
      />

      <path
        d="M164,72 C152,70 152,82 164,84 C166,78 168,74 164,72 Z"
        fill="#2E7D32"
      />

      <path
        d="M168,58 C176,50 188,54 186,64 C180,66 174,64 168,58 Z"
        fill="#43A047"
      />

      <circle
        cx="238"
        cy="246"
        r="6"
        fill="#123018"
      />
    </Box>
  );
}

// =========================
// TORN PAPER DIVIDER
// =========================
function TornEdge({
  fill = "#123018",
  flip = false,
}) {
  return (
    <Box
      aria-hidden="true"
      component="svg"
      viewBox="0 0 1200 26"
      preserveAspectRatio="none"
      sx={{
        display: "block",
        width: "100%",
        height: 22,
        position: "relative",
        transform: flip ? "scaleY(-1)" : "none",
      }}
    >
      <path
        d="M0,0 L0,14 L20,6 L45,18 L70,4 L95,16 L120,2 L145,20 L170,8 L195,15 L220,3 L245,17 L270,7 L295,19 L320,5 L345,14 L370,2 L395,18 L420,9 L445,16 L470,4 L495,20 L520,8 L545,13 L570,3 L595,17 L620,6 L645,19 L670,9 L695,15 L720,2 L745,18 L770,7 L795,16 L820,4 L845,20 L870,8 L895,14 L920,3 L945,17 L970,6 L995,19 L1020,9 L1045,15 L1070,2 L1095,18 L1120,7 L1145,16 L1170,4 L1200,14 L1200,0 Z"
        fill={fill}
      />
    </Box>
  );
}

// =========================
// NAVIGATION
// =========================

const NAV_LINKS = [
  {
    label: "Home",
    path: "/",
  },
  {
    label: "Carts",
    path: "/cart",
  },
  {
    label: "Favourate",
    path: "/favourites",
  },
  {
    label: "Setting",
    path: "/settings",
  },
  {
    label: "Tab to see more",
    path: "/more",
  },
];

// =========================
// DATA
// =========================

const CATEGORIES = [
  {
    label: "Fiction & Novels",
    icon: <AutoStories />,
    count: "312 titles",
    tone: "#2E7D32",
  },
  {
    label: "Self Development",
    icon: <Psychology />,
    count: "148 titles",
    tone: "#1B5E20",
  },
  {
    label: "Science & Tech",
    icon: <Science />,
    count: "96 titles",
    tone: "#43A047",
  },
  {
    label: "History",
    icon: <Museum />,
    count: "204 titles",
    tone: "#2E7D32",
  },
  {
    label: "Children's Books",
    icon: <ChildCare />,
    count: "77 titles",
    tone: "#1B5E20",
  },
];

const FEATURED_BOOKS = [
  {
    title: "The Psychology of Money",
    author: "Morgan Housel",
    price: "$18.00",
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    price: "$15.00",
  },
  {
    title: "Deep Work",
    author: "Cal Newport",
    price: "$20.00",
  },
  {
    title: "Sapiens",
    author: "Yuval Noah Harari",
    price: "$22.00",
  },
];

const NEW_ARRIVALS = [
  {
    title: "The Midnight Library",
    author: "Matt Haig",
    price: "$16.50",
    tag: "New",
  },
  {
    title: "Educated",
    author: "Tara Westover",
    price: "$17.00",
    tag: "New",
  },
  {
    title: "Thinking, Fast and Slow",
    author: "Daniel Kahneman",
    price: "$19.00",
    tag: "New",
  },
  {
    title: "The Silent Patient",
    author: "Alex Michaelides",
    price: "$14.00",
    tag: "New",
  },
];

const SPINE_TONES = [
  "#2E7D32",
  "#1B5E20",
  "#43A047",
  "#2E7D32",
];

// =========================
// COMPONENT
// =========================

export default function HomePage() {
  const theme = useTheme();

  const navigate = useNavigate();

  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  const [scrolled, setScrolled] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useBooklyFonts();

  // =========================
  // SCROLL
  // =========================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // =========================
  // LOGO
  // =========================

  const Logo = ({ dark = false }) => (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: 1.25,
      }}
    >
      <Box
        sx={{
          width: 38,
          height: 38,
          borderRadius: "50% 50% 50% 4px",
          background:
            "linear-gradient(135deg,#43A047,#1B5E20)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "#fff",
          boxShadow:
            "0 6px 16px rgba(27,94,32,.28)",
          flexShrink: 0,
        }}
      >
        <HistoryEdu sx={{ fontSize: 20 }} />
      </Box>

      <Typography
        dir="rtl"
        sx={{
          fontFamily: "'Amiri', serif",
          fontWeight: 700,
          fontSize: 22,
          lineHeight: 1,
          color: dark ? "#fff" : "#1B5E20",
        }}
      >
        Hiber&Waraq
      </Typography>
    </Box>
  );

  // =========================
  // NAVIGATION HANDLER
  // =========================

  const handleNavClick = (path) => {
    setDrawerOpen(false);
    navigate(path);
  };

  // =========================
  // RENDER
  // =========================

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#F7FBF4",
        fontFamily: "'Poppins', sans-serif",
      }}
    >
      <SideOrnament side="left" />
      <SideOrnament side="right" />

      {/* =========================
          TOP NAV
      ========================== */}

      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: scrolled
            ? "rgba(247,251,244,.92)"
            : "transparent",
          backdropFilter: scrolled
            ? "blur(10px)"
            : "none",
          borderBottom: scrolled
            ? "1px solid #E3EFE4"
            : "1px solid transparent",
          transition:
            "background .25s ease, border-color .25s ease",
        }}
      >
        <Box
          sx={{
            maxWidth: 1180,
            mx: "auto",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            px: {
              xs: 2,
              md: 4,
            },
            height: 78,
          }}
        >
          <Logo />

          {/* =========================
              DESKTOP NAV
          ========================== */}

          {!isMobile && (
            <Box
              component="nav"
              aria-label="Main"
              sx={{
                display: "flex",
                alignItems: "center",
                gap: 4,
              }}
            >
              {NAV_LINKS.map((link, i) => (
                <Typography
                  key={link.label}
                  component={Link}
                  to={link.path}
                  sx={{
                    fontFamily:
                      "'Poppins', sans-serif",
                    fontSize: 14.5,
                    fontWeight:
                      i === 0 ? 600 : 500,
                    color:
                      i === 0
                        ? "#1B5E20"
                        : "#5C6B5D",
                    textDecoration: "none",
                    cursor: "pointer",
                    transition:
                      "color .2s ease",
                    "&:hover": {
                      color: "#1B5E20",
                    },
                  }}
                >
                  {link.label}
                </Typography>
              ))}
            </Box>
          )}

          {/* =========================
              DESKTOP BUTTON
          ========================== */}

          {!isMobile ? (
            <Button
              variant="contained"
              onClick={() => navigate("/books")}
              sx={{
                background: "#1B5E20",
                borderRadius: 2.5,
                textTransform: "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 2.75,
                boxShadow:
                  "0 8px 20px rgba(27,94,32,.24)",
                "&:hover": {
                  background: "#164D1A",
                },
              }}
            >
              Browse Library
            </Button>
          ) : (
            <IconButton
              onClick={() => setDrawerOpen(true)}
              sx={{
                color: "#1B5E20",
              }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* =========================
          MOBILE NAV DRAWER
      ========================== */}

      <Drawer
        anchor="top"
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
      >
        <Box
          sx={{
            p: 3,
            background: "#123018",
            color: "#fff",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 3,
            }}
          >
            <Logo dark />

            <IconButton
              onClick={() => setDrawerOpen(false)}
              sx={{
                color: "#fff",
              }}
              aria-label="Close menu"
            >
              <Close />
            </IconButton>
          </Box>

          <Box
            component="nav"
            aria-label="Main"
            sx={{
              display: "flex",
              flexDirection: "column",
              gap: 2.5,
            }}
          >
            {NAV_LINKS.map((link) => (
              <Typography
                key={link.label}
                component={Link}
                to={link.path}
                onClick={() =>
                  setDrawerOpen(false)
                }
                sx={{
                  fontFamily:
                    "'Poppins', sans-serif",
                  fontSize: 17,
                  fontWeight: 500,
                  color: "#fff",
                  textDecoration: "none",
                  cursor: "pointer",
                  "&:hover": {
                    color: "#A5D6A7",
                  },
                }}
              >
                {link.label}
              </Typography>
            ))}

            <Button
              variant="contained"
              onClick={() =>
                handleNavClick("/books")
              }
              sx={{
                background: "#43A047",
                borderRadius: 2.5,
                textTransform: "none",
                fontWeight: 600,
                mt: 1,
                alignSelf: "flex-start",
                px: 3,
                "&:hover": {
                  background: "#388E3C",
                },
              }}
            >
              Browse Library
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* =========================
          HERO
      ========================== */}

      <Box
        component="section"
        sx={{
          position: "relative",
          maxWidth: 1180,
          mx: "auto",
          px: {
            xs: 2,
            md: 4,
          },
          pt: {
            xs: 4,
            md: 6,
          },
          pb: {
            xs: 6,
            md: 8,
          },
          display: "grid",
          gridTemplateColumns: {
            xs: "1fr",
            md: "1.15fr 0.85fr",
          },
          gap: {
            xs: 4,
            md: 2,
          },
          alignItems: "center",
        }}
      >
        <Box>
          <Chip
            label="A quieter corner of the internet for readers"
            sx={{
              background: "#E8F5E9",
              color: "#1B5E20",
              fontFamily:
                "'Poppins', sans-serif",
              fontWeight: 500,
              fontSize: 12.5,
              mb: 2.5,
              px: 0.5,
            }}
          />

          <Typography
            component="h1"
            sx={{
              fontFamily:
                "'Fraunces', serif",
              fontWeight: 600,
              fontSize: {
                xs: 36,
                sm: 46,
                md: 54,
              },
              lineHeight: 1.08,
              color: "#152E17",
              maxWidth: 560,
              m: 0,
            }}
          >
            Books worth staying up late for.
          </Typography>

          <Typography
            sx={{
              fontFamily:
                "'Poppins', sans-serif",
              fontSize: 16,
              color: "#5C6B5D",
              mt: 2.5,
              maxWidth: 460,
              lineHeight: 1.7,
            }}
          >
            Hiber&Waraq is a small independent
            bookshop, online. We hand-pick every
            title on the shelf and ship it to your
            door in a few days.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 1.5,
              mt: 4,
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              endIcon={
                <East
                  sx={{
                    fontSize:
                      "16px !important",
                  }}
                />
              }
              onClick={() => navigate("/books")}
              sx={{
                background: "#1B5E20",
                borderRadius: 2.5,
                textTransform: "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 3.25,
                py: 1.25,
                boxShadow:
                  "0 10px 24px rgba(27,94,32,.26)",
                "&:hover": {
                  background: "#164D1A",
                },
              }}
            >
              Start Browsing
            </Button>

            <Button
              variant="outlined"
              onClick={() => {
                document
                  .getElementById("about")
                  ?.scrollIntoView({
                    behavior: "smooth",
                  });
              }}
              sx={{
                borderColor: "#C7DBC8",
                color: "#1B5E20",
                borderRadius: 2.5,
                textTransform: "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 3.25,
                py: 1.25,
                "&:hover": {
                  borderColor: "#1B5E20",
                  background: "#F1F8F1",
                },
              }}
            >
              Our Story
            </Button>
          </Box>

          <Box
            sx={{
              display: "flex",
              gap: {
                xs: 3,
                sm: 5,
              },
              mt: {
                xs: 5,
                md: 6,
              },
              flexWrap: "wrap",
            }}
          >
            {[
              ["840+", "titles in stock"],
              ["12k", "readers served"],
              ["4.9", "average rating"],
            ].map(([n, l]) => (
              <Box key={l}>
                <Typography
                  sx={{
                    fontFamily:
                      "'Fraunces', serif",
                    fontWeight: 600,
                    fontSize: 26,
                    color: "#1B5E20",
                  }}
                >
                  {n}
                </Typography>

                <Typography
                  sx={{
                    fontFamily:
                      "'Poppins', sans-serif",
                    fontSize: 12.5,
                    color: "#8A968B",
                  }}
                >
                  {l}
                </Typography>
              </Box>
            ))}
          </Box>
        </Box>

        <Box
          sx={{
            position: "relative",
            width: "100%",
            aspectRatio: "1 / 1",
            maxWidth: 380,
            mx: "auto",
            borderRadius: "32px",
            background:
              "linear-gradient(160deg,#FFFFFF,#EBF6EC)",
            border: "1px solid #D9EEDB",
            boxShadow:
              "0 24px 60px rgba(27,94,32,.16)",
            overflow: "hidden",
            p: 3,
          }}
        >
          <StackedBooksArt />
        </Box>
      </Box>

      {/* =========================
          CATEGORIES
      ========================== */}

      <Box
        component="section"
        id="categories"
        sx={{
          maxWidth: 1180,
          mx: "auto",
          px: {
            xs: 2,
            md: 4,
          },
          pb: {
            xs: 6,
            md: 8,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            mb: 2.5,
          }}
        >
          <Box>
            <Typography
              component="h2"
              sx={{
                fontFamily:
                  "'Fraunces', serif",
                fontWeight: 600,
                fontSize: {
                  xs: 22,
                  sm: 26,
                },
                color: "#152E17",
                m: 0,
              }}
            >
              Shop by category
            </Typography>

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                color: "#8A968B",
                fontSize: 14,
                mt: 0.5,
              }}
            >
              Five sections, all worth getting
              lost in.
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 2,
            overflowX: "auto",
            pb: 1,
            "&::-webkit-scrollbar": {
              display: "none",
            },
          }}
        >
          {CATEGORIES.map((cat) => (
            <Box
              key={cat.label}
              role="button"
              tabIndex={0}
              onClick={() =>
                navigate("/categories")
              }
              sx={{
                flex: "0 0 210px",
                borderRadius: 3,
                background: "#fff",
                border:
                  "1px solid #EAF3EA",
                p: 2.5,
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
                transition:
                  "transform .2s ease, box-shadow .2s ease",
                "&:hover": {
                  transform:
                    "translateY(-4px)",
                  boxShadow:
                    "0 14px 28px rgba(27,94,32,.12)",
                },
                "&:focus-visible": {
                  outline:
                    "2px solid #1B5E20",
                  outlineOffset: 2,
                },
                "&::before": {
                  content: '""',
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: 5,
                  height: "100%",
                  background: cat.tone,
                },
              }}
            >
              <Box
                sx={{
                  color: cat.tone,
                  mb: 1.5,
                }}
              >
                {cat.icon}
              </Box>

              <Typography
                sx={{
                  fontFamily:
                    "'Poppins', sans-serif",
                  fontWeight: 600,
                  fontSize: 15,
                  color: "#1B2E1C",
                }}
              >
                {cat.label}
              </Typography>

              <Typography
                sx={{
                  fontFamily:
                    "'Poppins', sans-serif",
                  fontSize: 12.5,
                  color: "#9AA69B",
                  mt: 0.5,
                }}
              >
                {cat.count}
              </Typography>
            </Box>
          ))}
        </Box>
      </Box>

      {/* =========================
          FEATURED BOOKS
      ========================== */}

      <Box
        component="section"
        id="books"
        sx={{
          maxWidth: 1180,
          mx: "auto",
          px: {
            xs: 2,
            md: 4,
          },
          pb: {
            xs: 6,
            md: 8,
          },
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent:
              "space-between",
            alignItems: "flex-end",
            mb: 2.5,
          }}
        >
          <Typography
            component="h2"
            sx={{
              fontFamily:
                "'Fraunces', serif",
              fontWeight: 600,
              fontSize: {
                xs: 22,
                sm: 26,
              },
              color: "#152E17",
              m: 0,
            }}
          >
            Featured on the shelf
          </Typography>

          <Button
            endIcon={
              <ArrowForwardIos
                sx={{
                  fontSize:
                    "12px !important",
                }}
              />
            }
            onClick={() =>
              navigate("/books")
            }
            sx={{
              color: "#2E7D32",
              textTransform: "none",
              fontFamily:
                "'Poppins', sans-serif",
              fontWeight: 600,
            }}
          >
            View All
          </Button>
        </Box>

        <Box
          sx={{
            display: "flex",
            gap: 2.5,
            overflowX: "auto",
            pb: 3,
            pt: 1,
            px: 0.5,
            position: "relative",
            "&::-webkit-scrollbar": {
              height: 6,
            },
            "&::-webkit-scrollbar-thumb": {
              background: "#D5E8D6",
              borderRadius: 3,
            },
            "&::after": {
              content: '""',
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 8,
              height: 10,
              background:
                "linear-gradient(180deg,#1B5E20,#134317)",
              borderRadius: 2,
              boxShadow:
                "0 6px 14px rgba(27,94,32,.25)",
              zIndex: 0,
            },
          }}
        >
          {FEATURED_BOOKS.map((book, i) => (
            <Box
              key={book.title}
              onClick={() =>
                navigate("/books")
              }
              sx={{
                flex: "0 0 auto",
                display: "flex",
                alignItems: "flex-end",
                cursor: "pointer",
                position: "relative",
                zIndex: 1,
                transition:
                  "transform .2s ease",
                "&:hover": {
                  transform:
                    "translateY(-10px)",
                },
              }}
            >
              <Box
                sx={{
                  width: 54,
                  height: 190,
                  borderRadius:
                    "3px 8px 8px 3px",
                  background: `linear-gradient(180deg, ${
                    SPINE_TONES[
                      i %
                        SPINE_TONES.length
                    ]
                  }, #1B5E20)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent:
                    "center",
                  boxShadow:
                    "3px 4px 12px rgba(27,94,32,.18)",
                  flexShrink: 0,
                  position: "relative",
                  "&::before": {
                    content: '""',
                    position: "absolute",
                    top: 10,
                    bottom: 10,
                    left: 6,
                    width: 2,
                    borderRadius: 2,
                    background:
                      "rgba(255,255,255,.25)",
                  },
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    top: 10,
                    bottom: 10,
                    right: 6,
                    width: 2,
                    borderRadius: 2,
                    background:
                      "rgba(255,255,255,.25)",
                  },
                }}
              >
                <Typography
                  sx={{
                    color: "#fff",
                    fontFamily:
                      "'Fraunces', serif",
                    fontWeight: 600,
                    fontSize: 13,
                    writingMode:
                      "vertical-rl",
                    transform:
                      "rotate(180deg)",
                    whiteSpace: "nowrap",
                    maxHeight: 170,
                    overflow: "hidden",
                    textOverflow:
                      "ellipsis",
                  }}
                >
                  {book.title}
                </Typography>
              </Box>

              <Card
                sx={{
                  width: 180,
                  ml: "-4px",
                  borderRadius:
                    "0 12px 12px 0",
                  boxShadow:
                    "0 10px 30px rgba(0,0,0,.06)",
                  border:
                    "1px solid #EAF3EA",
                }}
              >
                <CardContent
                  sx={{
                    p: 2,
                  }}
                >
                  <Typography
                    sx={{
                      fontWeight: 700,
                      fontFamily:
                        "'Poppins', sans-serif",
                      fontSize: 14.5,
                      display:
                        "-webkit-box",
                      WebkitLineClamp: 2,
                      WebkitBoxOrient:
                        "vertical",
                      overflow: "hidden",
                    }}
                  >
                    {book.title}
                  </Typography>

                  <Typography
                    sx={{
                      color: "#888",
                      fontSize: 12.5,
                      fontFamily:
                        "'Poppins', sans-serif",
                      mb: 1.5,
                    }}
                  >
                    {book.author}
                  </Typography>

                  <Box
                    sx={{
                      display: "flex",
                      justifyContent:
                        "space-between",
                      alignItems:
                        "center",
                    }}
                  >
                    <Typography
                      sx={{
                        fontWeight: 700,
                        color: "#2E7D32",
                        fontFamily:
                          "'Poppins', sans-serif",
                      }}
                    >
                      {book.price}
                    </Typography>

                    <Button
                      size="small"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate("/books");
                      }}
                      sx={{
                        color: "#2E7D32",
                        textTransform:
                          "none",
                        fontFamily:
                          "'Poppins', sans-serif",
                        minWidth: 0,
                        px: 1,
                      }}
                    >
                      View
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Box>
          ))}
        </Box>
      </Box>

      {/* =========================
          NEW ARRIVALS
      ========================== */}

      <Box
        component="section"
        sx={{
          maxWidth: 1180,
          mx: "auto",
          px: {
            xs: 2,
            md: 4,
          },
          pb: {
            xs: 6,
            md: 8,
          },
        }}
      >
        <Typography
          component="h2"
          sx={{
            fontFamily:
              "'Fraunces', serif",
            fontWeight: 600,
            fontSize: {
              xs: 22,
              sm: 26,
            },
            color: "#152E17",
            m: 0,
          }}
        >
          New arrivals
        </Typography>

        <Card
          sx={{
            borderRadius: 4,
            border:
              "1px solid #EAF3EA",
            boxShadow:
              "0 10px 30px rgba(0,0,0,.04)",
            mt: 2.5,
          }}
        >
          {NEW_ARRIVALS.map(
            (book, i) => (
              <Box
                key={book.title}
                onClick={() =>
                  navigate("/books")
                }
                sx={{
                  display: "flex",
                  alignItems:
                    "center",
                  gap: 2,
                  px: {
                    xs: 2,
                    sm: 3,
                  },
                  py: 2,
                  cursor: "pointer",
                  borderBottom:
                    i <
                    NEW_ARRIVALS.length -
                      1
                      ? "1px dashed #E3EFE4"
                      : "none",
                  "&:hover": {
                    background:
                      "#F7FBF4",
                  },
                }}
              >
                <Typography
                  sx={{
                    fontFamily:
                      "'Fraunces', serif",
                    fontWeight: 600,
                    fontSize: 15,
                    color: "#C7D8C8",
                    width: 28,
                    flexShrink: 0,
                  }}
                >
                  {String(i + 1).padStart(
                    2,
                    "0"
                  )}
                </Typography>

                <Box
                  sx={{
                    flex: 1,
                    minWidth: 0,
                  }}
                >
                  <Typography
                    sx={{
                      fontFamily:
                        "'Poppins', sans-serif",
                      fontWeight: 600,
                      fontSize: 15,
                      color: "#1B2E1C",
                    }}
                    noWrap
                  >
                    {book.title}
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily:
                        "'Poppins', sans-serif",
                      fontSize: 12.5,
                      color: "#9AA69B",
                    }}
                    noWrap
                  >
                    {book.author}
                  </Typography>
                </Box>

                <Chip
                  label={book.tag}
                  size="small"
                  sx={{
                    background:
                      "#FFF8E1",
                    color: "#B78A00",
                    fontFamily:
                      "'Poppins', sans-serif",
                    fontWeight: 600,
                    fontSize: 11,
                    display: {
                      xs: "none",
                      sm: "flex",
                    },
                  }}
                />

                <Typography
                  sx={{
                    fontFamily:
                      "'Poppins', sans-serif",
                    fontWeight: 700,
                    color: "#2E7D32",
                    flexShrink: 0,
                  }}
                >
                  {book.price}
                </Typography>
              </Box>
            )
          )}
        </Card>
      </Box>

      {/* =========================
          ABOUT
      ========================== */}

      <Box
        component="section"
        id="about"
        sx={{
          background: "#FAF6EC",
          py: {
            xs: 6,
            md: 8,
          },
        }}
      >
        <Box
          sx={{
            maxWidth: 720,
            mx: "auto",
            px: 3,
            textAlign: "center",
          }}
        >
          <FormatQuote
            aria-hidden="true"
            sx={{
              fontSize: 34,
              color: "#C9A227",
              transform: "scaleX(-1)",
            }}
          />

          <Typography
            sx={{
              fontFamily:
                "'Fraunces', serif",
              fontWeight: 500,
              fontSize: {
                xs: 20,
                sm: 24,
              },
              color: "#152E17",
              lineHeight: 1.5,
              mt: 1,
            }}
          >
            We started Hiber&Waraq because
            the best recommendation is still
            one person telling another about a
            book that kept them up too late.
          </Typography>

          <Typography
            sx={{
              fontFamily:
                "'Poppins', sans-serif",
              fontSize: 13.5,
              color: "#8A7B5E",
              mt: 2.5,
            }}
          >
            The Hiber&Waraq team
          </Typography>
        </Box>
      </Box>

      {/* =========================
          NEWSLETTER
      ========================== */}

      <Box
        sx={{
          background:
            "linear-gradient(150deg,#1B5E20,#123018)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position: "absolute",
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius: "50%",
            border:
              "1px solid rgba(255,255,255,.1)",
          }}
        />

        <Box
          sx={{
            maxWidth: 1180,
            mx: "auto",
            px: {
              xs: 2,
              md: 4,
            },
            py: {
              xs: 6,
              md: 7,
            },
            display: "flex",
            flexDirection: {
              xs: "column",
              md: "row",
            },
            justifyContent:
              "space-between",
            alignItems: {
              xs: "flex-start",
              md: "center",
            },
            gap: 3,
            position: "relative",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Fraunces', serif",
                fontWeight: 600,
                fontSize: {
                  xs: 22,
                  sm: 26,
                },
                color: "#fff",
              }}
            >
              One good book, every Sunday.
            </Typography>

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                color: "#B7CCB8",
                fontSize: 14,
                mt: 0.75,
              }}
            >
              A short note from us, no spam,
              unsubscribe any time.
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={(e) =>
              e.preventDefault()
            }
            sx={{
              display: "flex",
              gap: 1.25,
              width: {
                xs: "100%",
                md: "auto",
              },
            }}
          >
            <TextField
              type="email"
              required
              placeholder="you@email.com"
              size="small"
              aria-label="Email address"
              sx={{
                minWidth: {
                  xs: 0,
                  sm: 260,
                },
                flex: 1,
                "& .MuiOutlinedInput-root":
                  {
                    background: "#fff",
                    borderRadius: 2.5,
                    fontFamily:
                      "'Poppins', sans-serif",
                  },
              }}
            />

            <Button
              type="submit"
              variant="contained"
              sx={{
                background: "#fff",
                color: "#1B5E20",
                borderRadius: 2.5,
                textTransform: "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 3,
                whiteSpace:
                  "nowrap",
                "&:hover": {
                  background:
                    "#F1F8F1",
                },
              }}
            >
              Subscribe
            </Button>
          </Box>
        </Box>
      </Box>

      {/* =========================
          FOOTER
      ========================== */}

      <Box
        component="footer"
        id="contact"
        sx={{
          background: "#123018",
          color: "#DCEBDD",
        }}
      >
        <Box
          sx={{
            maxWidth: 1180,
            mx: "auto",
            px: {
              xs: 2,
              md: 4,
            },
            py: {
              xs: 5,
              md: 6,
            },
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr",
              sm: "1.4fr 1fr 1fr 1fr",
            },
            gap: 4,
          }}
        >
          <Box>
            <Logo dark />

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontSize: 13,
                color: "#82A386",
                mt: 2,
                maxWidth: 260,
                lineHeight: 1.7,
              }}
            >
              An independent bookshop,
              online. Hand-picked titles,
              shipped with care.
            </Typography>
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                color: "#fff",
                mb: 1.5,
              }}
            >
              Explore
            </Typography>

            {[
              {
                label: "Home",
                path: "/",
              },
              {
                label: "Books",
                path: "/books",
              },
              {
                label: "Categories",
                path: "/categories",
              },
              {
                label: "New Arrivals",
                path: "/books",
              },
            ].map((item) => (
              <Typography
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  display: "block",
                  fontFamily:
                    "'Poppins', sans-serif",
                  fontSize: 13,
                  color: "#82A386",
                  mb: 1,
                  cursor: "pointer",
                  textDecoration:
                    "none",
                  "&:hover": {
                    color: "#fff",
                  },
                }}
              >
                {item.label}
              </Typography>
            ))}
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                color: "#fff",
                mb: 1.5,
              }}
            >
              Categories
            </Typography>

            {[
              "Fiction",
              "Self Development",
              "History",
              "Children",
            ].map((l) => (
              <Typography
                key={l}
                onClick={() =>
                  navigate("/categories")
                }
                sx={{
                  fontFamily:
                    "'Poppins', sans-serif",
                  fontSize: 13,
                  color: "#82A386",
                  mb: 1,
                  cursor: "pointer",
                  "&:hover": {
                    color: "#fff",
                  },
                }}
              >
                {l}
              </Typography>
            ))}
          </Box>

          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                color: "#fff",
                mb: 1.5,
              }}
            >
              Contact
            </Typography>

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontSize: 13,
                color: "#82A386",
                mb: 1,
              }}
            >
              hello@hiberwaraq.com
            </Typography>

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontSize: 13,
                color: "#82A386",
              }}
            >
              Amman, Jordan
            </Typography>
          </Box>
        </Box>

        <TornEdge
          fill="#0D2413"
          flip
        />

        <Box
          sx={{
            background: "#0D2413",
          }}
        >
          <Box
            sx={{
              maxWidth: 1180,
              mx: "auto",
              px: {
                xs: 2,
                md: 4,
              },
              py: 2,
            }}
          >
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontSize: 12,
                color: "#5F7D63",
                textAlign: "center",
              }}
            >
              © {new Date().getFullYear()}{" "}
              Hiber&Waraq. All rights reserved.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}