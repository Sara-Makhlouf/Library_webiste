import React, { useMemo, useState } from "react";
import {
  Box,
  Typography,
  Container,
  Grid,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  Chip,
  Button,
  TextField,
  InputAdornment,
  Skeleton,
  Alert,
  Pagination,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Rating,
  Divider,
} from "@mui/material";

import {
  Search,
  Favorite,
  FavoriteBorder,
  ArrowForward,
  MenuBook,
  AutoStories,
  FilterList,
  Close,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";

import { useBooks } from "../../books/hooks/useBook";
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

const getBookPrice = (book) => {
  const price = book?.price;

  if (price === undefined || price === null) {
    return "—";
  }

  return Number(price).toLocaleString();
};

const getBookRating = (book) =>
  Number(book?.avg_rating ?? book?.rating ?? book?.average_rating ?? 0);

const getStock = (book) =>
  Number(book?.stock ?? book?.current_stock ?? 0);

const isBookFavorite = (book, favorites) => {
  const bookId = getBookId(book);

  if (book?.is_favorite) return true;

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
      top: 160,
      width: 70,
      height: 280,
      opacity: 0.25,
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

const BookCard = ({
  book,
  favorites,
  toggleFavorite,
  isToggling,
  onOpen,
}) => {
  const bookId = getBookId(book);
  const favorite = isBookFavorite(book, favorites);
  const image = getBookImage(book);
  const rating = getBookRating(book);
  const stock = getStock(book);

  return (
    <Card
      onClick={() => onOpen(bookId)}
      sx={{
        height: "100%",
        borderRadius: 5,
        overflow: "hidden",
        background: COLORS.white,
        border: "1px solid rgba(27,94,32,0.07)",
        boxShadow: "0 12px 35px rgba(18,48,24,0.07)",
        cursor: "pointer",
        position: "relative",
        transition: "all .3s ease",

        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 22px 45px rgba(18,48,24,0.14)",

          "& .book-image": {
            transform: "scale(1.05)",
          },

          "& .view-details": {
            opacity: 1,
            transform: "translateY(0)",
          },
        },
      }}
    >
      <Box
        sx={{
          position: "relative",
          height: 330,
          background: COLORS.softGreen,
          overflow: "hidden",
        }}
      >
        {image ? (
          <CardMedia
            component="img"
            image={image}
            alt={getBookTitle(book)}
            className="book-image"
            sx={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              transition: "transform .5s ease",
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
              background: COLORS.paleGreen,
            }}
          >
            <MenuBook
              sx={{
                fontSize: 80,
                color: COLORS.secondary,
                opacity: 0.35,
              }}
            />
          </Box>
        )}

        <Box
          sx={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to top, rgba(18,48,24,.45), transparent 45%)",
            pointerEvents: "none",
          }}
        />

        <IconButton
          disabled={isToggling}
          onClick={(event) => {
            event.stopPropagation();
            toggleFavorite(bookId);
          }}
          sx={{
            position: "absolute",
            top: 15,
            right: 15,
            width: 44,
            height: 44,
            background: "rgba(255,255,255,.92)",
            backdropFilter: "blur(8px)",
            color: favorite ? "#C62828" : COLORS.primary,

            "&:hover": {
              background: COLORS.white,
              transform: "scale(1.08)",
            },
          }}
        >
          {favorite ? <Favorite /> : <FavoriteBorder />}
        </IconButton>

        <Chip
          label={getBookCategory(book)}
          size="small"
          sx={{
            position: "absolute",
            bottom: 15,
            left: 15,
            background: COLORS.white,
            color: COLORS.primary,
            fontWeight: 600,
            fontFamily: "Poppins, sans-serif",
          }}
        />
      </Box>

      <CardContent sx={{ p: 3 }}>
        <Typography
          sx={{
            fontFamily: "Fraunces, serif",
            fontSize: 21,
            fontWeight: 700,
            color: COLORS.text,
            lineHeight: 1.25,
            minHeight: 54,
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            overflow: "hidden",
          }}
        >
          {getBookTitle(book)}
        </Typography>

        <Typography
          sx={{
            mt: 1,
            fontFamily: "Poppins, sans-serif",
            fontSize: 13,
            color: COLORS.muted,
            minHeight: 20,
            overflow: "hidden",
            textOverflow: "ellipsis",
            whiteSpace: "nowrap",
          }}
        >
          {getBookAuthor(book)}
        </Typography>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            mt: 1.5,
          }}
        >
          <Rating
            value={rating}
            precision={0.5}
            size="small"
            readOnly
          />

          <Typography
            sx={{
              fontSize: 12,
              color: COLORS.softText,
              fontFamily: "Poppins, sans-serif",
            }}
          >
            {rating > 0 ? rating.toFixed(1) : "No ratings"}
          </Typography>
        </Box>

        <Divider sx={{ my: 2, borderColor: "#EDF2ED" }} />

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Poppins, sans-serif",
                fontSize: 11,
                color: COLORS.softText,
              }}
            >
              Price
            </Typography>

            <Typography
              sx={{
                fontFamily: "Fraunces, serif",
                fontSize: 21,
                fontWeight: 700,
                color: COLORS.primary,
              }}
            >
              ${getBookPrice(book)}
            </Typography>
          </Box>

          <Chip
            label={stock > 0 ? "Available" : "Out of stock"}
            size="small"
            sx={{
              background:
                stock > 0 ? COLORS.paleGreen : "#FBEAEA",
              color: stock > 0 ? COLORS.primary : "#B71C1C",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
            }}
          />
        </Box>

        <Button
          className="view-details"
          fullWidth
          endIcon={<ArrowForward />}
          sx={{
            mt: 2,
            borderRadius: 3,
            textTransform: "none",
            fontFamily: "Poppins, sans-serif",
            fontWeight: 600,
            color: COLORS.white,
            background: COLORS.primary,
            opacity: { xs: 1, md: 0 },
            transform: { xs: "translateY(0)", md: "translateY(8px)" },
            transition: "all .3s ease",

            "&:hover": {
              background: COLORS.deepGreen,
            },
          }}
          onClick={(event) => {
            event.stopPropagation();
            onOpen(bookId);
          }}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
};

