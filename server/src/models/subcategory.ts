// models/subcategory.ts
import { Model, DataTypes, Sequelize, Optional } from "sequelize";

interface SubcategoryAttributes {
  id: number;
  name: string;
  description: string;
  category_id: number;
  createdAt?: Date;
  updatedAt?: Date;
}

type SubcategoryCreationAttributes = Optional<
  SubcategoryAttributes,
  "id" | "createdAt" | "updatedAt"
>;

module.exports = (sequelize: Sequelize) => {
  class Subcategory extends Model<SubcategoryAttributes, SubcategoryCreationAttributes>
    implements SubcategoryAttributes {
    public id!: number;
    public name!: string;
    public description!: string;
    public category_id!: number;
    public readonly createdAt!: Date;
    public readonly updatedAt!: Date;

    static associate(models: any) {
      // Associate subcategory with category (many-to-one)
      this.belongsTo(models.Category, {
        foreignKey: "category_id",
        as: "category",
        onDelete: "CASCADE",
      });
    }
  }

  Subcategory.init(
    {
      id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
      },
      name: { type: DataTypes.STRING, allowNull: false },
      description: { type: DataTypes.STRING, allowNull: false },
      category_id: { type: DataTypes.INTEGER, allowNull: false },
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
      modelName: "Subcategory",
      tableName: "Subcategories",
      timestamps: true,
    }
  );

  return Subcategory;
};
