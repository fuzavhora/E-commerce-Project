import { Model, DataTypes, Sequelize, Optional } from "sequelize";

interface ProductAttributes {
  id: number;
  name: string;
  description: string;
  images: string[]; // stored as ARRAY of strings
  price: number;
  quantity: number;
  isAvailable: boolean;
  sellerId: number;
  category_id: number;
  subcategory_id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type ProductCreationAttributes = Optional<ProductAttributes, "id" | "createdAt" | "updatedAt">;

module.exports = (sequelize: Sequelize) => {
  class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
    public id!: number;
    public name!: string;
    public description!: string;
    public images!: string[];
    public price!: number;
    public quantity!: number;
    public isAvailable!: boolean;
    public sellerId!: number;
    public category_id!: number;
    public subcategory_id!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      Product.belongsTo(models.Category, { foreignKey: 'category_id', as: 'category' });
      Product.belongsTo(models.Subcategory, { foreignKey: 'subcategory_id', as: 'subcategory' });
      Product.belongsTo(models.Seller, { foreignKey: 'sellerId', as: 'seller' });
    }
  }

  Product.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.TEXT, allowNull: true },
      images: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        allowNull: true,
        defaultValue: [],
      },
      price: { type: DataTypes.FLOAT, allowNull: false },
      quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      isAvailable: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: true },
      sellerId: { type: DataTypes.INTEGER, allowNull: false },
      category_id: { type: DataTypes.INTEGER, allowNull: false },
      subcategory_id: { type: DataTypes.INTEGER, allowNull: false },
      createdAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      updatedAt: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
    },
    {
      sequelize,
      modelName: "Product",
      tableName: "Products",
      timestamps: true,
    }
  );

  return Product;
};
