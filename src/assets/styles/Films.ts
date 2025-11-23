import { Css } from "../../utils/Css";

import colors from "./ColorScheme";

{
	Css.create
	(
		{
			filmsContainer:
			{
				width: "100%",

				justifyContent: "space-between",

				paddingVertical: 50,
				paddingHorizontal: 20
			}
		}
	);
}

{
	Css.create
	(
		{
			films_formContainer:
			{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",

				paddingHorizontal: 50,
				paddingVertical: 20,
				
				borderRadius: 20,
				
				boxShadow: colors.boxShadowColor,

				backgroundColor: colors.backgroundColor
			}
		}
	);

	Css.create
	(
		{
			films_form_typeContainer:
			{
				width: "100%",
				
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",

				marginBottom: 20
			},
			films_form_type_buttonsContainer:
			{
				width: "60%",

				flexDirection: "row",
				justifyContent: "center",
				gap: 10
			},
			films_form_type_button:
			{
				paddingHorizontal: 10,
				paddingVertical: 5,
				
				backgroundColor: colors.button.backgroundColor,

				border: `1px solid ${colors.button.borderColor}`,
				borderRadius: 10,
				boxShadow: colors.button.boxShadowColor
			},
			films_form_type_buttonActive:
			{
				backgroundColor: colors.button.active.backgroundColor,
				border: `2px solid ${colors.button.active.borderColor}`
			}
		}
	);

	Css.create
	(
		{
			films_inputContainer:
			{
				width: "100%",
				
				flexDirection: "row",
				justifyContent: "space-between",
				alignItems: "center",

				marginBottom: 15,
			},
			films_input_input:
			{
				width: "60%",

				paddingHorizontal: 10,
				paddingVertical: 5,

				backgroundColor: colors.input.backgroundColor,

				border: `1px solid ${colors.input.borderColor}`,
				borderRadius: 5
			}
		}
	);

	Css.create
	(
		{
			films_form_submitButton:
			{
				marginTop: 10,
				paddingHorizontal: 20,
				paddingVertical: 10,

				backgroundColor: colors.button.backgroundColor,

				border: `1px solid ${colors.button.borderColor}`,
				borderRadius: 10,
				
				boxShadow: colors.button.boxShadowColor
			}
		}
	);
}

{
	Css.create
	(
		{
			films_listContainer:
			{
				height: "60%",

				display: "flex",
				flexDirection: "column",
				alignItems: "center",

				paddingHorizontal: 30,
				paddingVertical: 20,
				
				backgroundColor: colors.backgroundColor,

				borderRadius: 20,
				
				boxShadow: colors.boxShadowColor,
			},
			films_list_amountText:
			{
				marginBottom: 15,

				fontSize: 16,
				fontWeight: "bold"
			},
			films_list_itemContainer_evenBackgroundColor:
			{
				backgroundColor: colors.list.eventItemBackgroundColor
			},
			films_list_itemContainer_oddBackgroundColor:
			{
				backgroundColor: colors.list.oddItemBackgroundColor
			},
			films_list_flatList:
			{
				width: "100%"
			},
			films_list_headerContainer:
			{
				flexDirection: "row",
				alignItems: "center",
				paddingVertical: 10,

				backgroundColor: colors.list.headerBackgroundColor,
				borderTopLeftRadius: 10,
				borderTopRightRadius: 10
			},
			films_list_headerText:
			{
				textAlign: "center",

				fontSize: 16,
				fontWeight: "bold"
			},
			films_list_itemContainer:
			{
				flexDirection: "row",
				alignItems: "center",

				paddingVertical: 10,
				borderBottomWidth: 1,
				
				borderBottomColor: colors.input.borderColor
			},
			films_list_itemContainerLastItem:
			{
				borderBottomWidth: 0,
				borderBottomLeftRadius: 10,
				borderBottomRightRadius: 10
			},
			films_list_itemText:
			{
				textAlign: "center",
				fontSize: 12
			},
			films_list_colName: 
			{
				width: "30%",
				paddingRight: 10
			},
			films_list_colDesc: 
			{
				width: "50%",
				paddingRight: 10
			},
			films_list_colType: 
			{
				width: "20%",
				textAlign: "center"
			}
		}
	);
}