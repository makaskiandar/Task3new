
import { createContext, useContext, useEffect, useState } from "react";

const WishlistContext = createContext();

const STORAGE_KEY = "mahi-wishlist";

// Compress uploaded images before saving them
const compressImage = (image, maxWidth = 900, quality = 0.65) => {
  return new Promise((resolve) => {
    if (!image || !image.startsWith("data:image/")) {
      resolve(image);
      return;
    }

    const img = new Image();

    img.onload = () => {
      const canvas = document.createElement("canvas");

      const scale = Math.min(1, maxWidth / img.width);

      canvas.width = Math.round(img.width * scale);
      canvas.height = Math.round(img.height * scale);

      const ctx = canvas.getContext("2d");

      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      resolve(canvas.toDataURL("image/jpeg", quality));
    };

    img.onerror = () => resolve(image);

    img.src = image;
  });
};

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error("Could not load wishlist:", error);
      return [];
    }
  });

  // Save wishlist safely
  useEffect(() => {
    const saveWishlist = async () => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(wishlist));
      } catch (error) {
        if (error.name !== "QuotaExceededError") {
          console.error("Wishlist save error:", error);
          return;
        }

        try {
          const compressedWishlist = await Promise.all(
            wishlist.map(async (product) => ({
              ...product,
              image: await compressImage(product.image),
              img: undefined,
              imageUrl: undefined,
            }))
          );

          localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(compressedWishlist)
          );

          // Keep the compressed versions in React state too
          setWishlist((current) =>
            current.map((product) => {
              const compressed = compressedWishlist.find(
                (item) => item.id === product.id
              );

              return compressed || product;
            })
          );
        } catch (compressionError) {
          console.error(
            "Wishlist is still too large after compression:",
            compressionError
          );

          alert(
            "Your wishlist storage is full. Please remove some large saved products and try again."
          );
        }
      }
    };

    saveWishlist();
  }, [wishlist]);

  const toggleWishlist = (product) => {
    setWishlist((prev) =>
      prev.some((item) => item.id === product.id)
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product]
    );
  };

  const isWishlisted = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };

  const removeFromWishlist = (productId) => {
    setWishlist((prev) =>
      prev.filter((item) => item.id !== productId)
    );
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        toggleWishlist,
        isWishlisted,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);

  if (!context) {
    throw new Error(
      "useWishlist must be used inside WishlistProvider"
    );
  }

  return context;
};
