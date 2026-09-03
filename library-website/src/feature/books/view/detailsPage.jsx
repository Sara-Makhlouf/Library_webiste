import React from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Button,
  IconButton,
  Chip,
  Rating,
  Divider,
  Skeleton,
  Alert,
  Breadcrumbs,
  Link,
} from "@mui/material";

import {
  ArrowBack,
  Favorite,
  FavoriteBorder,
  ShoppingBag,
  MenuBook,
  AutoStories,
  Inventory2,
  CalendarMonth,
  ImportContacts,
  ArrowForward,
} from "@mui/icons-material";

import { useNavigate, useParams } from "react-router-dom";

import {
  useBookDetails,
  useRateBook,
} from "../../books/hooks/useBook";

import { useFavorites } from "../../fav/hooks/useFav";

const API_BASE_URL = import.meta.env.VITE_API_URL || "";

const COLORS = {
  background: "#F7FBF4",
  deepGreen: "#123018",
  primary: "#1B5E20",
  secondary: "#2E7D32",
  accent: "#43A047",
  paleGreen: "#E8F5E9",
  softGreen: "#EAF3EA",
  lightGreen: "#F1F8F1",
  cream: "#FAF6EC",
  text: "#152E17",
  muted: "#5C6B5D",
  softText: "#8A968B",
  white: "#FFFFFF",
};

const getBookId = (book) => book?.id ?? book?.book_id;

const getBookTitle = (book) =>
  book?.title ?? book?.name ?? "Untitled Book";

const getBookAuthor = (book) => {
  if (book?.author?.name) return book.author.name;

  if (Array.isArray(book?.authors)) {
    return (
      book.authors
        .map((author) => author?.name)
        .filter(Boolean)
        .join(", ") || "Unknown Author"
    );
  }

  return book?.author_name ?? "Unknown Author";
};

const getBookCategory = (book) =>
  book?.category?.name ?? book?.category_name ?? "Books";

const getBookImage = (book) => {
  const raw =
    book?.image_url ??
    book?.image ??
    book?.cover_image ??
    book?.cover ??
    null;

  if (!raw) return null;

  if (/^https?:\/\//i.test(raw)) {
    return raw;
  }

  const serverUrl = API_BASE_URL.replace(/\/api\/?$/, "");

  return `${serverUrl}/storage/${raw.replace(/^\/+/, "")}`;
};

const getPrice = (book) => {
  const price = book?.price;

  if (price === undefined || price === null) {
    return "—";
  }

  return Number(price).toLocaleString();
};

const getRating = (book) =>
  Number(
    book?.avg_rating ??
      book?.rating ??
      book?.average_rating ??
      0
  );

const getStock = (book) =>
  Number(book?.stock ?? book?.current_stock ?? 0);

const getPages = (book) =>
  book?.total_pages ?? book?.pages ?? null;

const getISBN = (book) =>
  book?.ISBN ?? book?.isbn ?? "Not available";

const getYear = (book) => {
  if (!book?.authorship_date) return null;

  return new Date(book.authorship_date).getFullYear();
};

const isFavoriteBook = (book, favorites) => {
  if (!book) return false;

  if (book.is_favorite) return true;

  const bookId = getBookId(book);

  return favorites.some((item) => {
    const favoriteBook = item?.book ?? item;

    const favoriteId =
      favoriteBook?.id ?? favoriteBook?.book_id;

    return Number(favoriteId) === Number(bookId);
  });
};

