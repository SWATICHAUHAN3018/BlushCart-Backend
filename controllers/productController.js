import { productShow, productPagination, metadataProduct, searchProduct, productDelete, productCreate, productUpdate, getTrendingProducts, getNewArrivalProducts, getClothingData, getBeautyData, getAccessoriesData, getHeelsData, getAllTrendingProducts, getAllNewArrivalProducts,  getTrendingByCategory as getTrendingByCategoryData, getNewArrivalsByCategory as getNewArrivalsByCategoryData, getIndianWearData, getWesternWearData, getBagsData,  getFootwearData } from "../utils/productDetails.js";

export const productGet = async (req, res) => {
    try {
        const result = await productShow();
        console.log(`Show THe Product List: ${result}`);

        res.status(201).json({ success: true, msg: "Shoe the list of Product", data: result });

    } catch (error) {
        console.log(`this error is: ${error}`);
        res.status(400).json({ success: false, msg: "Something went wrong", error: error.message });
    }
};

export const paginationProduct = async (req, res) => {
    try {
        const page = Number(req.query.page) || 1; //Number use because is query store in string and re.query.page is not defined value so use it 1
        const limit = Number(req.query.limit) || 10; //Number use because is query store in string and re.query.Limit is not defined value so use it 10 
        const result = await productPagination(page, limit);
        console.log(`This is product page and limit data ${result}`);

        res.status(201).json({ success: true, message: "This data is page and limit data", data: result });
    } catch (error) {
        console.log(`this error is ${error}.`)
        res.status(400).json({ success: false, message: "Something went wrong", error: error.message });
    }
};


export const productMetaData = async (req, res) => {
    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const result = await metadataProduct(page, limit);
        console.log(`This data to separate in pages ${result}`);

        const totalProducts = result.totalProducts;

        const totalPages = Math.ceil(totalProducts / limit);

        const hasNextPage = page < totalPages;

        const hasPreviousPage = page > 1;

        res.status(200).json({
            success: true, msg: "Product fetched successfully",
            totalProducts,
            currentPage: page,
            limit,
            totalPages,

            hasNextPage,
            hasPreviousPage,

            data: result.products
        });

    } catch (error) {
        console.log(`this error is ${error}.`)
        res.status(500).json({ success: false, msg: "Something went wrong", error: error.message });

    }
};

export const productSearch = async (req, res) => {
    try {
        const { name } = req.query;
        const result = await searchProduct(name);

        console.log(`Show the Search Product: ${result}`);

        res.status(200).json({ success: true, msg: "Search the product information", data: result })
    } catch (error) {
        console.log(`this error is ${error}.`);
        res.status(500).json({ success: false, msg: "Something went wrong", error: error.message });
    }
};

export const updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const {
            name,
            description,
            brand,
            category,
            price,
            discountPrice,
            images,
            stock,
            sizes,
            colors,
            material,
            specifications,
            isActive,
            isFeatured } = req.body;
        const result = await productUpdate(
            id,
            name,
            description,
            brand,
            category,
            price,
            discountPrice,
            images,
            stock,
            sizes,
            colors,
            material,
            specifications,
            isActive,
            isFeatured);

        if (result === "Product Id not found") {
            return res.status(404).json({ success: false, message: result });
        }

        console.log("Updated Product:", result);

        res.status(200).json({ success: true, message: "Product updated successfully", data: result });
    } catch (error) {
        console.log(`this error is ${error}.`)
        res.status(400).json({ success: false, message: "Something went wrong", error: error.message });
    }
};

export const deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const result = await productDelete(id);
        console.log(`Product delete from postman: ${result}`);

        res.status(201).json({ success: true, message: "This Product data delete", data: result });
    } catch (error) {
        console.log(`this error is ${error}.`)
        res.status(400).json({ success: false, message: "Something went wrong", error: error.message });
    }
};

export const CreateProduct = async (req, res) => {
    try {
        const {
            name,
            description,
            brand,
            category,
            price,
            discountPrice,
            images,
            stock,
            sizes,
            colors,
            material,
            specifications,
            isActive,
            isFeatured
        } = req.body;

        console.log("Received Product Data:", req.body);

        const result = await productCreate(
            name,
            description,
            brand,
            category,
            price,
            discountPrice,
            images,
            stock,
            sizes,
            colors,
            material,
            specifications,
            isActive,
            isFeatured
        );

        console.log("Saved Product:", result);

        res.status(201).json({ success: true, message: "Product created successfully", data: result });

    } catch (error) {
        console.log("Create Product Error:", error);

        res.status(500).json({ success: false, message: "Something went wrong", error: error.message });
    }
};

// Get All Clothing
export const getClothing = async (req, res) => {
    try {

        const result = await getClothingData();
        console.log(` Clothing Product: ${result}`);

        res.status(200).json({ success: true, message: "Clothing products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching latest products", error: error.message });
    }
};

// Get Clothing By Subcategory
export const getClothingBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getClothingData(subcategory);
        console.log(`SubCategory Product: ${result}`);

        res.status(200).json({ success: true, message: "SubCategory products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching latest products", error: error.message });
    }
};


