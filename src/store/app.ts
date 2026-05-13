import { defineStore } from "pinia";

/** 示例 Store：新模块请新增 `store/*.ts` 并在页面中按需 `import { useXxxStore } from '@/store/xxx'` */
export const useAppStore = defineStore("app", {
  state: () => ({
    tapCount: 0,
  }),
  actions: {
    increment() {
      this.tapCount += 1;
    },
  },
});