const SideOrnament = ({ side = "left" }) => (
  <Box
    sx={{
      position: "absolute",
      [side]: 0,
      top: 180,
      width: 70,
      height: 280,
      opacity: 0.2,
      pointerEvents: "none",
      display: { xs: "none", lg: "block" },
    }}
  >
    <svg
      width="70"
      height="280"
      viewBox="0 0 70 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: side === "right" ? "scaleX(-1)" : undefined,
      }}
    >
      <path
        d="M55 0C25 45 55 80 30 115C5 150 45 175 20 215C5 238 20 258 35 280"
        stroke={COLORS.secondary}
        strokeWidth="2"
      />

      <path
        d="M31 62C14 52 7 42 4 29"
        stroke={COLORS.secondary}
        strokeWidth="2"
      />

      <path
        d="M34 111C50 101 58 91 61 78"
        stroke={COLORS.secondary}
        strokeWidth="2"
      />

      <path
        d="M25 165C8 154 4 142 5 130"
        stroke={COLORS.secondary}
        strokeWidth="2"
      />

      <path
        d="M25 220C43 209 52 198 54 186"
        stroke={COLORS.secondary}
        strokeWidth="2"
      />

      <circle cx="4" cy="29" r="3" fill={COLORS.accent} />
      <circle cx="61" cy="78" r="3" fill={COLORS.accent} />
      <circle cx="5" cy="130" r="3" fill={COLORS.accent} />
      <circle cx="54" cy="186" r="3" fill={COLORS.accent} />
    </svg>
  </Box>
);

const InfoItem = ({ icon, label, value }) => (
  <Box
    sx={{
      display: "flex",
      alignItems: "center",
      gap: 1.5,
      p: 2,
      borderRadius: 3,
      background: COLORS.lightGreen,
    }}
  >
    <Box
      sx={{
        width: 42,
        height: 42,
        flexShrink: 0,
        borderRadius: 2.5,
        background: COLORS.white,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: COLORS.primary,
      }}
    >
      {icon}
    </Box>

    <Box>
      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: 11,
          color: COLORS.softText,
        }}
      >
        {label}
      </Typography>

      <Typography
        sx={{
          fontFamily: "Poppins, sans-serif",
          fontSize: 14,
          fontWeight: 600,
          color: COLORS.text,
        }}
      >
        {value}
      </Typography>
    </Box>
  </Box>
);

const DetailsSkeleton = () => (
  <Container maxWidth="xl" sx={{ py: 8 }}>
    <Grid container spacing={6}>
      <Grid size={{ xs: 12, md: 5 }}>
        <Skeleton
          variant="rounded"
          height={620}
          animation="wave"
          sx={{ borderRadius: 5 }}
        />
      </Grid>

      <Grid size={{ xs: 12, md: 7 }}>
        <Skeleton width="30%" height={35} />
        <Skeleton width="90%" height={70} />
        <Skeleton width="50%" height={30} />
        <Skeleton width="100%" height={150} />
        <Skeleton width="40%" height={60} />
        <Skeleton width="100%" height={60} />
      </Grid>
    </Grid>
  </Container>
);