// Get All Beauty
export const getBeauty = async (req, res) => {
    try {

        const result = await getBeautyData();

        console.log(`Beauty Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Beauty products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching beauty products",
            error: error.message
        });
    }
};


// Get Beauty By Subcategory
export const getBeautyBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getBeautyData(subcategory);

        console.log(`Beauty SubCategory Product: ${result}`);

        res.status(200).json({ success: true, message: "Beauty subcategory products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching beauty subcategory products", error: error.message });
    }
};

// Get All Accessories
export const getAccessories = async (req, res) => {
    try {

        const result = await getAccessoriesData();

        console.log(`Accessories Product: ${result}`);

        res.status(200).json({ success: true, message: "Accessories products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching accessories products", error: error.message });
    }
};


// Get Accessories By Subcategory
export const getAccessoriesBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getAccessoriesData(subcategory);

        console.log(`Accessories SubCategory Product: ${result}`);

        res.status(200).json({ success: true, message: "Accessories subcategory products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching accessories subcategory products", error: error.message });
    }
};

// Get All Heels
export const getHeels = async (req, res) => {
    try {
        const result = await getHeelsData();
        console.log(`Heels category products f Product: ${result}`);

        res.status(200).json({ success: true, message: "Heels products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({success: false, message: "Error fetching heels products", error: error.message });
    }
};


// Get Heels By Subcategory
export const getHeelsBySubcategory = async (req, res) => {
    try {
        const { subcategory } = req.params;

        const result = await getHeelsData(subcategory);
        console.log(`Heels subcategory products f: ${result}`);

        res.status(200).json({ success: true, message: "Heels subcategory products fetched successfully", data: result });

    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching heels subcategory products", error: error.message });
    }
};

// Get Trending Products
export const getTrending = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;
        const limit = Number(req.query.limit) || 10;

        const result = await getTrendingProducts(page, limit);

        res.status(200).json({
            success: true,
            message: "Trending products fetched successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching trending products",
            error: error.message
        });

    }
};

// Get All Trending Products
export const getAllTrending = async (req, res) => {

    try {

        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

        const result = await getAllTrendingProducts(page, limit);

        res.status(200).json({
            success: true,
            message: "All trending products fetched successfully",
            data: result.products,
            totalProducts: result.totalProducts,
            totalPages: result.totalPages,
            currentPage: result.currentPage
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching all trending products",
            error: error.message
        });

    }
};

// Get New Arrival Products
export const getNewArrival = async (req, res) => {

    try {

        const result = await getNewArrivalProducts();

        res.status(200).json({
            success: true,
            message: "New arrival products fetched successfully",
            data: result
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching new arrival products",
            error: error.message
        });

    }
};


// Get All New Arrival Products
export const getAllNewArrival = async (req, res) => {

    try {

        const page = Math.max(1, Number(req.query.page) || 1);
        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 10));

        const result = await getAllNewArrivalProducts(page, limit);

        res.status(200).json({
            success: true,
            message: "All new arrival products fetched successfully",
            data: result.products,
            totalProducts: result.totalProducts,
            totalPages: result.totalPages,
            currentPage: result.currentPage
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching all new arrival products",
            error: error.message
        });

    }
};

// Get Trending Products By Category
export const getTrendingByCategory = async (req, res) => {

    try {

        const { category } = req.params;

        const page = Math.max(1, Number(req.query.page) || 1);

        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 4));

        const result = await getTrendingByCategoryData(
            category,
            page,
            limit
        );

        res.status(200).json({
            success: true,
            message: "Category trending products fetched successfully",
            data: result.products,
            totalProducts: result.totalProducts,
            totalPages: result.totalPages,
            currentPage: result.currentPage
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching category trending products",
            error: error.message
        });

    }
};

// Get New Arrivals By Category
export const getNewArrivalsByCategory = async (req, res) => {

    try {

        const { category } = req.params;

        const page = Math.max(1, Number(req.query.page) || 1);

        const limit = Math.min(100, Math.max(1, Number(req.query.limit) || 4));

        const result = await getNewArrivalsByCategoryData(
            category,
            page,
            limit
        );

        res.status(200).json({
            success: true,
            message: "Category new arrivals fetched successfully",
            data: result.products,
            totalProducts: result.totalProducts,
            totalPages: result.totalPages,
            currentPage: result.currentPage
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: "Error fetching new arrivals",
            error: error.message
        });

    }

};


// Get All Indian Wear
export const getIndianWear = async (req, res) => {
    try {

        const result = await getIndianWearData();
        console.log(`Indian Wear Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Indian Wear products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Indian Wear products",
            error: error.message
        });
    }
};


// Get Indian Wear By Subcategory
export const getIndianWearBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getIndianWearData(subcategory);
        console.log(`Indian Wear SubCategory Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Indian Wear subcategory products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Indian Wear subcategory products",
            error: error.message
        });
    }
};

// Get All Western Wear
export const getWesternWear = async (req, res) => {
    try {

        const result = await getWesternWearData();
        console.log(`Western Wear Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Western Wear products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Western Wear products",
            error: error.message
        });
    }
};

// Get Western Wear By Subcategory
export const getWesternWearBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getWesternWearData(subcategory);
        console.log(`Western Wear SubCategory Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Western Wear subcategory products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Western Wear subcategory products",
            error: error.message
        });
    }
};

// Get All Bags
export const getBags = async (req, res) => {
    try {

        const result = await getBagsData();
        console.log(`Bags Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Bags products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Bags products",
            error: error.message
        });
    }
};

// Get Bags By Subcategory
export const getBagsBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getBagsData(subcategory);
        console.log(`Bags SubCategory Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Bags subcategory products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Bags subcategory products",
            error: error.message
        });
    }
};

// Get All Footwear
export const getFootwear = async (req, res) => {
    try {

        const result = await getFootwearData();
        console.log(`Footwear Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Footwear products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Footwear products",
            error: error.message
        });
    }
};


// Get Footwear By Subcategory
export const getFootwearBySubcategory = async (req, res) => {
    try {

        const { subcategory } = req.params;

        const result = await getFootwearData(subcategory);
        console.log(`Footwear SubCategory Product: ${result}`);

        res.status(200).json({
            success: true,
            message: "Footwear subcategory products fetched successfully",
            data: result
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: "Error fetching Footwear subcategory products",
            error: error.message
        });
    }
};