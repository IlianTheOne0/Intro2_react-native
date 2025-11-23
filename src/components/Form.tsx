import { useState } from "react";

import { View, Text, TextInput, TouchableOpacity, Alert } from "react-native";

import { styles } from "../utils/Css";

function Form({ setter, types, getEmojiByType })
{
	const [type, setType] = useState("");
	const [name, setName] = useState("");
	const [description, setDescription] = useState("");

	const submitHandler = () =>
	{
		if (type === "" || name === "" || description === "") { Alert.alert("Error", "Please fill in all fields"); return; }

		setter(previous => [...previous, { type, name, description }]);

		setName("");
		setDescription("");
	}

	return (
		<View style={styles.films_formContainer}>
			<View style={styles.films_form_typeContainer}>
				<Text style={styles.text}>Type:</Text>
				
				<View style={styles.films_form_type_buttonsContainer}>
					{
						types.map
						(
							(possibleType, index) =>
							(
								<TouchableOpacity
									style={[styles.films_form_type_button, (type === possibleType ? styles.films_form_type_buttonActive : null)]}
									key={index} onPress={() => setType(possibleType)}>
									<Text>{`${getEmojiByType(possibleType)} ${possibleType}`}</Text>
								</TouchableOpacity>
							)
						)
					}
				</View>
			</View>

			<View style={styles.films_inputContainer}>
				<Text style={styles.text}>Name:</Text>
				<TextInput style={styles.films_input_input} value={name} onChangeText={setName}/>
			</View>

			<View style={styles.films_inputContainer}>
				<Text style={styles.text}>Description:</Text>
				<TextInput style={styles.films_input_input} value={description} onChangeText={setDescription}/>
			</View>

			<TouchableOpacity onPress={submitHandler} style={styles.films_form_submitButton}>
				<Text>Add Film</Text>
			</TouchableOpacity>
		</View>
	)
}

export default Form;