import { Model, DataTypes, Sequelize, Optional } from "sequelize";

interface SellerAttributes {
  id: number;
  seller_name: string;
  company_name: string;
  gst_number: string;
  total_pending_order: number;
  total_success_order: number;
  total_outstanding: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type SellerCreationAttributes = Optional<SellerAttributes, "id" | "createdAt" | "updatedAt">;

module.exports = (sequelize: Sequelize) => {
  class Seller extends Model<SellerAttributes, SellerCreationAttributes> implements SellerAttributes {
    public id!: number;
    public seller_name!: string;
    public company_name!: string;
    public gst_number!: string;
    public total_pending_order!: number;
    public total_success_order!: number;
    public total_outstanding!: number;

    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // Define associations here if needed
    }
  }

  Seller.init(
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      seller_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      company_name: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      gst_number: {
        type: DataTypes.STRING,
        allowNull: false,
      },
      total_pending_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      total_success_order: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
      },
      total_outstanding: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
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
      modelName: "Seller",
      tableName: "Sellers",
      timestamps: true,
    }
  );

  return Seller;
};
