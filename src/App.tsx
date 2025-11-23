import "./utils/TriggerStyles";

import { View } from "react-native";

import Films from "./components/Films";

import { styles } from "./utils/Css";

function App()
{
  return (
    <View style={styles.container}>
		<Films/>
    </View>
  );
}

export default App;