import product from "../models/E-commerce.js";

const productShow = async () => {
    const result = await product.find();

    return result;
};

//Pagination
const productPagination = async (page, limit) => {
    const skip = (page - 1) * limit;
    const result = await product.find().skip(skip).limit(limit);
    return result;
};


//pagination with pages
const metadataProduct = async (page, limit) => {

    const skip = (page - 1) * limit; //skip = (1 - 1) * 10;  page - 1

    const totalProducts = await product.countDocuments(); // this use to count totalstudent, totalstudent= 100

    const result = await product.find().skip(skip).limit(limit); //student.find().skip(0).limit(10);

    return { totalProducts, products: result }; //totalStudents: 100, students:  student records 
};


//Search A product
const searchProduct = async (name) => {
    const result = await product.find({
        name: {
            $regex: name.trim().replace(/[.*+?^${}()|[\]\\]/g, "\\$&"),
            $options: "i"
        }
    });

    return result;
};


// Delete product
const productDelete = async (id) => {
    const result = await product.findByIdAndDelete(id);
    if (!result) {
        return `Student not found`;
    }

    return `Delete the ${id} Product`;
};


const productUpdate = async (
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
    isFeatured
) => {

    const result = await product.findByIdAndUpdate(
        id,
        {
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
        },
        {
            new: true,
            runValidators: true
        }
    );

    if (!result) {
        return "Product Id not found";
    }

    return result;
};


const productCreate = async (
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
    isFeatured) => {

    const newProduct = await product.create({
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
    });

    return newProduct;
};

// Get Category Wise Trending Products
const getTrendingProducts = async () => {

    const categories = [
        "Clothing",
        "Footwear",
        "Accessories",
        "Beauty",
        "Heels",
    ];

    const result = await Promise.all( //parallel execute in category

        categories.map(async (category) => {

            const trendingProduct = await product.findOne({
                category: category,
                isTrending: true,
                isActive: true
            }).sort({ createdAt: -1 });

            return trendingProduct;

        })

    );

    return result.filter(item => item !== null);

};


// Get All Trending Products with Pagination
const getAllTrendingProducts = async (page, limit) => {

    const skip = (page - 1) * limit;

    const result = await product.find({
        isTrending: true,
        isActive: true
    })
        .sort({ trendingRank: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit);

    const totalProducts = await product.countDocuments({
        isTrending: true,
        isActive: true
    });

    return { products: result, totalProducts, totalPages: Math.ceil(totalProducts / limit), currentPage: page };
};

// Get Category Wise New Arrival Products
const getNewArrivalProducts = async () => {

    const categories = [
        "Clothing",
        "Footwear",
        "Accessories",
        "Beauty",
        "Heels",
    ];

    const result = await Promise.all(

        categories.map(async (category) => {

            const newArrivalProduct = await product.findOne({
                category: category,
                isNewArrival: true,
                isActive: true
            }).sort({ createdAt: -1 });

            return newArrivalProduct;

        })

    );

    return result.filter(item => item !== null).slice(0, 4);

};

// Get All New Arrival Products with Pagination
const getAllNewArrivalProducts = async (page, limit) => {

    const skip = (page - 1) * limit;

    const result = await product.find({
        isNewArrival: true,
        isActive: true
    })
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

    const totalProducts = await product.countDocuments({
        isNewArrival: true,
        isActive: true
    });

    return {
        products: result,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        currentPage: page
    };

};


// Get Products By Category and Subcategory
const getProductsData = async (category, subcategory) => {

    const filter = {
        category: category,
        isActive: true
    };

    if (subcategory && subcategory !== "all") {

        const slugMap = {
            "sharara-gharara": "Sharara & Gharara",
            "lehengas-ghagras": "Lehengas & Ghagras",
            "a-line-dresses": "A-Line Dresses",
            "off-shoulder-dresses": "Off-Shoulder Dresses",
            "Hair Care": "haircare",
        };

        const formattedSubcategory = slugMap[subcategory] ||
            subcategory
                .split("-")
                .map(word => word.charAt(0).toUpperCase() + word.slice(1))
                .join(" ");

        filter.subcategory = formattedSubcategory;
    }

    const products = await product.find(filter);

    return products;
};

// Get Clothing Products
const getClothingData = async (subcategory) => {

    return await getProductsData("Clothing", subcategory);

};


// Get Beauty Products
const getBeautyData = async (subcategory) => {

    return await getProductsData("Beauty", subcategory);

};


// Get Accessories Products
const getAccessoriesData = async (subcategory) => {

    return await getProductsData("Accessories", subcategory);

};


// Get Heels Products
const getHeelsData = async (subcategory) => {

    return await getProductsData("Heels", subcategory);

};

// Get Indian Wear Products
const getIndianWearData = async (subcategory) => {

    return await getProductsData("Indian Wear", subcategory);

};

// Get Western Wear Products
const getWesternWearData = async (subcategory) => {

    return await getProductsData("Western Wear", subcategory);

};

// Get Bags Products
const getBagsData = async (subcategory) => {

    return await getProductsData("Bags", subcategory);

};

// Get Footwear Products
const getFootwearData = async (subcategory) => {

    return await getProductsData("Footwear", subcategory);

};

// Get Trending Products By Category
const getTrendingByCategory = async (category, page, limit) => {

    const skip = (page - 1) * limit;

    const filter = {
        category: category,
        isTrending: true,
        isActive: true
    };

    const result = await product.find(filter)
        .sort({ trendingRank: 1, createdAt: -1 })
        .skip(skip)
        .limit(limit);

    const totalProducts = await product.countDocuments(filter);

    return {
        products: result,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        currentPage: page
    };

};

// Get New Arrivals Products By Category
const getNewArrivalsByCategory = async (category, page, limit) => {

    const skip = (page - 1) * limit;

    const filter = {
        category: category,
        isNewArrival: true,
        isActive: true
    };

    const result = await product.find(filter)
        .sort({ _id: -1 })
        .skip(skip)
        .limit(limit);

    const totalProducts = await product.countDocuments(filter);

    return {
        products: result,
        totalProducts,
        totalPages: Math.ceil(totalProducts / limit),
        currentPage: page
    };

};

export { productShow, productPagination, metadataProduct, searchProduct, productDelete, productCreate, productUpdate, getTrendingProducts, getNewArrivalProducts, getClothingData, getBeautyData, getAccessoriesData, getHeelsData, getAllTrendingProducts, getAllNewArrivalProducts, getTrendingByCategory, getNewArrivalsByCategory, getIndianWearData, getWesternWearData, getBagsData, getFootwearData  };
