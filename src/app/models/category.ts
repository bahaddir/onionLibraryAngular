export interface CategoryResponseModel {
  id: number;
  categoryName: string;
}

export interface CreateCategoryRequest {
  categoryName: string;
}

export interface UpdateCategoryRequest {
  id: number;
  categoryName: string;
}