import React, { useEffect, useMemo, useState } from "react";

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
  Favorite,
  FavoriteBorder,
  Star,
  MenuBook,
} from "@mui/icons-material";

import { Link, useNavigate } from "react-router-dom";

import { useBooks } from "../../books/hooks/useBook";
import { useFavorites } from "../../fav/hooks/useFav";

// =====================================================
// FONTS
// =====================================================

function useBooklyFonts() {
  useEffect(() => {
    const id = "bookly-fonts";

    if (document.getElementById(id)) {
      return;
    }

    const link = document.createElement("link");

    link.id = id;
    link.rel = "stylesheet";
    link.href =
      "https://fonts.googleapis.com/css2?family=Amiri:wght@400;700&family=Fraunces:opsz,wght@9..144,500;9..144,600;9..144,700&family=Poppins:wght@400;500;600;700&display=swap";

    document.head.appendChild(link);
  }, []);
}

// =====================================================
// ORNAMENTAL SIDE BORDERS
// =====================================================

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
        width: {
          xs: 0,
          md: 30,
          lg: 40,
        },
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

// =====================================================
// HERO ILLUSTRATION
// =====================================================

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

// =====================================================
// TORN EDGE
// =====================================================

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
        transform: flip
          ? "scaleY(-1)"
          : "none",
      }}
    >
      <path
        d="M0,0 L0,14 L20,6 L45,18 L70,4 L95,16 L120,2 L145,20 L170,8 L195,15 L220,3 L245,17 L270,7 L295,19 L320,5 L345,14 L370,2 L395,18 L420,9 L445,16 L470,4 L495,20 L520,8 L545,13 L570,3 L595,17 L620,6 L645,19 L670,9 L695,15 L720,2 L745,18 L770,7 L795,16 L820,4 L845,20 L870,8 L895,14 L920,3 L945,17 L970,6 L995,19 L1020,9 L1045,15 L1070,2 L1095,18 L1120,7 L1145,16 L1170,4 L1200,14 L1200,0 Z"
        fill={fill}
      />
    </Box>
  );
}

// =====================================================
// NAVIGATION
// =====================================================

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
    label: "Favourite",
    path: "/favourites",
  },
  {
    label: "Setting",
    path: "/settings",
  },
  {
    label: "More",
    path: "/more",
  },
];

// =====================================================
// CATEGORY ICONS
// =====================================================

const CATEGORY_ICONS = [
  AutoStories,
  Psychology,
  Science,
  Museum,
  ChildCare,
];

// =====================================================
// COMPONENT
// =====================================================

