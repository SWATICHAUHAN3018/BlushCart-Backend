import express from "express";
import { productGet, paginationProduct, productMetaData, productSearch, updateProduct, deleteProduct, CreateProduct, getTrending, getNewArrival, getAllNewArrival, getClothing, getClothingBySubcategory, getBeauty, getBeautyBySubcategory, getAccessories, getAccessoriesBySubcategory, getHeels, getHeelsBySubcategory, getAllTrending, getTrendingByCategory, getNewArrivalsByCategory, getIndianWear, getIndianWearBySubcategory, getWesternWear, getWesternWearBySubcategory, getBags, getBagsBySubcategory, getFootwear, getFootwearBySubcategory } from "../controllers/productController.js";

const router = express.Router();

router.get("/productGet", productGet);
router.get("/paginationProduct", paginationProduct);
router.get("/productMetaData", productMetaData );
router.get("/search", productSearch);
router.put("/updateProduct/:id", updateProduct);
router.delete("/deleteProduct/:id", deleteProduct);
router.post("/create", CreateProduct);
router.get("/trending", getTrending);
router.get("/get-trending", getAllTrending);
router.get("/newArrival", getNewArrival);
router.get("/allNewArrival", getAllNewArrival);
router.get("/Clothing", getClothing);
router.get("/clothing/:subcategory", getClothingBySubcategory);
router.get("/beauty", getBeauty);
router.get("/beauty/:subcategory", getBeautyBySubcategory);
// Accessories Routes
router.get("/accessories", getAccessories);
router.get("/accessories/:subcategory", getAccessoriesBySubcategory);
router.get("/heels", getHeels);
router.get("/heels/:subcategory", getHeelsBySubcategory);
router.get("/trending/:category", getTrendingByCategory);
// New Arrivals Routes
router.get("/new-arrivals/:category", getNewArrivalsByCategory );
router.get("/indian-wear", getIndianWear);
router.get("/indian-wear/:subcategory", getIndianWearBySubcategory);

router.get("/western-wear", getWesternWear);
router.get("/western-wear/:subcategory", getWesternWearBySubcategory);

router.get("/bags", getBags);
router.get("/bags/:subcategory", getBagsBySubcategory);

router.get("/footwear", getFootwear);
router.get("/footwear/:subcategory", getFootwearBySubcategory);

export default router;
