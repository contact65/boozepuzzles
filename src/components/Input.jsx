import { useState } from "react";
import { Eye, EyeSlash } from "./Icons";

const Input = ({
	icon,
	label,
	type,
	eye,
	value,
	textarea,
	height,
	secondaryValue,
	required,
	options,
	error,
	...rest
}) => {
	const [inputType, setInputType] = useState(type);

	if (options?.length > 0)
		return (
			<>
				<div>
					{label && (
						<label className="form-label form--label">
							{label}{" "}
							{required == "true" && (
								<span style={{ color: "red" }}>*</span>
							)}
						</label>
					)}
					<div className="position-relative">
						{icon && <span className="input-left-icon">{icon}</span>}
						<select
							required
							className={`form-select form-control-2 ${
								error ? "is--invalid" : ""
							}`}
							{...rest}
							value={value}
						>
							{options?.map((item, i) => (
								<option key={i} value={item?.value}>
									{item?.name}
								</option>
							))}
						</select>
					</div>
					{error && <div className="form-error-text">{error}</div>}
				</div>
			</>
		);
	return (
		<div>
			{label && (
				<label className="form-label form--label">
					{label}{" "}
					{required == "true" && <span style={{ color: "red" }}>*</span>}
				</label>
			)}
			<div className="position-relative">
				{textarea ? (
					<textarea
						required
						className={`form-control form-control-2 pt-2 ${
							error ? "is--invalid" : ""
						} `}
						type={inputType ? inputType : "text"}
						{...rest}
						value={value}
						style={{ height: height ? height : "" }}
					></textarea>
				) : (
					<>
						<input
							required={required}
							className={`form-control form-control-2 ${
								type === "password" ? "password" : ""
							} ${error ? "is--invalid" : ""}`}
							type={inputType ? inputType : "text"}
							{...rest}
							value={value}
							style={{
								opacity: secondaryValue ? "0" : "",
								position: "relative",
								zIndex: "3",
							}}
						/>
						{secondaryValue && (
							<input
								className={`form-control form-control-2 ${
									type === "password" ? "password" : ""
								} ${error ? "is--invalid" : ""} `}
								style={{ position: "absolute", left: "0", top: "0" }}
								value={
									secondaryValue === "() -" ? "Phone" : secondaryValue
								}
							/>
						)}
					</>
				)}
				{icon && <span className="input-left-icon">{icon}</span>}
				{type === "password" &&
					(inputType === "password" ? (
						<span
							className="eye"
							onClick={() => {
								if (inputType === "password") {
									setInputType("text");
								} else {
									setInputType("password");
								}
							}}
						>
							<Eye />
						</span>
					) : (
						<span
							className="eye"
							onClick={() => {
								if (inputType === "password") {
									setInputType("text");
								} else {
									setInputType("password");
								}
							}}
						>
							<EyeSlash />
						</span>
					))}
			</div>
			{error && <div className="form-error-text">{error}</div>}
		</div>
	);
};

export default Input;