export default function HomePage() {
  const theme = useTheme();
  const navigate = useNavigate();

  const isMobile = useMediaQuery(
    theme.breakpoints.down("md")
  );

  const [scrolled, setScrolled] =
    useState(false);

  const [drawerOpen, setDrawerOpen] =
    useState(false);

  // =====================================================
  // FONTS
  // =====================================================

  useBooklyFonts();

  // =====================================================
  // BOOKS API
  // =====================================================

  const {
    books,
    isLoading: booksLoading,
    isError: booksError,
    refetchBooks,
  } = useBooks();

  // =====================================================
  // FAVORITES API
  // =====================================================

  const {
    favorites,
    toggleFavorite,
    isToggling,
  } = useFavorites();

  // =====================================================
  // SCROLL
  // =====================================================

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener(
      "scroll",
      onScroll,
      {
        passive: true,
      }
    );

    return () => {
      window.removeEventListener(
        "scroll",
        onScroll
      );
    };
  }, []);

  // =====================================================
  // LOGO
  // =====================================================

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
          borderRadius:
            "50% 50% 50% 4px",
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
        <HistoryEdu
          sx={{
            fontSize: 20,
          }}
        />
      </Box>

      <Typography
        dir="rtl"
        sx={{
          fontFamily:
            "'Amiri', serif",
          fontWeight: 700,
          fontSize: 22,
          lineHeight: 1,
          color: dark
            ? "#fff"
            : "#1B5E20",
        }}
      >
        Hiber&Waraq
      </Typography>
    </Box>
  );

  // =====================================================
  // HELPERS
  // =====================================================

  const getBookId = (book) => {
    return (
      book?.id ??
      book?.book_id
    );
  };

  const getBookTitle = (book) => {
    return (
      book?.title ??
      book?.name ??
      "Untitled Book"
    );
  };

  const getBookAuthor = (book) => {
    if (book?.author?.name) {
      return book.author.name;
    }

    if (
      Array.isArray(book?.authors)
    ) {
      return book.authors
        .map(
          (author) =>
            author?.name
        )
        .filter(Boolean)
        .join(", ");
    }

    if (book?.authors?.name) {
      return book.authors.name;
    }

    return (
      book?.author_name ??
      "Unknown Author"
    );
  };

  const getBookImage = (book) => {
    return (
      book?.image_url ??
      book?.image ??
      book?.cover_image ??
      book?.cover ??
      null
    );
  };

  const getBookPrice = (book) => {
    const price =
      book?.sale_price ??
      book?.price;

    if (
      price === undefined ||
      price === null
    ) {
      return "—";
    }

    return `${price}`;
  };

  const getBookRating = (book) => {
    return Number(
      book?.rating ??
        book?.average_rating ??
        0
    );
  };

  const getBookCategory = (book) => {
    return (
      book?.category?.name ??
      book?.category_name ??
      "Books"
    );
  };

  const getCategoryId = (book) => {
    return (
      book?.category?.id ??
      book?.category_id
    );
  };

  // =====================================================
  // FAVORITE CHECK
  // =====================================================

  const isFavorite = (bookId) => {
    return favorites.some(
      (item) => {
        const favoriteBook =
          item?.book ??
          item;

        const favoriteId =
          favoriteBook?.id ??
          favoriteBook?.book_id;

        return (
          Number(favoriteId) ===
          Number(bookId)
        );
      }
    );
  };

  // =====================================================
  // CATEGORIES FROM BOOKS
  // =====================================================

  const categories = useMemo(() => {
    const map = new Map();

    books.forEach((book) => {
      const categoryId =
        getCategoryId(book);

      const categoryName =
        getBookCategory(book);

      if (
        categoryId &&
        categoryName &&
        !map.has(categoryId)
      ) {
        map.set(categoryId, {
          id: categoryId,
          name: categoryName,
        });
      }
    });

    return Array.from(
      map.values()
    ).slice(0, 8);
  }, [books]);

  // =====================================================
  // FEATURED BOOKS
  // =====================================================

  const featuredBooks =
    useMemo(() => {
      return books.slice(0, 4);
    }, [books]);

  // =====================================================
  // NAVIGATION
  // =====================================================

  const handleNavClick = (
    path
  ) => {
    setDrawerOpen(false);
    navigate(path);
  };

  // =====================================================
  // FAVORITE CLICK
  // =====================================================

  const handleFavoriteClick =
    async (
      event,
      bookId
    ) => {
      event.stopPropagation();

      if (
        !bookId ||
        isToggling
      ) {
        return;
      }

      try {
        await toggleFavorite(
          bookId
        );
      } catch (error) {
        console.error(
          "Favorite error:",
          error
        );
      }
    };

  // =====================================================
  // BOOK CLICK
  // =====================================================

  const handleBookClick = (
    bookId
  ) => {
    if (!bookId) {
      return;
    }

    navigate(
      `/books/${bookId}`
    );
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: "#F7FBF4",
        fontFamily:
          "'Poppins', sans-serif",
        overflowX: "hidden",
      }}
    >
      {/* SIDE ORNAMENTS */}

      <SideOrnament side="left" />
      <SideOrnament side="right" />

      {/* =================================================
          TOP NAV
      ================================================= */}

      <Box
        component="header"
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 30,
          background: scrolled
            ? "rgba(247,251,244,.94)"
            : "#F7FBF4",
          backdropFilter: scrolled
            ? "blur(10px)"
            : "none",
          borderBottom:
            scrolled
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
            justifyContent:
              "space-between",
            px: {
              xs: 2,
              md: 4,
            },
            height: 78,
          }}
        >
          <Logo />

          {/* DESKTOP NAV */}

          {!isMobile && (
            <Box
              component="nav"
              aria-label="Main"
              sx={{
                display: "flex",
                alignItems:
                  "center",
                gap: 4,
              }}
            >
              {NAV_LINKS.map(
                (link, i) => (
                  <Typography
                    key={
                      link.label
                    }
                    component={
                      Link
                    }
                    to={
                      link.path
                    }
                    sx={{
                      fontFamily:
                        "'Poppins', sans-serif",
                      fontSize: 14.5,
                      fontWeight:
                        i === 0
                          ? 600
                          : 500,
                      color:
                        i === 0
                          ? "#1B5E20"
                          : "#5C6B5D",
                      textDecoration:
                        "none",
                      cursor:
                        "pointer",
                      transition:
                        "color .2s ease",

                      "&:hover": {
                        color:
                          "#1B5E20",
                      },
                    }}
                  >
                    {
                      link.label
                    }
                  </Typography>
                )
              )}
            </Box>
          )}

          {/* DESKTOP BUTTON */}

          {!isMobile ? (
            <Button
              variant="contained"
              onClick={() =>
                navigate(
                  "/books"
                )
              }
              sx={{
                background:
                  "#1B5E20",
                borderRadius: 2.5,
                textTransform:
                  "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 2.75,
                boxShadow:
                  "0 8px 20px rgba(27,94,32,.24)",

                "&:hover": {
                  background:
                    "#164D1A",
                },
              }}
            >
              Browse Library
            </Button>
          ) : (
            <IconButton
              onClick={() =>
                setDrawerOpen(
                  true
                )
              }
              sx={{
                color:
                  "#1B5E20",
              }}
              aria-label="Open menu"
            >
              <MenuIcon />
            </IconButton>
          )}
        </Box>
      </Box>

      {/* =================================================
          MOBILE DRAWER
      ================================================= */}

      <Drawer
        anchor="top"
        open={drawerOpen}
        onClose={() =>
          setDrawerOpen(
            false
          )
        }
      >
        <Box
          sx={{
            p: 3,
            background:
              "#123018",
            color: "#fff",
          }}
        >
          <Box
            sx={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems:
                "center",
              mb: 3,
            }}
          >
            <Logo dark />

            <IconButton
              onClick={() =>
                setDrawerOpen(
                  false
                )
              }
              sx={{
                color:
                  "#fff",
              }}
            >
              <Close />
            </IconButton>
          </Box>

          <Box
            component="nav"
            sx={{
              display: "flex",
              flexDirection:
                "column",
              gap: 2.5,
            }}
          >
            {NAV_LINKS.map(
              (link) => (
                <Typography
                  key={
                    link.label
                  }
                  component={
                    Link
                  }
                  to={
                    link.path
                  }
                  onClick={() =>
                    setDrawerOpen(
                      false
                    )
                  }
                  sx={{
                    fontFamily:
                      "'Poppins', sans-serif",
                    fontSize: 17,
                    fontWeight: 500,
                    color:
                      "#fff",
                    textDecoration:
                      "none",

                    "&:hover": {
                      color:
                        "#A5D6A7",
                    },
                  }}
                >
                  {
                    link.label
                  }
                </Typography>
              )
            )}

            <Button
              variant="contained"
              onClick={() =>
                handleNavClick(
                  "/books"
                )
              }
              sx={{
                background:
                  "#43A047",
                borderRadius: 2.5,
                textTransform:
                  "none",
                fontWeight: 600,
                mt: 1,
                alignSelf:
                  "flex-start",
                px: 3,

                "&:hover": {
                  background:
                    "#388E3C",
                },
              }}
            >
              Browse Library
            </Button>
          </Box>
        </Box>
      </Drawer>

      {/* =================================================
          HERO
      ================================================= */}

      <Box
        component="section"
        sx={{
          position:
            "relative",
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
          alignItems:
            "center",
        }}
      >
        <Box>
          <Chip
            label="A quieter corner of the internet for readers"
            sx={{
              background:
                "#E8F5E9",
              color:
                "#1B5E20",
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
              lineHeight:
                1.08,
              color:
                "#152E17",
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
              color:
                "#5C6B5D",
              mt: 2.5,
              maxWidth: 460,
              lineHeight:
                1.7,
            }}
          >
            Discover carefully selected
            books, explore new ideas,
            and find your next favorite
            story.
          </Typography>

          <Box
            sx={{
              display:
                "flex",
              gap: 1.5,
              mt: 4,
              flexWrap:
                "wrap",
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
              onClick={() =>
                navigate(
                  "/books"
                )
              }
              sx={{
                background:
                  "#1B5E20",
                borderRadius: 2.5,
                textTransform:
                  "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 3.25,
                py: 1.25,
                boxShadow:
                  "0 10px 24px rgba(27,94,32,.26)",

                "&:hover": {
                  background:
                    "#164D1A",
                },
              }}
            >
              Start Browsing
            </Button>

            <Button
              variant="outlined"
              onClick={() =>
                document
                  .getElementById(
                    "about"
                  )
                  ?.scrollIntoView(
                    {
                      behavior:
                        "smooth",
                    }
                  )
              }
              sx={{
                borderColor:
                  "#C7DBC8",
                color:
                  "#1B5E20",
                borderRadius: 2.5,
                textTransform:
                  "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 3.25,
                py: 1.25,

                "&:hover": {
                  borderColor:
                    "#1B5E20",
                  background:
                    "#F1F8F1",
                },
              }}
            >
              Our Story
            </Button>
          </Box>

          <Box
            sx={{
              display:
                "flex",
              gap: {
                xs: 3,
                sm: 5,
              },
              mt: {
                xs: 5,
                md: 6,
              },
              flexWrap:
                "wrap",
            }}
          >
            {[
              [
                `${books.length}+`,
                "books available",
              ],
              [
                "24/7",
                "online library",
              ],
              [
                "4.9",
                "reader rating",
              ],
            ].map(
              ([number, label]) => (
                <Box
                  key={label}
                >
                  <Typography
                    sx={{
                      fontFamily:
                        "'Fraunces', serif",
                      fontWeight: 600,
                      fontSize: 26,
                      color:
                        "#1B5E20",
                    }}
                  >
                    {
                      number
                    }
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily:
                        "'Poppins', sans-serif",
                      fontSize: 12.5,
                      color:
                        "#8A968B",
                    }}
                  >
                    {
                      label
                    }
                  </Typography>
                </Box>
              )
            )}
          </Box>
        </Box>

        <Box
          sx={{
            position:
              "relative",
            width: "100%",
            aspectRatio:
              "1 / 1",
            maxWidth: 380,
            mx: "auto",
            borderRadius:
              "32px",
            background:
              "linear-gradient(160deg,#FFFFFF,#EBF6EC)",
            border:
              "1px solid #D9EEDB",
            boxShadow:
              "0 24px 60px rgba(27,94,32,.16)",
            overflow:
              "hidden",
            p: 3,
          }}
        >
          <StackedBooksArt />
        </Box>
      </Box>

      {/* =================================================
          CATEGORIES
      ================================================= */}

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
                sm: 28,
              },
              color:
                "#152E17",
            }}
          >
            Shop by category
          </Typography>

          <Typography
            sx={{
              fontFamily:
                "'Poppins', sans-serif",
              color:
                "#8A968B",
              fontSize: 14,
              mt: 0.5,
            }}
          >
            Explore books by
            category.
          </Typography>
        </Box>

        {categories.length >
        0 ? (
          <Box
            sx={{
              display:
                "flex",
              gap: 2,
              overflowX:
                "auto",
              pb: 1,

              "&::-webkit-scrollbar":
                {
                  display:
                    "none",
                },
            }}
          >
            {categories.map(
              (
                category,
                index
              ) => {
                const Icon =
                  CATEGORY_ICONS[
                    index %
                      CATEGORY_ICONS.length
                  ];

                return (
                  <Box
                    key={
                      category.id
                    }
                    onClick={() =>
                      navigate(
                        `/books?category_id=${category.id}`
                      )
                    }
                    sx={{
                      flex:
                        "0 0 220px",
                      borderRadius: 4,
                      background:
                        "#fff",
                      border:
                        "1px solid #EAF3EA",
                      p: 2.5,
                      cursor:
                        "pointer",
                      position:
                        "relative",
                      overflow:
                        "hidden",
                      transition:
                        "all .25s ease",

                      "&:hover": {
                        transform:
                          "translateY(-5px)",
                        boxShadow:
                          "0 15px 30px rgba(27,94,32,.12)",
                      },

                      "&::before":
                        {
                          content:
                            '""',
                          position:
                            "absolute",
                          top: 0,
                          left: 0,
                          width: 5,
                          height:
                            "100%",
                          background:
                            "linear-gradient(180deg,#43A047,#1B5E20)",
                        },
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 3,
                        background:
                          "#E8F5E9",
                        display:
                          "flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "center",
                        mb: 2,
                      }}
                    >
                      <Icon
                        sx={{
                          color:
                            "#2E7D32",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontFamily:
                          "'Poppins', sans-serif",
                        fontWeight: 700,
                        fontSize: 15,
                        color:
                          "#1B2E1C",
                      }}
                    >
                      {
                        category.name
                      }
                    </Typography>

                    <Typography
                      sx={{
                        fontFamily:
                          "'Poppins', sans-serif",
                        fontSize: 12,
                        color:
                          "#9AA69B",
                        mt: 0.5,
                      }}
                    >
                      Explore this category
                    </Typography>
                  </Box>
                );
              }
            )}
          </Box>
        ) : (
          <Box
            sx={{
              display:
                "flex",
              gap: 2,
              overflowX:
                "auto",
            }}
          >
            {[
              "Fiction",
              "Self Development",
              "Science",
              "History",
              "Children",
            ].map(
              (
                name,
                index
              ) => {
                const Icon =
                  CATEGORY_ICONS[
                    index
                  ];

                return (
                  <Box
                    key={name}
                    sx={{
                      flex:
                        "0 0 220px",
                      borderRadius: 4,
                      background:
                        "#fff",
                      border:
                        "1px solid #EAF3EA",
                      p: 2.5,
                    }}
                  >
                    <Box
                      sx={{
                        width: 48,
                        height: 48,
                        borderRadius: 3,
                        background:
                          "#E8F5E9",
                        display:
                          "flex",
                        alignItems:
                          "center",
                        justifyContent:
                          "center",
                        mb: 2,
                      }}
                    >
                      <Icon
                        sx={{
                          color:
                            "#2E7D32",
                        }}
                      />
                    </Box>

                    <Typography
                      sx={{
                        fontWeight: 700,
                        fontSize: 15,
                        color:
                          "#1B2E1C",
                      }}
                    >
                      {name}
                    </Typography>
                  </Box>
                );
              }
            )}
          </Box>
        )}
      </Box>

      {/* =================================================
          FEATURED BOOKS
      ================================================= */}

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
        {/* SECTION HEADER */}

        <Box
          sx={{
            display:
              "flex",
            justifyContent:
              "space-between",
            alignItems:
              "flex-end",
            mb: 3,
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
                  sm: 28,
                },
                color:
                  "#152E17",
              }}
            >
              Featured on the shelf
            </Typography>

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                color:
                  "#8A968B",
                fontSize: 13.5,
                mt: 0.5,
              }}
            >
              Discover books
              worth getting
              lost in.
            </Typography>
          </Box>

          <Button
            onClick={() =>
              navigate(
                "/books"
              )
            }
            endIcon={
              <ArrowForwardIos
                sx={{
                  fontSize:
                    "11px !important",
                }}
              />
            }
            sx={{
              color:
                "#2E7D32",
              textTransform:
                "none",
              fontWeight: 600,
              fontFamily:
                "'Poppins', sans-serif",
            }}
          >
            View All
          </Button>
        </Box>

        {/* LOADING */}

        {booksLoading && (
          <Box
            sx={{
              display:
                "grid",
              gridTemplateColumns:
                {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(4, 1fr)",
                },
              gap: 2.5,
            }}
          >
            {[1, 2, 3, 4].map(
              (item) => (
                <Box
                  key={
                    item
                  }
                  sx={{
                    height: 390,
                    borderRadius: 4,
                    background:
                      "#EAF3EA",
                    animation:
                      "pulse 1.5s infinite",

                    "@keyframes pulse":
                      {
                        "0%": {
                          opacity:
                            0.5,
                        },
                        "50%": {
                          opacity:
                            1,
                        },
                        "100%": {
                          opacity:
                            0.5,
                        },
                      },
                  }}
                />
              )
            )}
          </Box>
        )}

        {/* ERROR */}

        {booksError && (
          <Box
            sx={{
              p: 5,
              textAlign:
                "center",
              background:
                "#fff",
              borderRadius: 4,
              border:
                "1px solid #EAF3EA",
            }}
          >
            <MenuBook
              sx={{
                fontSize: 55,
                color:
                  "#A5C8A7",
              }}
            />

            <Typography
              sx={{
                mt: 1,
                fontFamily:
                  "'Fraunces', serif",
                fontSize: 22,
                color:
                  "#1B2E1C",
              }}
            >
              Unable to load books
            </Typography>

            <Typography
              sx={{
                mt: 1,
                color:
                  "#8A968B",
                fontSize: 13,
              }}
            >
              Something went wrong
              while loading the
              library.
            </Typography>

            <Button
              onClick={() =>
                refetchBooks()
              }
              sx={{
                mt: 2,
                color:
                  "#2E7D32",
                textTransform:
                  "none",
                fontWeight: 600,
              }}
            >
              Try Again
            </Button>
          </Box>
        )}

        {/* BOOKS */}

        {!booksLoading &&
          !booksError &&
          featuredBooks.length >
            0 && (
            <Box
              sx={{
                display:
                  "grid",
                gridTemplateColumns:
                  {
                    xs: "1fr",
                    sm: "repeat(2, 1fr)",
                    md: "repeat(4, 1fr)",
                  },
                gap: 2.5,
              }}
            >
              {featuredBooks.map(
                (book) => {
                  const id =
                    getBookId(
                      book
                    );

                  const title =
                    getBookTitle(
                      book
                    );

                  const author =
                    getBookAuthor(
                      book
                    );

                  const image =
                    getBookImage(
                      book
                    );

                  const price =
                    getBookPrice(
                      book
                    );

                  const rating =
                    getBookRating(
                      book
                    );

                  const category =
                    getBookCategory(
                      book
                    );

                  const favorite =
                    isFavorite(
                      id
                    );

                  return (
                    <Card
                      key={id}
                      onClick={() =>
                        handleBookClick(
                          id
                        )
                      }
                      sx={{
                        position:
                          "relative",
                        borderRadius: 4,
                        overflow:
                          "hidden",
                        border:
                          "1px solid #E5EEE5",
                        boxShadow:
                          "0 10px 30px rgba(27,94,32,.07)",
                        cursor:
                          "pointer",
                        transition:
                          "all .25s ease",

                        "&:hover":
                          {
                            transform:
                              "translateY(-7px)",
                            boxShadow:
                              "0 20px 40px rgba(27,94,32,.14)",
                          },
                      }}
                    >
                      {/* IMAGE */}

                      <Box
                        sx={{
                          height: 245,
                          position:
                            "relative",
                          background:
                            "linear-gradient(145deg,#EAF3EA,#F7FBF4)",
                          display:
                            "flex",
                          alignItems:
                            "center",
                          justifyContent:
                            "center",
                          overflow:
                            "hidden",
                        }}
                      >
                        {image ? (
                          <Box
                            component="img"
                            src={
                              image
                            }
                            alt={
                              title
                            }
                            sx={{
                              width:
                                "100%",
                              height:
                                "100%",
                              objectFit:
                                "cover",
                              transition:
                                "transform .35s ease",

                              "&:hover":
                                {
                                  transform:
                                    "scale(1.04)",
                                },
                            }}
                            onError={(
                              event
                            ) => {
                              event.currentTarget.style.display =
                                "none";
                            }}
                          />
                        ) : (
                          <MenuBook
                            sx={{
                              fontSize: 75,
                              color:
                                "#2E7D32",
                              opacity:
                                0.18,
                            }}
                          />
                        )}

                        {/* CATEGORY */}

                        <Chip
                          label={
                            category
                          }
                          size="small"
                          sx={{
                            position:
                              "absolute",
                            top: 12,
                            left: 12,
                            background:
                              "rgba(255,255,255,.94)",
                            color:
                              "#1B5E20",
                            fontFamily:
                              "'Poppins', sans-serif",
                            fontWeight: 600,
                            fontSize: 10.5,
                            backdropFilter:
                              "blur(8px)",
                          }}
                        />

                        {/* FAVORITE */}

                        <IconButton
                          onClick={(
                            event
                          ) =>
                            handleFavoriteClick(
                              event,
                              id
                            )
                          }
                          sx={{
                            position:
                              "absolute",
                            top: 10,
                            right: 10,
                            width: 42,
                            height: 42,
                            background:
                              "rgba(255,255,255,.95)",
                            color:
                              favorite
                                ? "#C62828"
                                : "#49634D",
                            boxShadow:
                              "0 5px 16px rgba(0,0,0,.12)",
                            transition:
                              "all .2s ease",

                            "&:hover":
                              {
                                background:
                                  "#fff",
                                transform:
                                  "scale(1.07)",
                              },
                          }}
                          aria-label={
                            favorite
                              ? "Remove from favorites"
                              : "Add to favorites"
                          }
                        >
                          {favorite ? (
                            <Favorite />
                          ) : (
                            <FavoriteBorder />
                          )}
                        </IconButton>
                      </Box>

                      {/* CONTENT */}

                      <CardContent
                        sx={{
                          p: 2.2,
                        }}
                      >
                        <Typography
                          sx={{
                            fontFamily:
                              "'Poppins', sans-serif",
                            fontWeight: 700,
                            fontSize: 15,
                            color:
                              "#1B2E1C",
                            lineHeight:
                              1.4,
                            display:
                              "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient:
                              "vertical",
                            overflow:
                              "hidden",
                            minHeight: 42,
                          }}
                        >
                          {
                            title
                          }
                        </Typography>

                        <Typography
                          sx={{
                            fontFamily:
                              "'Poppins', sans-serif",
                            color:
                              "#8A968B",
                            fontSize: 12.5,
                            mt: 0.7,
                            mb: 1.5,
                            whiteSpace:
                              "nowrap",
                            overflow:
                              "hidden",
                            textOverflow:
                              "ellipsis",
                          }}
                        >
                          {
                            author
                          }
                        </Typography>

                        <Box
                          sx={{
                            display:
                              "flex",
                            alignItems:
                              "center",
                            justifyContent:
                              "space-between",
                          }}
                        >
                          {/* RATING */}

                          <Box
                            sx={{
                              display:
                                "flex",
                              alignItems:
                                "center",
                              gap: 0.4,
                            }}
                          >
                            <Star
                              sx={{
                                fontSize: 17,
                                color:
                                  "#D6A72C",
                              }}
                            />

                            <Typography
                              sx={{
                                fontSize: 12,
                                fontWeight: 600,
                                color:
                                  "#68766A",
                              }}
                            >
                              {rating >
                              0
                                ? rating.toFixed(
                                    1
                                  )
                                : "New"}
                            </Typography>
                          </Box>

                          {/* PRICE */}

                          <Typography
                            sx={{
                              fontFamily:
                                "'Poppins', sans-serif",
                              fontWeight: 700,
                              color:
                                "#2E7D32",
                              fontSize: 15,
                            }}
                          >
                            {
                              price
                            }
                          </Typography>
                        </Box>

                        {/* DETAILS */}

                        <Button
                          fullWidth
                          onClick={(
                            event
                          ) => {
                            event.stopPropagation();

                            handleBookClick(
                              id
                            );
                          }}
                          startIcon={
                            <MenuBook
                              sx={{
                                fontSize:
                                  "17px !important",
                              }}
                            />
                          }
                          sx={{
                            mt: 2,
                            borderRadius: 2.5,
                            background:
                              "#F0F7F0",
                            color:
                              "#1B5E20",
                            textTransform:
                              "none",
                            fontFamily:
                              "'Poppins', sans-serif",
                            fontWeight: 600,

                            "&:hover":
                              {
                                background:
                                  "#E3F0E4",
                              },
                          }}
                        >
                          View Details
                        </Button>
                      </CardContent>
                    </Card>
                  );
                }
              )}
            </Box>
          )}

        {/* EMPTY */}

        {!booksLoading &&
          !booksError &&
          featuredBooks.length ===
            0 && (
            <Box
              sx={{
                textAlign:
                  "center",
                py: 8,
                background:
                  "#fff",
                borderRadius: 4,
                border:
                  "1px solid #EAF3EA",
              }}
            >
              <MenuBook
                sx={{
                  fontSize: 55,
                  color:
                    "#A5C8A7",
                }}
              />

              <Typography
                sx={{
                  mt: 1,
                  fontFamily:
                    "'Fraunces', serif",
                  fontSize: 22,
                  color:
                    "#1B2E1C",
                }}
              >
                No books available
              </Typography>

              <Typography
                sx={{
                  mt: 1,
                  color:
                    "#8A968B",
                  fontSize: 13,
                }}
              >
                Books will appear
                here once they are
                added to the library.
              </Typography>
            </Box>
          )}
      </Box>

      {/* =================================================
          ABOUT
      ================================================= */}

      <Box
        component="section"
        id="about"
        sx={{
          background:
            "#FAF6EC",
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
            textAlign:
              "center",
          }}
        >
          <FormatQuote
            aria-hidden="true"
            sx={{
              fontSize: 34,
              color: "#C9A227",
              transform:
                "scaleX(-1)",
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
              color:
                "#152E17",
              lineHeight:
                1.5,
              mt: 1,
            }}
          >
            We believe every reader
            has a book waiting to
            change the way they see
            the world.
          </Typography>

          <Typography
            sx={{
              fontFamily:
                "'Poppins', sans-serif",
              fontSize: 13.5,
              color:
                "#8A7B5E",
              mt: 2.5,
            }}
          >
            The Hiber&Waraq team
          </Typography>
        </Box>
      </Box>

      {/* =================================================
          NEWSLETTER
      ================================================= */}

      <Box
        sx={{
          background:
            "linear-gradient(150deg,#1B5E20,#123018)",
          position:
            "relative",
          overflow:
            "hidden",
        }}
      >
        <Box
          aria-hidden="true"
          sx={{
            position:
              "absolute",
            top: -40,
            right: -40,
            width: 200,
            height: 200,
            borderRadius:
              "50%",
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
            display:
              "flex",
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
            position:
              "relative",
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
                color:
                  "#fff",
              }}
            >
              One good book, every Sunday.
            </Typography>

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                color:
                  "#B7CCB8",
                fontSize: 14,
                mt: 0.75,
              }}
            >
              A short note from us,
              no spam, unsubscribe
              any time.
            </Typography>
          </Box>

          <Box
            component="form"
            onSubmit={(event) =>
              event.preventDefault()
            }
            sx={{
              display:
                "flex",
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
                    background:
                      "#fff",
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
                background:
                  "#fff",
                color:
                  "#1B5E20",
                borderRadius: 2.5,
                textTransform:
                  "none",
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

      {/* =================================================
          FOOTER
      ================================================= */}

      <Box
        component="footer"
        id="contact"
        sx={{
          background:
            "#123018",
          color:
            "#DCEBDD",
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
            display:
              "grid",
            gridTemplateColumns:
              {
                xs: "1fr",
                sm: "1.4fr 1fr 1fr 1fr",
              },
            gap: 4,
          }}
        >
          {/* BRAND */}

          <Box>
            <Logo dark />

            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontSize: 13,
                color:
                  "#82A386",
                mt: 2,
                maxWidth: 260,
                lineHeight:
                  1.7,
              }}
            >
              An independent bookshop,
              online. Hand-picked
              titles, ready for every
              reader.
            </Typography>
          </Box>

          {/* EXPLORE */}

          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                color:
                  "#fff",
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
                label: "Favourites",
                path: "/favourites",
              },
            ].map(
              (item) => (
                <Typography
                  key={
                    item.label
                  }
                  component={
                    Link
                  }
                  to={
                    item.path
                  }
                  sx={{
                    display:
                      "block",
                    fontFamily:
                      "'Poppins', sans-serif",
                    fontSize: 13,
                    color:
                      "#82A386",
                    mb: 1,
                    cursor:
                      "pointer",
                    textDecoration:
                      "none",

                    "&:hover":
                      {
                        color:
                          "#fff",
                      },
                  }}
                >
                  {
                    item.label
                  }
                </Typography>
              )
            )}
          </Box>

          {/* CATEGORIES */}

          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                color:
                  "#fff",
                mb: 1.5,
              }}
            >
              Categories
            </Typography>

            {categories.length >
            0
              ? categories
                  .slice(
                    0,
                    4
                  )
                  .map(
                    (
                      category
                    ) => (
                      <Typography
                        key={
                          category.id
                        }
                        onClick={() =>
                          navigate(
                            `/books?category_id=${category.id}`
                          )
                        }
                        sx={{
                          fontFamily:
                            "'Poppins', sans-serif",
                          fontSize: 13,
                          color:
                            "#82A386",
                          mb: 1,
                          cursor:
                            "pointer",

                          "&:hover":
                            {
                              color:
                                "#fff",
                            },
                        }}
                      >
                        {
                          category.name
                        }
                      </Typography>
                    )
                  )
              : [
                  "Fiction",
                  "Self Development",
                  "Science",
                  "History",
                ].map(
                  (name) => (
                    <Typography
                      key={
                        name
                      }
                      onClick={() =>
                        navigate(
                          "/books"
                        )
                      }
                      sx={{
                        fontFamily:
                          "'Poppins', sans-serif",
                        fontSize: 13,
                        color:
                          "#82A386",
                        mb: 1,
                        cursor:
                          "pointer",

                        "&:hover":
                          {
                            color:
                              "#fff",
                          },
                      }}
                    >
                      {name}
                    </Typography>
                  )
                )}
          </Box>

          {/* CONTACT */}

          <Box>
            <Typography
              sx={{
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                fontSize: 13.5,
                color:
                  "#fff",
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
                color:
                  "#82A386",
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
                color:
                  "#82A386",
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
            background:
              "#0D2413",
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
                color:
                  "#5F7D63",
                textAlign:
                  "center",
              }}
            >
              ©{" "}
              {new Date().getFullYear()}{" "}
              Hiber&Waraq. All rights reserved.
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}