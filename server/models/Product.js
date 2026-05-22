import mongoose from 'mongoose';

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: {
      type: String,
      enum: ['fruit', 'vegetable', 'flower'],
      required: true,
    },
    description: { type: String },
    price: { type: Number, required: true },
    unit: {
      type: String,
      enum: ['kg', 'bunch', 'piece'],
      default: 'kg',
    },
    image: { type: String },
    isAvailable: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Product = mongoose.model('Product', productSchema);
export default Product;
