export const filterData = (inputValue: string, selectOptions: any[]) => {
	// console.log(selectOptions);
	return selectOptions.filter((i) =>
		i.label.toLowerCase().includes(inputValue.toLowerCase())
	);
};
