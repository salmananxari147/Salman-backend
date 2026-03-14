const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Category = require('./models/Category');
const Order = require('./models/Order');
const Product = require('./models/Product');
const User = require('./models/User');

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

const importData = async () => {
    try {
        await connectDB();

        await Order.deleteMany();
        await Product.deleteMany();
        await Category.deleteMany();
        await User.deleteMany();

        const createdUsers = await User.create([
            {
                name: 'Admin User',
                email: 'admin@elegance.com',
                password: 'password123',
                role: 'admin'
            },
            {
                name: 'Test Customer',
                email: 'user@example.com',
                password: 'password123',
                role: 'user'
            }
        ]);

        const adminUserId = createdUsers[0]._id;

        const createdCategories = await Category.create([
            { name: 'Unstitched', description: 'Premium unstitched fabrics', image: '/uploads/cat1.jpg' },
            { name: 'Prêt', description: 'Ready to wear collection', image: '/uploads/cat2.jpg' },
            { name: 'Luxury Options', description: 'Luxury formal wear', image: '/uploads/cat3.jpg' }
        ]);

        await Product.create([
            {
                name: 'Crimson Velvet Ensemble',
                description: 'Exquisite deep crimson velvet fabric with intricate zari embroidery. Perfect for winter weddings and formal gatherings.',
                fabricDetails: 'Pure Micro Velvet 9000 with Zari and Sequin work.',
                basePricePerGaz: 3500,
                images: ['https://images.unsplash.com/photo-1627384113743-6bd5a479fffd?q=80&w=2670&auto=format&fit=crop'],
                category: createdCategories[0]._id, // Unstitched
                inStock: true,
                isFeatured: true
            },
            {
                name: 'Midnight Blue Silk',
                description: 'A luxurious midnight blue raw silk fabric with subtle stonework and self-embroidery.',
                fabricDetails: '80g Pure Raw Silk.',
                basePricePerGaz: 2800,
                images: ['https://images.unsplash.com/photo-1595777457583-95e059f581ce?q=80&w=2670&auto=format&fit=crop'],
                category: createdCategories[0]._id, // Unstitched
                inStock: true,
                isFeatured: true
            },
            {
                name: 'Pastel Garden Organza',
                description: 'Light and breezy organza fabric in soft pastel floral prints with a delicate border.',
                fabricDetails: 'Pure Organza with digital print and embroidered borders.',
                basePricePerGaz: 1950,
                images: ['https://images.unsplash.com/photo-1610419355150-13f88f000302?q=80&w=2670&auto=format&fit=crop'],
                category: createdCategories[0]._id, // Unstitched
                inStock: true,
                isFeatured: false
            },
            {
                name: 'Stitched Emerald Elegance',
                description: 'A fully stitched emerald green outfit with contemporary cuts and elegant detailing.',
                fabricDetails: 'Stitched Chiffon with Malai crepe lining.',
                basePricePerGaz: 9500, // For pret, base price might just be the full item price (Gaz = 1)
                images: ['https://images.unsplash.com/photo-1613061527119-568ef968da0e?q=80&w=2670&auto=format&fit=crop'],
                category: createdCategories[1]._id, // Pret
                inStock: true,
                isFeatured: true
            }
        ]);

        console.log('Data Imported!');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

importData();