export default function BookDetailsPage() {
  const navigate = useNavigate();
  const { id } = useParams();

  const {
    book,
    isLoading,
    isError,
    error,
  } = useBookDetails(id);

  const {
    favorites,
    toggleFavorite,
    isToggling,
  } = useFavorites();

  const {
    rateBook,
    isRating,
  } = useRateBook();

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: COLORS.background,
        }}
      >
        <DetailsSkeleton />
      </Box>
    );
  }

  if (isError || !book) {
    return (
      <Box
        sx={{
          minHeight: "100vh",
          background: COLORS.background,
          py: 10,
        }}
      >
        <Container maxWidth="md">
          <Alert
            severity="error"
            sx={{
              borderRadius: 4,
              mb: 3,
            }}
          >
            {error?.message ||
              "We couldn't find this book."}
          </Alert>

          <Button
            startIcon={<ArrowBack />}
            onClick={() => navigate("/books")}
            sx={{
              borderRadius: 3,
              textTransform: "none",
              fontFamily: "Poppins, sans-serif",
              color: COLORS.primary,
            }}
          >
            Back to Books
          </Button>
        </Container>
      </Box>
    );
  }

  const bookId = getBookId(book);
  const image = getBookImage(book);
  const favorite = isFavoriteBook(book, favorites);
  const rating = getRating(book);
  const stock = getStock(book);
  const pages = getPages(book);
  const year = getYear(book);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        background: COLORS.background,
        position: "relative",
        overflow: "hidden",
      }}
    >
      <SideOrnament side="left" />
      <SideOrnament side="right" />

      {/* TOP NAV */}

      <Container
        maxWidth="xl"
        sx={{
          pt: 3,
        }}
      >
        <Breadcrumbs
          separator={
            <Typography sx={{ color: COLORS.softText }}>
              /
            </Typography>
          }
        >
          <Link
            component="button"
            underline="hover"
            onClick={() => navigate("/")}
            sx={{
              border: 0,
              background: "none",
              cursor: "pointer",
              fontFamily: "Poppins, sans-serif",
              color: COLORS.muted,
            }}
          >
            Home
          </Link>

          <Link
            component="button"
            underline="hover"
            onClick={() => navigate("/books")}
            sx={{
              border: 0,
              background: "none",
              cursor: "pointer",
              fontFamily: "Poppins, sans-serif",
              color: COLORS.muted,
            }}
          >
            Books
          </Link>

          <Typography
            sx={{
              fontFamily: "Poppins, sans-serif",
              color: COLORS.primary,
              fontSize: 14,
            }}
          >
            {getBookTitle(book)}
          </Typography>
        </Breadcrumbs>
      </Container>

      {/* MAIN */}

      <Container
        maxWidth="xl"
        sx={{
          py: { xs: 5, md: 8 },
        }}
      >
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate("/books")}
          sx={{
            mb: 4,
            textTransform: "none",
            borderRadius: 3,
            color: COLORS.primary,
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,

            "&:hover": {
              background: COLORS.paleGreen,
            },
          }}
        >
          Back to Library
        </Button>

        <Grid container spacing={{ xs: 4, md: 7 }}>
          {/* COVER */}

          <Grid size={{ xs: 12, md: 5 }}>
            <Box
              sx={{
                position: "sticky",
                top: 30,
              }}
            >
              <Box
                sx={{
                  background: COLORS.cream,
                  borderRadius: 6,
                  p: { xs: 2, md: 3 },
                  boxShadow:
                    "0 20px 55px rgba(18,48,24,.1)",
                  border:
                    "1px solid rgba(27,94,32,.07)",
                }}
              >
                <Box
                  sx={{
                    height: { xs: 500, md: 620 },
                    borderRadius: 4,
                    overflow: "hidden",
                    position: "relative",
                    background: COLORS.paleGreen,
                  }}
                >
                  {image ? (
                    <Box
                      component="img"
                      src={image}
                      alt={getBookTitle(book)}
                      sx={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        display: "block",
                      }}
                    />
                  ) : (
                    <Box
                      sx={{
                        width: "100%",
                        height: "100%",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                      }}
                    >
                      <MenuBook
                        sx={{
                          fontSize: 110,
                          color: COLORS.secondary,
                          opacity: 0.3,
                        }}
                      />
                    </Box>
                  )}

                  <IconButton
                    disabled={isToggling}
                    onClick={() =>
                      toggleFavorite(bookId)
                    }
                    sx={{
                      position: "absolute",
                      top: 18,
                      right: 18,
                      width: 52,
                      height: 52,
                      background:
                        "rgba(255,255,255,.94)",
                      color: favorite
                        ? "#C62828"
                        : COLORS.primary,
                      boxShadow:
                        "0 8px 25px rgba(0,0,0,.12)",

                      "&:hover": {
                        background: COLORS.white,
                        transform: "scale(1.06)",
                      },
                    }}
                  >
                    {favorite ? (
                      <Favorite />
                    ) : (
                      <FavoriteBorder />
                    )}
                  </IconButton>

                  <Chip
                    label={getBookCategory(book)}
                    sx={{
                      position: "absolute",
                      bottom: 18,
                      left: 18,
                      background: COLORS.white,
                      color: COLORS.primary,
                      fontFamily:
                        "Poppins, sans-serif",
                      fontWeight: 600,
                    }}
                  />
                </Box>
              </Box>
            </Box>
          </Grid>

          {/* DETAILS */}

          <Grid size={{ xs: 12, md: 7 }}>
            <Box>
              <Chip
                icon={<AutoStories />}
                label="Book Details"
                sx={{
                  background: COLORS.paleGreen,
                  color: COLORS.primary,
                  fontFamily:
                    "Poppins, sans-serif",
                  fontWeight: 600,
                  mb: 2,
                }}
              />

              <Typography
                sx={{
                  fontFamily: "Fraunces, serif",
                  fontSize: {
                    xs: 38,
                    md: 58,
                  },
                  lineHeight: 1.08,
                  fontWeight: 700,
                  color: COLORS.deepGreen,
                }}
              >
                {getBookTitle(book)}
              </Typography>

              <Typography
                sx={{
                  mt: 2,
                  fontFamily: "Poppins, sans-serif",
                  fontSize: 16,
                  color: COLORS.muted,
                }}
              >
                by{" "}
                <Box
                  component="span"
                  sx={{
                    color: COLORS.primary,
                    fontWeight: 600,
                  }}
                >
                  {getBookAuthor(book)}
                </Box>
              </Typography>

              {/* RATING */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1.5,
                  mt: 3,
                }}
              >
                <Rating
                  value={rating}
                  precision={0.5}
                  readOnly
                />

                <Typography
                  sx={{
                    fontFamily:
                      "Poppins, sans-serif",
                    color: COLORS.muted,
                    fontSize: 14,
                  }}
                >
                  {rating > 0
                    ? `${rating.toFixed(1)} rating`
                    : "No ratings yet"}
                </Typography>
              </Box>

              <Divider
                sx={{
                  my: 4,
                  borderColor: "#DDE8DE",
                }}
              />

              {/* PRICE */}

              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 3,
                  borderRadius: 4,
                  background: COLORS.white,
                  boxShadow:
                    "0 10px 30px rgba(18,48,24,.06)",
                }}
              >
                <Box>
                  <Typography
                    sx={{
                      fontFamily:
                        "Poppins, sans-serif",
                      fontSize: 12,
                      color: COLORS.softText,
                    }}
                  >
                    Price
                  </Typography>

                  <Typography
                    sx={{
                      fontFamily:
                        "Fraunces, serif",
                      fontSize: 38,
                      fontWeight: 700,
                      color: COLORS.primary,
                    }}
                  >
                    ${getPrice(book)}
                  </Typography>
                </Box>

                <Chip
                  label={
                    stock > 0
                      ? `${stock} available`
                      : "Out of stock"
                  }
                  icon={<Inventory2 />}
                  sx={{
                    background:
                      stock > 0
                        ? COLORS.paleGreen
                        : "#FBEAEA",
                    color:
                      stock > 0
                        ? COLORS.primary
                        : "#B71C1C",
                    fontFamily:
                      "Poppins, sans-serif",
                    fontWeight: 600,
                  }}
                />
              </Box>

              {/* INFO GRID */}

              <Grid
                container
                spacing={2}
                sx={{ mt: 1 }}
              >
                {pages && (
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<ImportContacts />}
                      label="Pages"
                      value={pages}
                    />
                  </Grid>
                )}

                {year && (
                  <Grid size={{ xs: 12, sm: 6 }}>
                    <InfoItem
                      icon={<CalendarMonth />}
                      label="Published"
                      value={year}
                    />
                  </Grid>
                )}

                <Grid size={{ xs: 12, sm: 6 }}>
                  <InfoItem
                    icon={<AutoStories />}
                    label="Category"
                    value={getBookCategory(book)}
                  />
                </Grid>

                <Grid size={{ xs: 12, sm: 6 }}>
                  <InfoItem
                    icon={<MenuBook />}
                    label="ISBN"
                    value={getISBN(book)}
                  />
                </Grid>
              </Grid>

              {/* DESCRIPTION */}

              <Box sx={{ mt: 5 }}>
                <Typography
                  sx={{
                    fontFamily:
                      "Fraunces, serif",
                    fontSize: 28,
                    fontWeight: 700,
                    color: COLORS.deepGreen,
                    mb: 2,
                  }}
                >
                  About this book
                </Typography>

                <Typography
                  sx={{
                    fontFamily:
                      "Poppins, sans-serif",
                    fontSize: 15,
                    lineHeight: 1.9,
                    color: COLORS.muted,
                  }}
                >
                  {book?.description ||
                    book?.translations?.[0]
                      ?.description ||
                    "Discover this book and explore its pages, ideas, and stories. Add it to your favorites to keep it close to your reading list."}
                </Typography>
              </Box>

              {/* ACTIONS */}

              <Box
                sx={{
                  display: "flex",
                  gap: 2,
                  mt: 5,
                  flexWrap: "wrap",
                }}
              >
                <Button
                  variant="contained"
                  startIcon={<ShoppingBag />}
                  disabled={stock <= 0}
                  sx={{
                    flex: 1,
                    minWidth: 220,
                    py: 1.7,
                    borderRadius: 3.5,
                    background: COLORS.primary,
                    textTransform: "none",
                    fontFamily:
                      "Poppins, sans-serif",
                    fontWeight: 700,
                    fontSize: 15,

                    "&:hover": {
                      background:
                        COLORS.deepGreen,
                    },

                    "&.Mui-disabled": {
                      background: "#D8DED8",
                    },
                  }}
                >
                  {stock > 0
                    ? "Add to Cart"
                    : "Out of Stock"}
                </Button>

                <Button
                  variant="outlined"
                  startIcon={
                    favorite ? (
                      <Favorite />
                    ) : (
                      <FavoriteBorder />
                    )
                  }
                  disabled={isToggling}
                  onClick={() =>
                    toggleFavorite(bookId)
                  }
                  sx={{
                    minWidth: 180,
                    py: 1.7,
                    borderRadius: 3.5,
                    borderColor: COLORS.primary,
                    color: COLORS.primary,
                    textTransform: "none",
                    fontFamily:
                      "Poppins, sans-serif",
                    fontWeight: 600,

                    "&:hover": {
                      borderColor:
                        COLORS.deepGreen,
                      background:
                        COLORS.paleGreen,
                    },
                  }}
                >
                  {favorite
                    ? "Saved"
                    : "Add to Favorites"}
                </Button>
              </Box>

              {/* RATE */}

              <Box
                sx={{
                  mt: 5,
                  p: 3,
                  borderRadius: 4,
                  background: COLORS.cream,
                }}
              >
                <Typography
                  sx={{
                    fontFamily:
                      "Fraunces, serif",
                    fontSize: 21,
                    fontWeight: 700,
                    color: COLORS.deepGreen,
                  }}
                >
                  Enjoyed this book?
                </Typography>

                <Typography
                  sx={{
                    mt: 0.5,
                    mb: 2,
                    fontFamily:
                      "Poppins, sans-serif",
                    fontSize: 13,
                    color: COLORS.muted,
                  }}
                >
                  Share your rating with other
                  readers.
                </Typography>

                <Rating
                  value={rating}
                  precision={1}
                  disabled={isRating}
                  onChange={async (_, value) => {
                    if (!value) return;

                    try {
                      await rateBook({
                        bookId,
                        rate: value,
                      });
                    } catch (err) {
                      console.error(
                        "Rating failed:",
                        err
                      );
                    }
                  }}
                />
              </Box>

              {/* FOOTER CTA */}

              <Box
                sx={{
                  mt: 5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  p: 2.5,
                  borderRadius: 4,
                  background: COLORS.lightGreen,
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                  }}
                >
                  <AutoStories
                    sx={{
                      color: COLORS.primary,
                    }}
                  />

                  <Typography
                    sx={{
                      fontFamily:
                        "Poppins, sans-serif",
                      fontSize: 13,
                      color: COLORS.muted,
                    }}
                  >
                    Looking for something else?
                  </Typography>
                </Box>

                <Button
                  endIcon={<ArrowForward />}
                  onClick={() =>
                    navigate("/books")
                  }
                  sx={{
                    textTransform: "none",
                    color: COLORS.primary,
                    fontFamily:
                      "Poppins, sans-serif",
                    fontWeight: 700,
                  }}
                >
                  Browse Books
                </Button>
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}