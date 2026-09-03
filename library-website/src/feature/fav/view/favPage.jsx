import React from "react";
import {
  Box,
  Typography,
  Card,
  CardContent,
  CardMedia,
  IconButton,
  CircularProgress,
  Alert,
  Button,
  Tooltip,
} from "@mui/material";

import {
  Favorite,
  FavoriteBorder,
  ArrowBackIosNew,
  MenuBook,
} from "@mui/icons-material";

import { useNavigate } from "react-router-dom";
import { useFavorites } from "../hooks/useFav";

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

  const handleRemoveFavorite = async (bookId) => {
    try {
      await toggleFavorite(bookId);
    } catch (err) {
      console.error("Remove favorite error:", err);
    }
  };

  /*
   * أحياناً الـAPI يرجع:
   * {
   *   book: {...}
   * }
   *
   * وأحياناً يرجع الكتاب مباشرة.
   *
   * لذلك نوحّد البيانات هون.
   */
  const normalizedFavorites = favorites.map((item) => {
    if (item?.book) {
      return item.book;
    }

    if (item?.book_id && !item?.id) {
      return {
        id: item.book_id,
        ...item,
      };
    }

    return item;
  });

  if (isLoading) {
    return (
      <Box
        sx={{
          minHeight: "70vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <CircularProgress />
      </Box>
    );
  }

  if (isError) {
    return (
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, md: 4 },
          py: 4,
        }}
      >
        <IconButton
          onClick={() => navigate(-1)}
          sx={{
            mb: 3,
            border: "1px solid",
            borderColor: "divider",
          }}
        >
          <ArrowBackIosNew fontSize="small" />
        </IconButton>

        <Alert severity="error">
          {error?.response?.data?.message ||
            error?.message ||
            "حدث خطأ أثناء تحميل المفضلة"}
        </Alert>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#fafafa",
        py: { xs: 3, md: 5 },
      }}
    >
      <Box
        sx={{
          maxWidth: 1200,
          mx: "auto",
          px: { xs: 2, sm: 3, md: 4 },
        }}
      >
        {/* Back */}
        <Tooltip title="رجوع">
          <IconButton
            onClick={() => navigate(-1)}
            sx={{
              mb: 3,
              width: 42,
              height: 42,
              border: "1px solid",
              borderColor: "divider",
              backgroundColor: "#fff",
              "&:hover": {
                backgroundColor: "#f5f5f5",
              },
            }}
          >
            <ArrowBackIosNew fontSize="small" />
          </IconButton>
        </Tooltip>

        {/* Header */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1.5,
            mb: 4,
          }}
        >
          <Favorite
            sx={{
              fontSize: 32,
              color: "error.main",
            }}
          />

          <Box>
            <Typography
              variant="h4"
              fontWeight={700}
              sx={{
                fontSize: {
                  xs: "1.7rem",
                  md: "2.2rem",
                },
              }}
            >
              المفضلة
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.5 }}
            >
              الكتب التي أضفتها إلى قائمة المفضلة
            </Typography>
          </Box>
        </Box>

        {/* Empty */}
        {normalizedFavorites.length === 0 ? (
          <Box
            sx={{
              minHeight: 400,
              backgroundColor: "#fff",
              borderRadius: 3,
              border: "1px solid",
              borderColor: "divider",
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              textAlign: "center",
              px: 3,
            }}
          >
            <FavoriteBorder
              sx={{
                fontSize: 80,
                color: "text.disabled",
                mb: 2,
              }}
            />

            <Typography
              variant="h6"
              fontWeight={700}
              gutterBottom
            >
              ما عندك كتب بالمفضلة
            </Typography>

            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 3 }}
            >
              لما تعجبك شي كتاب، اضغط على ❤️ لإضافته هون
            </Typography>

            <Button
              variant="contained"
              startIcon={<MenuBook />}
              onClick={() => navigate("/books")}
              sx={{
                borderRadius: 2,
                px: 3,
                py: 1.2,
              }}
            >
              تصفح الكتب
            </Button>
          </Box>
        ) : (
          <>
            {/* Count */}
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mb: 2 }}
            >
              {normalizedFavorites.length}{" "}
              {normalizedFavorites.length === 1
                ? "كتاب"
                : "كتب"}
            </Typography>

            {/* Books */}
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                  sm: "repeat(2, 1fr)",
                  md: "repeat(3, 1fr)",
                  lg: "repeat(4, 1fr)",
                },
                gap: 3,
              }}
            >
              {normalizedFavorites.map((book) => {
                const bookId = book?.id || book?.book_id;

                const image =
                  book?.image ||
                  book?.cover ||
                  book?.cover_image ||
                  book?.image_url;

                return (
                  <Card
                    key={bookId}
                    sx={{
                      position: "relative",
                      height: "100%",
                      borderRadius: 3,
                      overflow: "hidden",
                      backgroundColor: "#fff",
                      border: "1px solid",
                      borderColor: "divider",
                      transition: "all 0.25s ease",

                      "&:hover": {
                        transform: "translateY(-5px)",
                        boxShadow: 4,
                      },
                    }}
                  >
                    {/* Favorite button */}
                    <IconButton
                      disabled={isToggling}
                      onClick={() =>
                        handleRemoveFavorite(bookId)
                      }
                      sx={{
                        position: "absolute",
                        top: 10,
                        right: 10,
                        zIndex: 2,
                        backgroundColor: "#fff",
                        boxShadow: 2,

                        "&:hover": {
                          backgroundColor: "#fff",
                        },
                      }}
                    >
                      <Favorite color="error" />
                    </IconButton>

                    {/* Image */}
                    {image ? (
                      <CardMedia
                        component="img"
                        image={image}
                        alt={book?.title || "Book"}
                        sx={{
                          height: 260,
                          objectFit: "cover",
                          backgroundColor: "#f5f5f5",
                        }}
                        onError={(event) => {
                          event.currentTarget.style.display =
                            "none";
                        }}
                      />
                    ) : (
                      <Box
                        sx={{
                          height: 260,
                          backgroundColor: "#f5f5f5",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <MenuBook
                          sx={{
                            fontSize: 70,
                            color: "text.disabled",
                          }}
                        />
                      </Box>
                    )}

                    <CardContent sx={{ p: 2.5 }}>
                      <Typography
                        variant="h6"
                        fontWeight={700}
                        noWrap
                        sx={{
                          mb: 1,
                          cursor: "pointer",
                        }}
                        onClick={() =>
                          navigate(`/books/${bookId}`)
                        }
                      >
                        {book?.title || "بدون عنوان"}
                      </Typography>

                      {book?.author?.name && (
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mb: 1 }}
                        >
                          {book.author.name}
                        </Typography>
                      )}

                      {book?.price !== undefined &&
                        book?.price !== null && (
                          <Typography
                            variant="body1"
                            fontWeight={700}
                            sx={{ mt: 1 }}
                          >
                            {book.price} ل.س
                          </Typography>
                        )}

                      <Button
                        fullWidth
                        variant="outlined"
                        onClick={() =>
                          navigate(`/books/${bookId}`)
                        }
                        sx={{
                          mt: 2,
                          borderRadius: 2,
                        }}
                      >
                        عرض الكتاب
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
            </Box>
          </>
        )}
      </Box>
    </Box>
  );
};

export default FavPage;