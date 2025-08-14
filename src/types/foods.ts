
export interface FoodsCategory {
  tag: string;
  name: string;
  foods: FoodItem[];
}

export interface FoodItem {
  id: number;
  name: string;
  like_ratio_desc: string;
  month_saled: number;
  unit: string;
  food_tag_list: string[][];
  price: number;
  picture: string;
  description: string;
  tag: string;
  count: number; // 可选属性，用于购物车中的数量
}

export interface FoodState {
  foodsList: FoodsCategory[];
  activeIndex: number;
  cartList: (FoodItem & { count: number })[];
}