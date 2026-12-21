import { useState } from "react";
import ReactSelect from "react-select/creatable";

const CustomTypingSelect = ({
	label,
	data,
	value,
	setData,
	options,
	categories,
}) => {
	const [val, setVal] = useState(
		value ? { value: value, label: value } : null
	);

	return (
		<>
			<label className="form-label form--label">{label}</label>
			<ReactSelect
				value={val}
				onChange={(value) => {
					setData({ ...data, category: value.value });
					setVal(value);
				}}
				name="colors"
				options={options || categories}
				className="basic-multi-select"
				classNamePrefix="select"
			/>
		</>
	);
};

export default CustomTypingSelect;
