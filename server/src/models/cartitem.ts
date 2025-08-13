import { Model, DataTypes, Sequelize, Optional } from 'sequelize';

interface CartItemAttributes {
  id: number;
  product_id: number;
  quantity: number;
  price: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type CartItemCreationAttributes = Optional<CartItemAttributes, 'id' | 'createdAt' | 'updatedAt'>;

module.exports = (sequelize: Sequelize) => {
  class CartItem extends Model<CartItemAttributes, CartItemCreationAttributes> implements CartItemAttributes {
    public id!: number;
    public product_id!: number;
    public quantity!: number;
    public price!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      CartItem.belongsTo(models.Product, { foreignKey: 'product_id', as: 'product' });
      CartItem.hasOne(models.Cart, { foreignKey: 'cartItem_id', as: 'cart' });
    }
  }

  CartItem.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      product_id: { type: DataTypes.INTEGER, allowNull: false },
      quantity: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 1 },
      price: { type: DataTypes.INTEGER, allowNull: false },
      createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    {
      sequelize,
      modelName: 'CartItem',
      tableName: 'CartItems',
      timestamps: true,
    }
  );

  return CartItem;
};
