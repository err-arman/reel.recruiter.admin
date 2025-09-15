export const getSelectInputData = (payload: any[]) => {
  const result: { label: string; value: string }[] = [];
  payload?.map((p) => result.push({ label: p?.name, value: p?._id }));
  return result;
};
