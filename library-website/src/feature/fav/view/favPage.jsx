import React, { useMemo } from "react";

import {
  Box,
  Typography,
  Card,
  CardContent,
  Button,
  Chip,
  IconButton,
  CircularProgress,
  Alert,
  Tooltip,
  Stack,
  Divider,
} from "@mui/material";

import {
  Favorite,
  FavoriteBorder,
  ArrowBackIosNew,
  ArrowForwardIos,
  MenuBook,
  Star,
  East,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { useFavorites } from "../hooks/useFav";

// =====================================================
// HELPERS
// =====================================================

const getBookId = (book) =>
  book?.id ?? book?.book_id;

const getBookTitle = (book) =>
  book?.title ??
  book?.name ??
  "Untitled Book";

const getBookAuthor = (book) => {
  if (book?.author?.name) {
    return book.author.name;
  }

  if (Array.isArray(book?.authors)) {
    const names = book.authors
      .map((author) => author?.name)
      .filter(Boolean)
      .join(", ");

    if (names) {
      return names;
    }
  }

  if (book?.authors?.name) {
    return book.authors.name;
  }

  return (
    book?.author_name ??
    "Unknown Author"
  );
};

const getBookCategory = (book) =>
  book?.category?.name ??
  book?.category_name ??
  "Books";

const getBookRating = (book) => {
  const rating = Number(
    book?.avg_rating ??
      book?.rating ??
      book?.average_rating ??
      0
  );

  return Number.isFinite(rating)
    ? rating
    : 0;
};

const getBookImage = (book) =>
  book?.image_url ??
  book?.image ??
  book?.cover_image ??
  book?.cover ??
  null;

const getCoverUrl = (cover) => {
  if (!cover) {
    return null;
  }

  if (
    typeof cover === "string" &&
    /^https?:\/\//i.test(cover)
  ) {
    return cover;
  }

  const apiUrl =
    import.meta.env.VITE_API_URL ??
    "http://localhost:8000/api";

  const serverUrl = apiUrl.replace(
    /\/api\/?$/,
    ""
  );

  return `${serverUrl}/storage/${String(
    cover
  ).replace(/^\/+/, "")}`;
};

const formatPrice = (price) => {
  if (
    price === undefined ||
    price === null ||
    price === ""
  ) {
    return "—";
  }

  const numericPrice = Number(price);

  if (Number.isFinite(numericPrice)) {
    return `${numericPrice.toLocaleString(
      "en-US"
    )} L.S`;
  }

  return `${price} L.S`;
};

// =====================================================
// COMPONENT
// =====================================================

const FavPage = () => {
  const navigate = useNavigate();

  const {
    favorites,
    isLoading,
    isError,
    error,
    toggleFavorite,
    isToggling,
  } = useFavorites();

  // =====================================================
  // NORMALIZE FAVORITES
  // =====================================================

  const normalizedFavorites = useMemo(() => {
    return (favorites ?? [])
      .map((item) => {
        // API:
        // { book: {...} }

        if (item?.book) {
          return item.book;
        }

        // API:
        // { book_id: 1, ... }

        if (
          item?.book_id &&
          !item?.id
        ) {
          return {
            id: item.book_id,
            ...item,
          };
        }

        // Direct book object

        return item;
      })
      .filter(Boolean);
  }, [favorites]);

  // =====================================================
  // REMOVE FAVORITE
  // =====================================================

  const handleRemoveFavorite = async (
    event,
    bookId
  ) => {
    event.stopPropagation();

    if (!bookId || isToggling) {
      return;
    }

    try {
      await toggleFavorite(bookId);
    } catch (err) {
      console.error(
        "Remove favorite error:",
        err
      );
    }
  };

  // =====================================================
  // BOOK DETAILS
  // =====================================================

  const handleBookClick = (bookId) => {
    if (!bookId) {
      return;
    }

    navigate(`/books/${bookId}`);
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "#F7FBF4",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <Stack
          alignItems="center"
          spacing={2}
        >
          <CircularProgress
            size={40}
            thickness={4}
            sx={{
              color: "#2E7D32",
            }}
          />

          <Typography
            sx={{
              fontFamily:
                "'Poppins', sans-serif",
              color: "#5C6B5D",
              fontSize: 14,
            }}
          >
            Loading your favourites...
          </Typography>
        </Stack>
      </Box>
    );
  }

  // =====================================================
  // ERROR
  // =====================================================

  if (isError) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: "#F7FBF4",
          py: {
            xs: 4,
            md: 7,
          },
          px: {
            xs: 2,
            md: 4,
          },
        }}
      >
        <Box
          sx={{
            maxWidth: 1180,
            mx: "auto",
          }}
        >
          <Tooltip title="Go back">
            <IconButton
              onClick={() => navigate(-1)}
              sx={{
                width: 44,
                height: 44,
                mb: 4,
                color: "#1B5E20",
                background: "#fff",
                border:
                  "1px solid #D9EEDB",
                boxShadow:
                  "0 6px 18px rgba(27,94,32,.07)",

                "&:hover": {
                  background:
                    "#E8F5E9",
                },
              }}
            >
              <ArrowBackIosNew
                fontSize="small"
              />
            </IconButton>
          </Tooltip>

          <Alert
            severity="error"
            sx={{
              borderRadius: 3,
              fontFamily:
                "'Poppins', sans-serif",
            }}
          >
            {error?.response?.data
              ?.message ||
              error?.message ||
              "Unable to load your favourites."}
          </Alert>
        </Box>
      </Box>
    );
  }

  // =====================================================
  // MAIN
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
      {/* =================================================
          PAGE CONTAINER
      ================================================= */}

      <Box
        sx={{
          maxWidth: 1180,
          mx: "auto",
          px: {
            xs: 2,
            sm: 3,
            md: 4,
          },
          py: {
            xs: 4,
            md: 6,
          },
        }}
      >
        {/* =================================================
            TOP BAR
        ================================================= */}

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent:
              "space-between",
            mb: {
              xs: 4,
              md: 6,
            },
          }}
        >
          <Tooltip title="Go back">
            <IconButton
              onClick={() => navigate(-1)}
              sx={{
                width: 44,
                height: 44,
                background: "#fff",
                color: "#1B5E20",
                border:
                  "1px solid #D9EEDB",
                boxShadow:
                  "0 6px 18px rgba(27,94,32,.06)",
                transition:
                  "all .2s ease",

                "&:hover": {
                  background:
                    "#E8F5E9",
                  transform:
                    "translateX(-2px)",
                },
              }}
            >
              <ArrowBackIosNew
                fontSize="small"
              />
            </IconButton>
          </Tooltip>

          {normalizedFavorites.length >
            0 && (
            <Chip
              icon={
                <Favorite
                  sx={{
                    fontSize:
                      "17px !important",
                  }}
                />
              }
              label={`${normalizedFavorites.length} ${
                normalizedFavorites.length ===
                1
                  ? "book"
                  : "books"
              }`}
              sx={{
                height: 36,
                borderRadius: 2.5,
                background:
                  "#E8F5E9",
                color: "#1B5E20",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,

                "& .MuiChip-icon": {
                  color: "#2E7D32",
                },
              }}
            />
          )}
        </Box>

        {/* =================================================
            HEADER
        ================================================= */}

        <Box
          sx={{
            mb: {
              xs: 4,
              md: 5,
            },
          }}
        >
          <Box
            sx={{
              width: 46,
              height: 4,
              borderRadius: 5,
              background:
                "linear-gradient(90deg,#43A047,#1B5E20)",
              mb: 2,
            }}
          />

          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1.5,
            }}
          >
            <Favorite
              sx={{
                fontSize: {
                  xs: 29,
                  md: 34,
                },
                color: "#2E7D32",
              }}
            />

            <Typography
              component="h1"
              sx={{
                fontFamily:
                  "'Fraunces', serif",
                fontWeight: 600,
                fontSize: {
                  xs: 34,
                  sm: 42,
                  md: 50,
                },
                lineHeight: 1.1,
                color: "#152E17",
              }}
            >
              My Favourites
            </Typography>
          </Box>

          <Typography
            sx={{
              mt: 1.5,
              color: "#5C6B5D",
              fontSize: {
                xs: 13.5,
                md: 14.5,
              },
              maxWidth: 520,
              lineHeight: 1.7,
            }}
          >
            Books you've saved for later.
            Keep your favourite stories
            close at hand.
          </Typography>
        </Box>

        {/* =================================================
            EMPTY STATE
        ================================================= */}

        {normalizedFavorites.length ===
        0 ? (
          <Box
            sx={{
              minHeight: {
                xs: 420,
                md: 470,
              },
              background: "#fff",
              border:
                "1px solid #E3EFE4",
              borderRadius: 4,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              px: 3,
              position: "relative",
              overflow: "hidden",
              boxShadow:
                "0 12px 35px rgba(27,94,32,.05)",
            }}
          >
            {/* Decorative background */}

            <Box
              sx={{
                position:
                  "absolute",
                width: 220,
                height: 220,
                borderRadius: "50%",
                background:
                  "#F0F7F0",
                top: -110,
                right: -70,
              }}
            />

            <Box
              sx={{
                position:
                  "absolute",
                width: 180,
                height: 180,
                borderRadius: "50%",
                background:
                  "#F7FBF4",
                bottom: -100,
                left: -70,
              }}
            />

            <Box
              sx={{
                position:
                  "relative",
                width: 100,
                height: 100,
                borderRadius: "50%",
                background:
                  "#E8F5E9",
                display: "flex",
                alignItems:
                  "center",
                justifyContent:
                  "center",
                mb: 3,
              }}
            >
              <FavoriteBorder
                sx={{
                  fontSize: 48,
                  color: "#2E7D32",
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily:
                  "'Fraunces', serif",
                fontWeight: 600,
                fontSize: {
                  xs: 23,
                  md: 27,
                },
                color: "#152E17",
              }}
            >
              Your shelf is waiting
            </Typography>

            <Typography
              sx={{
                mt: 1,
                mb: 3.5,
                maxWidth: 430,
                color: "#8A968B",
                fontSize: 13.5,
                lineHeight: 1.8,
              }}
            >
              You haven't added any books
              to your favourites yet.
              Discover something you love
              and save it here.
            </Typography>

            <Button
              variant="contained"
              endIcon={
                <East
                  sx={{
                    fontSize:
                      "17px !important",
                  }}
                />
              }
              onClick={() =>
                navigate("/books")
              }
              sx={{
                background:
                  "#1B5E20",
                color: "#fff",
                borderRadius: 2.5,
                textTransform: "none",
                fontFamily:
                  "'Poppins', sans-serif",
                fontWeight: 600,
                px: 3,
                py: 1.25,
                boxShadow:
                  "0 10px 24px rgba(27,94,32,.22)",

                "&:hover": {
                  background:
                    "#164D1A",
                },
              }}
            >
              Browse Library
            </Button>
          </Box>
        ) : (
          <>
            {/* =================================================
                SECTION HEADER
            ================================================= */}

            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent:
                  "space-between",
                mb: 2,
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
                      md: 26,
                    },
                    color: "#152E17",
                  }}
                >
                  Saved on your shelf
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    fontSize: 12.5,
                    color: "#8A968B",
                  }}
                >
                  Your personal collection
                </Typography>
              </Box>

              <Button
                onClick={() =>
                  navigate("/books")
                }
                endIcon={
                  <ArrowForwardIos
                    sx={{
                      fontSize:
                        "10px !important",
                    }}
                  />
                }
                sx={{
                  color: "#2E7D32",
                  textTransform:
                    "none",
                  fontWeight: 600,
                  fontFamily:
                    "'Poppins', sans-serif",

                  "&:hover": {
                    background:
                      "#E8F5E9",
                  },
                }}
              >
                Browse More
              </Button>
            </Box>

            <Divider
              sx={{
                mb: 3,
                borderColor:
                  "#D9EEDB",
              }}
            />

            {/* =================================================
                BOOK GRID
            ================================================= */}

            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                  lg: "repeat(4, 1fr)",
                },
                gap: {
                  xs: 2.5,
                  sm: 2.5,
                  md: 3,
                },
              }}
            >
              {normalizedFavorites.map(
                (book) => {
                  const id =
                    getBookId(book);

                  const title =
                    getBookTitle(book);

                  const author =
                    getBookAuthor(book);

                  const category =
                    getBookCategory(book);

                  const image =
                    getBookImage(book);

                  const imageUrl =
                    getCoverUrl(image);

                  const rating =
                    getBookRating(book);

                  const price =
                    formatPrice(
                      book?.sale_price ??
                        book?.price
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
                        background:
                          "#fff",
                        border:
                          "1px solid #E5EEE5",
                        boxShadow:
                          "0 10px 30px rgba(27,94,32,.07)",
                        cursor:
                          "pointer",
                        transition:
                          "all .3s ease",

                        "&:hover": {
                          transform:
                            "translateY(-7px)",
                          boxShadow:
                            "0 20px 42px rgba(27,94,32,.14)",
                          borderColor:
                            "#C7DBC8",
                        },

                        "&:hover .book-cover":
                          {
                            transform:
                              "scale(1.045)",
                          },
                      }}
                    >
                      {/* =======================================
                          COVER
                      ======================================= */}

                      <Box
                        sx={{
                          height: {
                            xs: 290,
                            sm: 260,
                            md: 275,
                          },
                          position:
                            "relative",
                          background:
                            "linear-gradient(145deg,#EAF3EA,#F7FBF4)",
                          overflow:
                            "hidden",
                        }}
                      >
                        {imageUrl ? (
                          <Box
                            className="book-cover"
                            component="img"
                            src={imageUrl}
                            alt={title}
                            sx={{
                              width:
                                "100%",
                              height:
                                "100%",
                              objectFit:
                                "cover",
                              display:
                                "block",
                              transition:
                                "transform .4s ease",
                            }}
                            onError={(
                              event
                            ) => {
                              event.currentTarget.style.display =
                                "none";
                            }}
                          />
                        ) : (
                          <Box
                            sx={{
                              height:
                                "100%",
                              display:
                                "flex",
                              alignItems:
                                "center",
                              justifyContent:
                                "center",
                            }}
                          >
                            <MenuBook
                              sx={{
                                fontSize: 70,
                                color:
                                  "#2E7D32",
                                opacity:
                                  0.18,
                              }}
                            />
                          </Box>
                        )}

                        {/* COVER GRADIENT */}

                        <Box
                          sx={{
                            position:
                              "absolute",
                            inset: 0,
                            background:
                              "linear-gradient(to top, rgba(18,48,24,.18), transparent 45%)",
                            pointerEvents:
                              "none",
                          }}
                        />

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
                            border:
                              "1px solid rgba(255,255,255,.7)",
                          }}
                        />

                        {/* REMOVE FAVORITE */}

                        <Tooltip title="Remove from favourites">
                          <IconButton
                            onClick={(
                              event
                            ) =>
                              handleRemoveFavorite(
                                event,
                                id
                              )
                            }
                            disabled={
                              isToggling
                            }
                            sx={{
                              position:
                                "absolute",
                              top: 10,
                              right: 10,
                              width: 42,
                              height: 42,
                              background:
                                "rgba(255,255,255,.96)",
                              color:
                                "#C62828",
                              boxShadow:
                                "0 5px 16px rgba(0,0,0,.12)",
                              transition:
                                "all .2s ease",

                              "&:hover": {
                                background:
                                  "#fff",
                                transform:
                                  "scale(1.08)",
                              },
                            }}
                          >
                            {isToggling ? (
                              <CircularProgress
                                size={19}
                                sx={{
                                  color:
                                    "#2E7D32",
                                }}
                              />
                            ) : (
                              <Favorite
                                sx={{
                                  fontSize: 21,
                                }}
                              />
                            )}
                          </IconButton>
                        </Tooltip>
                      </Box>

                      {/* =======================================
                          CONTENT
                      ======================================= */}

                      <CardContent
                        sx={{
                          p: 2.2,
                        }}
                      >
                        {/* TITLE */}

                        <Typography
                          sx={{
                            fontFamily:
                              "'Poppins', sans-serif",
                            fontWeight: 700,
                            fontSize: 15,
                            color:
                              "#1B2E1C",
                            lineHeight: 1.4,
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
                          {title}
                        </Typography>

                        {/* AUTHOR */}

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
                          {author}
                        </Typography>

                        {/* META */}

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
                              fontSize: 14.5,
                            }}
                          >
                            {price}
                          </Typography>
                        </Box>

                        {/* DETAILS BUTTON */}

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
                          endIcon={
                            <East
                              sx={{
                                fontSize:
                                  "16px !important",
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
                            py: 1,

                            "&:hover": {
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
          </>
        )}
      </Box>
    </Box>
  );
};

export default FavPage;
