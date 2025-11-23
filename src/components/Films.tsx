import { useState, useCallback } from "react";

import { View } from "react-native";

import Form from "./Form";
import List from "./List";

import { styles } from "../utils/Css"

const possibleTypes = ["Film", "Series"];
const mockedFilms =
[
	{ type: "Film", name: "Inception", description: "A mind-bending thriller about dreams within dreams" },
	{ type: "Series", name: "Stranger Things", description: "A group of kids uncover supernatural mysteries in their small town" },
	{ type: "Film", name: "The Matrix", description: "A hacker discovers the true nature of reality and his role in the war against its controllers" },
	{ type: "Series", name: "Breaking Bad", description: "A high school chemistry teacher turned methamphetamine producer" },
	{ type: "Film", name: "Interstellar", description: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival" },
	{ type: "Series", name: "Game of Thrones", description: "Noble families vie for control of the Seven Kingdoms of Westeros" },
	{ type: "Film", name: "The Dark Knight", description: "Batman faces off against the Joker, a criminal mastermind who wants to plunge Gotham City into anarchy" },
	{ type: "Series", name: "The Mandalorian", description: "A lone bounty hunter in the outer reaches of the galaxy, far from the authority of the New Republic" },
	{ type: "Film", name: "Pulp Fiction", description: "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption" },
	{ type: "Series", name: "The Crown", description: "The reign of Queen Elizabeth II and the events that shaped the second half of the 20th century" }
];

function Films()
{
	const [films, setFilms] = useState(mockedFilms);

	const getEmojiByType = useCallback
	(
		(type) =>
		{
			switch (type)
			{
				case "Film": { return "🎬"; }
				case "Series": { return "📺"; }
				default: { return "Unknown type"; }
			}
		},
		[possibleTypes]
	);

	return (
		<View style={styles.filmsContainer}>
			<Form setter={setFilms} types={possibleTypes} getEmojiByType={getEmojiByType} />
			<List data={films} getEmojiByType={getEmojiByType} />
		</View>
	);
}

export default Films;