const BookSkeleton = () => (
  <Card
    sx={{
      borderRadius: 5,
      overflow: "hidden",
    }}
  >
    <Skeleton
      variant="rectangular"
      height={330}
      animation="wave"
    />

    <Box sx={{ p: 3 }}>
      <Skeleton width="85%" height={28} />
      <Skeleton width="60%" height={22} />
      <Skeleton width="45%" height={22} />
      <Skeleton
        width="100%"
        height={42}
        sx={{ mt: 2 }}
      />
    </Box>
  </Card>
);

export default function BooksPage() {
  const navigate = useNavigate();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [page, setPage] = useState(1);

  const { books, pagination, isLoading, isError, error } =
    useBooks({
      page,
    });

  const {
    favorites,
    toggleFavorite,
    isToggling,
  } = useFavorites();

  const categories = useMemo(() => {
    const map = new Map();

    books.forEach((book) => {
      const id = book?.category?.id ?? book?.category_id;
      const name = getBookCategory(book);

      if (id && name) {
        map.set(id, name);
      }
    });

    return Array.from(map.entries());
  }, [books]);

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const title = getBookTitle(book).toLowerCase();
      const author = getBookAuthor(book).toLowerCase();
      const searchValue = search.toLowerCase();

      const matchesSearch =
        title.includes(searchValue) ||
        author.includes(searchValue);

      const bookCategoryId =
        book?.category?.id ?? book?.category_id;

      const matchesCategory =
        category === "all" ||
        Number(bookCategoryId) === Number(category);

      return matchesSearch && matchesCategory;
    });
  }, [books, search, category]);

  const handlePageChange = (_, value) => {
    setPage(value);
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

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

      {/* HERO */}

      <Box
        sx={{
          background: COLORS.cream,
          borderBottom: "1px solid rgba(27,94,32,.06)",
          py: { xs: 7, md: 10 },
        }}
      >
        <Container maxWidth="xl">
          <Box
            sx={{
              maxWidth: 850,
              mx: "auto",
              textAlign: "center",
            }}
          >
            <Box
              sx={{
                width: 58,
                height: 58,
                borderRadius: "50%",
                mx: "auto",
                mb: 3,
                background: COLORS.paleGreen,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <AutoStories
                sx={{
                  fontSize: 30,
                  color: COLORS.primary,
                }}
              />
            </Box>

            <Typography
              sx={{
                fontFamily: "Fraunces, serif",
                fontSize: { xs: 38, md: 58 },
                lineHeight: 1.05,
                fontWeight: 700,
                color: COLORS.deepGreen,
              }}
            >
              Explore Our Library
            </Typography>

            <Typography
              sx={{
                mt: 2,
                maxWidth: 650,
                mx: "auto",
                fontFamily: "Poppins, sans-serif",
                fontSize: { xs: 14, md: 16 },
                lineHeight: 1.8,
                color: COLORS.muted,
              }}
            >
              Discover stories, ideas, and knowledge waiting
              to become part of your next reading journey.
            </Typography>
          </Box>
        </Container>
      </Box>

      {/* CONTENT */}

      <Container
        maxWidth="xl"
        sx={{
          py: { xs: 5, md: 7 },
        }}
      >
        {/* FILTERS */}

        <Box
          sx={{
            background: COLORS.white,
            borderRadius: 5,
            p: { xs: 2, md: 3 },
            mb: 5,
            boxShadow: "0 10px 35px rgba(18,48,24,.06)",
            border: "1px solid rgba(27,94,32,.06)",
          }}
        >
          <Grid container spacing={2}>
            <Grid size={{ xs: 12, md: 7 }}>
              <TextField
                fullWidth
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  setPage(1);
                }}
                placeholder="Search by title or author..."
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Search
                        sx={{
                          color: COLORS.secondary,
                        }}
                      />
                    </InputAdornment>
                  ),

                  endAdornment: search && (
                    <InputAdornment position="end">
                      <IconButton
                        size="small"
                        onClick={() => setSearch("")}
                      >
                        <Close />
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  "& .MuiOutlinedInput-root": {
                    borderRadius: 3,
                    fontFamily: "Poppins, sans-serif",

                    "& fieldset": {
                      borderColor: "#DCE8DD",
                    },

                    "&:hover fieldset": {
                      borderColor: COLORS.accent,
                    },

                    "&.Mui-focused fieldset": {
                      borderColor: COLORS.primary,
                    },
                  },
                }}
              />
            </Grid>

            <Grid size={{ xs: 12, md: 5 }}>
              <FormControl fullWidth>
                <InputLabel
                  sx={{
                    fontFamily: "Poppins, sans-serif",
                  }}
                >
                  Category
                </InputLabel>

                <Select
                  value={category}
                  label="Category"
                  onChange={(e) => {
                    setCategory(e.target.value);
                    setPage(1);
                  }}
                  startAdornment={
                    <FilterList
                      sx={{
                        mr: 1,
                        color: COLORS.secondary,
                      }}
                    />
                  }
                  sx={{
                    borderRadius: 3,
                    fontFamily: "Poppins, sans-serif",

                    "& fieldset": {
                      borderColor: "#DCE8DD",
                    },
                  }}
                >
                  <MenuItem value="all">All Categories</MenuItem>

                  {categories.map(([id, name]) => (
                    <MenuItem key={id} value={id}>
                      {name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
          </Grid>
        </Box>

        {/* HEADER */}

        <Box
          sx={{
            display: "flex",
            alignItems: "end",
            justifyContent: "space-between",
            mb: 4,
          }}
        >
          <Box>
            <Typography
              sx={{
                fontFamily: "Fraunces, serif",
                fontSize: { xs: 28, md: 36 },
                fontWeight: 700,
                color: COLORS.deepGreen,
              }}
            >
              All Books
            </Typography>

            <Typography
              sx={{
                mt: 0.5,
                fontFamily: "Poppins, sans-serif",
                color: COLORS.muted,
                fontSize: 14,
              }}
            >
              {pagination?.total ?? books.length} books
              available
            </Typography>
          </Box>
        </Box>

        {/* ERROR */}

        {isError && (
          <Alert
            severity="error"
            sx={{
              mb: 4,
              borderRadius: 3,
            }}
          >
            {error?.message ||
              "Something went wrong while loading books."}
          </Alert>
        )}

        {/* BOOKS */}

        {isLoading ? (
          <Grid container spacing={3}>
            {Array.from({ length: 8 }).map((_, index) => (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                  lg: 3,
                }}
                key={index}
              >
                <BookSkeleton />
              </Grid>
            ))}
          </Grid>
        ) : filteredBooks.length > 0 ? (
          <Grid container spacing={3}>
            {filteredBooks.map((book) => (
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                  lg: 3,
                }}
                key={getBookId(book)}
              >
                <BookCard
                  book={book}
                  favorites={favorites}
                  toggleFavorite={toggleFavorite}
                  isToggling={isToggling}
                  onOpen={(id) => navigate(`/books/${id}`)}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Box
            sx={{
              py: 10,
              textAlign: "center",
              background: COLORS.white,
              borderRadius: 5,
            }}
          >
            <MenuBook
              sx={{
                fontSize: 70,
                color: COLORS.secondary,
                opacity: 0.25,
              }}
            />

            <Typography
              sx={{
                mt: 2,
                fontFamily: "Fraunces, serif",
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.deepGreen,
              }}
            >
              No books found
            </Typography>

            <Typography
              sx={{
                mt: 1,
                fontFamily: "Poppins, sans-serif",
                color: COLORS.muted,
              }}
            >
              Try changing your search or category filter.
            </Typography>

            <Button
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
              sx={{
                mt: 3,
                px: 4,
                py: 1.2,
                borderRadius: 3,
                background: COLORS.primary,
                color: COLORS.white,
                textTransform: "none",
                fontFamily: "Poppins, sans-serif",

                "&:hover": {
                  background: COLORS.deepGreen,
                },
              }}
            >
              Clear Filters
            </Button>
          </Box>
        )}

        {/* PAGINATION */}

        {pagination?.lastPage > 1 && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              mt: 7,
            }}
          >
            <Pagination
              count={pagination.lastPage}
              page={page}
              onChange={handlePageChange}
              size="large"
              sx={{
                "& .MuiPaginationItem-root": {
                  borderRadius: 2,
                  fontFamily: "Poppins, sans-serif",
                  color: COLORS.primary,
                },

                "& .Mui-selected": {
                  background: `${COLORS.primary} !important`,
                  color: COLORS.white,
                },
              }}
            />
          </Box>
        )}
      </Container>
    </Box>
  );
}