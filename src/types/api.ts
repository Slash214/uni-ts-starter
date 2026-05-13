/** 与后端约定的通用响应壳（按实际接口改字段名） */
export interface ApiEnvelope<T = unknown> {
  code: number;
  message?: string;
  data: T;
}
