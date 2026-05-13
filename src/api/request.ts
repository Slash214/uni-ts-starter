/**
 * 基于 `uni.request` 的轻量封装，业务接口请在 `api/modules/` 下按域拆分。
 */
export function request<T = unknown>(
  options: UniApp.RequestOptions
): Promise<T> {
  return new Promise((resolve, reject) => {
    uni.request({
      ...options,
      success: (res) => {
        const ok =
          typeof res.statusCode === "number" &&
          res.statusCode >= 200 &&
          res.statusCode < 300;
        if (ok) {
          resolve(res.data as T);
        } else {
          reject(new Error(`HTTP ${res.statusCode ?? "unknown"}`));
        }
      },
      fail: (err) => reject(err),
    });
  });
}
