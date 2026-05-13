import { computed, type Ref, ref, unref } from "vue";

/**
 * 示例 composable：展示「可复用逻辑」与响应式入参的写法。
 * @param name 字符串或 ref
 */
export function useGreeting(name: string | Ref<string> = "uni-app") {
  const nameRef = typeof name === "string" ? ref(name) : name;
  const greeting = computed(() => `Hello, ${unref(nameRef)}`);
  return { greeting, nameRef };
}
