// models/orderItems.ts
import { Model, DataTypes, Sequelize, Optional } from "sequelize";

interface OrderItemsAttributes {
  id: number;
  order_id: number;
  product_id: number;
  quantity: number;
  price: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type OrderItemsCreationAttributes = Optional<OrderItemsAttributes, "id" | "createdAt" | "updatedAt">;

module.exports = (sequelize: Sequelize) => {
  class OrderItems extends Model<OrderItemsAttributes, OrderItemsCreationAttributes>
    implements OrderItemsAttributes {
    public id!: number;
    public order_id!: number;
    public product_id!: number;
    public quantity!: number;
    public price!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // Define associations here if needed
    }
  }

  OrderItems.init(
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      order_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      product_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      quantity: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
      price: {
        type: DataTypes.INTEGER,
        allowNull: false,
      },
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
      modelName: "OrderItems",
      tableName: "OrderItems",
      timestamps: true,
    }
  );

  return OrderItems;
};
