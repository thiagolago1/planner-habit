export const toISODate = (d = new Date()) => d.toISOString().slice(0, 10);

export const daysBefore = (n: number) => {
  const arr: string[] = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    arr.push(toISODate(d));
  }
  return arr;
};
