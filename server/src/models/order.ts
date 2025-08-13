import { Model, DataTypes, Sequelize, Optional } from "sequelize";
import { OrderStatus } from "./orderStatusEnum";

interface OrderAttributes {
  id: number;
  user_id: number;
  total_price: number;
  status: OrderStatus;
  purchase_date: Date;
  address_id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type OrderCreationAttributes = Optional<
  OrderAttributes,
  "id" | "total_price" | "purchase_date" | "createdAt" | "updatedAt"
>;

module.exports = (sequelize: Sequelize) => {
  class Order
    extends Model<OrderAttributes, OrderCreationAttributes>
    implements OrderAttributes
  {
    public id!: number;
    public user_id!: number;
    public total_price!: number;
    public status!: OrderStatus;
    public purchase_date!: Date;
    public address_id!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      Order.belongsTo(models.User, { foreignKey: "user_id", as: "user" });
      Order.belongsTo(models.Address, {
        foreignKey: "address_id",
        as: "address",
      });
      //   Order.hasMany(models.OrderItem, { foreignKey: 'order_id', as: 'orderItems' });
      this.hasMany(models.OrderItems, {
        foreignKey: "order_id",
        as: "orderItems",
      });
    }
  }

  Order.init(
    {
      id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
      user_id: { type: DataTypes.INTEGER, allowNull: false },
      total_price: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      status: {
        type: DataTypes.ENUM("created", "running", "done", "failure"),
        allowNull: false,
        defaultValue: OrderStatus.CREATED,
      },
      purchase_date: {
        type: DataTypes.DATE,
        allowNull: false,
        defaultValue: DataTypes.NOW,
      },
      address_id: { type: DataTypes.INTEGER, allowNull: false },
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
      modelName: "Order",
      tableName: "Orders",
      timestamps: true,
    }
  );

  return Order;
};
