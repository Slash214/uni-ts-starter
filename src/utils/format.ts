/** 占位：日期/金额等格式化集中放 `utils/` */
export function pad2(n: number): string {
  return n < 10 ? `0${n}` : String(n);
}
