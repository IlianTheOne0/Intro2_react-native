import { Css } from "../../utils/Css";

import colors from "./ColorScheme";

Css.create
(
	{
		container:
		{
			width: '100%',
			height: '100%',

			justifyContent: 'center',
			alignItems: 'center',

			backgroundColor: colors.fonColor
		},
		text:
		{
			color: colors.textColor
		}
	}
);