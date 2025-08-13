import { Model, DataTypes, Sequelize, Optional } from 'sequelize';

interface CartAttributes {
  id: number;
  user_id: number;
  cartItem_id: number;
  totalItems: number;
  totalPrice: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type CartCreationAttributes = Optional<CartAttributes, 'id' | 'createdAt' | 'updatedAt'>;

module.exports = (sequelize: Sequelize) => {
  class Cart extends Model<CartAttributes, CartCreationAttributes> implements CartAttributes {
    public id!: number;
    public user_id!: number;
    public cartItem_id!: number;
    public totalItems!: number;
    public totalPrice!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      Cart.belongsTo(models.User, { foreignKey: 'user_id', as: 'user' });
      Cart.belongsTo(models.CartItem, { foreignKey: 'cartItem_id', as: 'cartItem' });
    }
  }

  Cart.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true, allowNull: false },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      cartItem_id: { type: DataTypes.INTEGER, allowNull: false, unique: true },
      totalItems: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      totalPrice: { type: DataTypes.INTEGER, allowNull: false, defaultValue: 0 },
      createdAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
      updatedAt: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW },
    },
    {
      sequelize,
      modelName: 'Cart',
      tableName: 'Carts',
      timestamps: true,
    }
  );

  return Cart;
};
