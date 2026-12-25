import Wishlist from "../models/Wishlist.js";

// Fill the products (with category name) so the client can show product cards
const populateWishlist = (wishlist) =>
  wishlist.populate({
    path: "products",
    populate: { path: "category", select: "name" },
  });

const getOrCreateWishlist = async (userId) => {
  let wishlist = await Wishlist.findOne({ user: userId });
  if (!wishlist) wishlist = await Wishlist.create({ user: userId, products: [] });
  return wishlist;
};

// GET /api/wishlist
export const getWishlist = async (req, res) => {
  const wishlist = await getOrCreateWishlist(req.userId);
  await populateWishlist(wishlist);
  res.json({ success: true, wishlist });
};

// POST /api/wishlist/:productId  (add if missing, remove if already there)
export const toggleWishlist = async (req, res) => {
  const { productId } = req.params;
  const wishlist = await getOrCreateWishlist(req.userId);

  const index = wishlist.products.findIndex((id) => id.toString() === productId);
  let message;

  if (index > -1) {
    wishlist.products.splice(index, 1);
    message = "Removed from wishlist";
  } else {
    wishlist.products.push(productId);
    message = "Added to wishlist";
  }

  await wishlist.save();
  await populateWishlist(wishlist);

  res.json({ success: true, message, wishlist });
};