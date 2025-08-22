import { ModelAttributeColumnOptions } from "sequelize";

export interface MySqlColumnOptions extends ModelAttributeColumnOptions {
  after?: string;
  before?: string;
}
