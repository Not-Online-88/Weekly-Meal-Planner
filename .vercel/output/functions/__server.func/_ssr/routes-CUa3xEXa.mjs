import { i as __toESM } from "../_runtime.mjs";
import { K as require_react, b as require_jsx_runtime } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-CUa3xEXa.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var g = (name, grams, cat) => ({
	name,
	g: grams,
	oz: Math.round(grams / 28.3495 * 100) / 100,
	cat
});
var DAILY_KCAL = 2400;
var WEEKS = [
	{
		id: 1,
		theme: "Classic Staples",
		recipes: [
			{
				day: "Mon",
				title: "Herb-Seared Chicken with Zucchini, Mushrooms & Quinoa",
				steps: "Season 255–285 g (9–10 oz) chicken breast/thighs with 2 g (0.07 oz) Italian seasoning, garlic powder, salt, and pepper. Sear in 14 g (0.5 oz) olive oil over medium-high heat (5–6 mins/side to 165°F). Roast 200 g (7 oz) sliced zucchini and mushrooms at 425°F for 15 mins; serve with 275 g (9.7 oz) cooked quinoa.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Italian Seasoning", 2, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Black Pepper", 1, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Zucchini", 100, "produce"),
					g("Mushrooms", 100, "produce"),
					g("Quinoa", 275, "grain")
				]
			},
			{
				day: "Tue",
				title: "Lemon-Garlic Wild Salmon with Baby Spinach & Jasmine Rice",
				steps: "Season 255–285 g (9–10 oz) salmon fillet with salt, pepper, and garlic powder. Pan-sear skin-side down in 7 g (0.25 oz) olive oil (4 mins), flip, add 15 g (0.5 oz) lemon juice, and cook 2–3 mins more. Wilt 90 g (3.2 oz) raw baby spinach (yields ~270 g / 9.5 oz cooked) in remaining 7 g (0.25 oz) oil and minced garlic; serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Salt", 2, "spice"),
					g("Black Pepper", 1, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Lemon", 15, "produce"),
					g("Baby Spinach", 90, "produce"),
					g("Garlic", 5, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Wed",
				title: "Pan-Seared Lean Sirloin with Green Beans & Baby Potatoes",
				steps: "Roast 285 g (10 oz) halved baby potatoes at 425°F for 20 mins. Pat 255–285 g (9–10 oz) sirloin dry, salt generously, and sear in a hot skillet with 7 g (0.25 oz) oil (3–4 mins/side for medium-rare); rest 5 mins. Steam or sauté 185 g (6.5 oz) green beans with 7 g (0.25 oz) butter and garlic.",
				ingredients: [
					g("Baby Potatoes", 285, "produce"),
					g("Sirloin Steak", 270, "protein"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 7, "pantry"),
					g("Green Beans", 185, "produce"),
					g("Butter", 7, "pantry"),
					g("Garlic", 5, "produce")
				]
			},
			{
				day: "Thu",
				title: "Seasoned Ground Turkey with Bell Peppers, Onions & Pasta",
				steps: "Brown 255–285 g (9–10 oz) lean ground turkey in 14 g (0.5 oz) olive oil with 2 g (0.07 oz) cumin, 2 g (0.07 oz) smoked paprika, garlic powder, and salt (7–8 mins). Add 225 g (8 oz) sliced bell peppers and onions for the final 5 mins until tender; toss with 210 g (7.4 oz) cooked pasta or 290 g (10.2 oz) cooked brown rice.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Cumin", 2, "spice"),
					g("Smoked Paprika", 2, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce"),
					g("Pasta", 210, "grain")
				]
			},
			{
				day: "Fri",
				title: "Baked Rainbow Trout with Asparagus & Farro",
				steps: "Place 255–285 g (9–10 oz) trout fillet and 200 g (7 oz) trimmed asparagus on a foil-lined sheet pan; drizzle with 14 g (0.5 oz) olive oil, lemon slices, dill, and salt. Bake at 400°F for 12–14 mins until fish flakes easily; serve with 250 g (8.8 oz) cooked farro or 240 g (8.5 oz) rice.",
				ingredients: [
					g("Rainbow Trout", 270, "protein"),
					g("Asparagus", 200, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Lemon", 30, "produce"),
					g("Dill", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Farro", 250, "grain")
				]
			},
			{
				day: "Sat",
				title: "Garlic-Herb Pork Tenderloin with Brussels Sprouts & White Rice",
				steps: "Rub 255–285 g (9–10 oz) pork tenderloin medallions with rosemary, garlic powder, salt, and pepper. Sear in 14 g (0.5 oz) olive oil over medium-high heat (3–4 mins/side to 145°F). Roast 235 g (8.3 oz) halved Brussels sprouts at 425°F for 18 mins; serve with 240 g (8.5 oz) cooked white rice.",
				ingredients: [
					g("Pork Tenderloin", 270, "protein"),
					g("Rosemary", 1, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Black Pepper", 1, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Brussels Sprouts", 235, "produce"),
					g("White Rice", 240, "grain")
				]
			}
		]
	},
	{
		id: 2,
		theme: "Mediterranean Sheet-Pan",
		recipes: [
			{
				day: "Mon",
				title: "Lemon-Herb Chicken Thighs with Asparagus, Cherry Tomatoes & Orzo",
				steps: "Toss 255–285 g (9–10 oz) chicken thighs, 120 g (4.2 oz) trimmed asparagus, and 110 g (3.9 oz) cherry tomatoes on a sheet pan with 14 g (0.5 oz) olive oil, 15 g (0.5 oz) lemon juice, oregano, and salt. Roast at 425°F for 18–20 mins; serve over 210 g (7.4 oz) cooked orzo.",
				ingredients: [
					g("Chicken Thighs", 270, "protein"),
					g("Asparagus", 120, "produce"),
					g("Cherry Tomatoes", 110, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Lemon", 15, "produce"),
					g("Oregano", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Orzo", 210, "grain")
				]
			},
			{
				day: "Tue",
				title: "Baked Cod with Garlic, Capers, Swiss Chard & Couscous",
				steps: "Top 255–285 g (9–10 oz) cod fillet with 14 g (0.5 oz) olive oil, 9 g (0.3 oz) capers, minced garlic, 15 g (0.5 oz) lemon juice, and salt; bake at 400°F for 12–15 mins. Sauté 260 g (9.2 oz) Swiss chard in pan drippings for 4 mins; serve with 235 g (8.3 oz) cooked couscous or 275 g (9.7 oz) quinoa.",
				ingredients: [
					g("Cod Fillet", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Capers", 9, "pantry"),
					g("Garlic", 5, "produce"),
					g("Lemon", 15, "produce"),
					g("Salt", 2, "spice"),
					g("Swiss Chard", 260, "produce"),
					g("Couscous", 235, "grain")
				]
			},
			{
				day: "Wed",
				title: "Lean Beef Meatballs with Zucchini, Marinara & Whole-Wheat Spaghetti",
				steps: "Mix 255–285 g (9–10 oz) 93% lean ground beef with 7 g (0.25 oz) breadcrumbs, garlic powder, Italian herbs, and salt; form 5–6 meatballs. Bake at 400°F for 15 mins alongside 270 g (9.5 oz) zucchini spears tossed in 14 g (0.5 oz) olive oil; serve over 210 g (7.4 oz) cooked whole-wheat spaghetti and 125 g (4.4 oz) marinara.",
				ingredients: [
					g("Ground Beef", 270, "protein"),
					g("Breadcrumbs", 7, "pantry"),
					g("Garlic Powder", 1, "spice"),
					g("Italian Seasoning", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Zucchini", 270, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Whole-Wheat Spaghetti", 210, "grain"),
					g("Marinara Sauce", 125, "pantry")
				]
			},
			{
				day: "Thu",
				title: "Turkey Burgers with Avocado, Green Beans & Sweet Potato Wedges",
				steps: "Roast 285 g (10 oz) sweet potato wedges at 425°F for 22 mins. Form 255–285 g (9–10 oz) ground turkey into 2 patties seasoned with onion powder and salt; pan-sear in 14 g (0.5 oz) olive oil (4–5 mins/side). Top with 35–40 g (1.3 oz) sliced avocado and serve with 185 g (6.5 oz) steamed green beans.",
				ingredients: [
					g("Sweet Potatoes", 285, "produce"),
					g("Ground Turkey", 270, "protein"),
					g("Onion Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Avocado", 38, "produce"),
					g("Green Beans", 185, "produce")
				]
			},
			{
				day: "Fri",
				title: "Dijon-Dill Wild Salmon with Broccoli, Cauliflower & Jasmine Rice",
				steps: "Brush 255–285 g (9–10 oz) salmon with 5 g (0.2 oz) Dijon mustard, 5 g (0.17 oz) olive oil, dried dill, and salt. Bake at 400°F for 12–14 mins alongside 230 g (8.1 oz) broccoli and cauliflower florets tossed in remaining 9 g (0.33 oz) oil; serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Dijon Mustard", 5, "pantry"),
					g("Olive Oil", 14, "pantry"),
					g("Dill", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Broccoli", 115, "produce"),
					g("Cauliflower", 115, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Sat",
				title: "Rosemary Pork with Kale & Smashed Red Potatoes",
				steps: "Boil 285 g (10 oz) baby red potatoes until fork-tender (12 mins), smash flat on a baking sheet, drizzle with 7 g (0.25 oz) olive oil and salt, and broil 4 mins until crispy. Pan-sear 255–285 g (9–10 oz) pork tenderloin medallions in 7 g (0.25 oz) oil with garlic and rosemary; sauté 195 g (6.9 oz) kale with balsamic vinegar.",
				ingredients: [
					g("Baby Red Potatoes", 285, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Salt", 2, "spice"),
					g("Pork Tenderloin", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Rosemary", 1, "spice"),
					g("Kale", 195, "produce"),
					g("Balsamic Vinegar", 10, "pantry")
				]
			}
		]
	},
	{
		id: 3,
		theme: "Asian-Inspired Stir-Fry",
		recipes: [
			{
				day: "Mon",
				title: "Ginger-Garlic Chicken Stir-Fry with Baby Bok Choy, Snow Peas & Jasmine Rice",
				steps: "Slice 255–285 g (9–10 oz) chicken breast into thin strips; stir-fry in 14 g (0.5 oz) sesame/olive oil with minced ginger and garlic (5 mins). Add 200 g (7 oz) halved baby bok choy and snow peas for 3 mins, then splash with 16 g (0.55 oz) tamari/soy sauce; serve over 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Sesame Oil", 14, "pantry"),
					g("Ginger", 8, "produce"),
					g("Garlic", 5, "produce"),
					g("Baby Bok Choy", 100, "produce"),
					g("Snow Peas", 100, "produce"),
					g("Soy Sauce", 16, "pantry"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Tue",
				title: "Miso-Glazed Wild Salmon with Broccoli, Edamame & Sushi Rice",
				steps: "Whisk 17 g (0.6 oz) white miso paste, 7 g (0.25 oz) honey, 5 g (0.18 oz) soy sauce, and 4.5 g (0.16 oz) sesame oil; brush over 255–285 g (9–10 oz) salmon. Broil or bake at 400°F for 12 mins. Steam 230 g (8.1 oz) broccoli and shelled edamame (5 mins); serve with 265 g (9.3 oz) cooked sushi or brown rice.",
				ingredients: [
					g("White Miso Paste", 17, "pantry"),
					g("Honey", 7, "pantry"),
					g("Soy Sauce", 5, "pantry"),
					g("Sesame Oil", 5, "pantry"),
					g("Salmon Fillet", 270, "protein"),
					g("Broccoli", 115, "produce"),
					g("Edamame", 115, "produce"),
					g("Sushi Rice", 265, "grain")
				]
			},
			{
				day: "Wed",
				title: "Black Pepper Flank Steak with Bell Peppers, Onions & Soba Noodles",
				steps: "Slice 255–285 g (9–10 oz) flank steak thinly against the grain. Sear on high heat in 14 g (0.5 oz) oil with 225 g (8 oz) sliced bell peppers and onions (4 mins); toss with 16 g (0.55 oz) soy sauce, 1 g (0.04 oz) black pepper, and 1.5 g (0.05 oz) cornstarch slurry. Serve over 260 g (9.2 oz) cooked soba or rice noodles.",
				ingredients: [
					g("Flank Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce"),
					g("Soy Sauce", 16, "pantry"),
					g("Black Pepper", 1, "spice"),
					g("Cornstarch", 2, "pantry"),
					g("Soba Noodles", 260, "grain")
				]
			},
			{
				day: "Thu",
				title: "Thai Basil Ground Chicken with Green Beans, Carrots & Jasmine Rice",
				steps: "Brown 255–285 g (9–10 oz) ground chicken in 14 g (0.5 oz) oil with garlic and chili flakes (6 mins). Stir in 16 g (0.55 oz) soy sauce, 6 g (0.2 oz) fish sauce, 15 g (0.5 oz) lime juice, and fresh basil; serve over 240 g (8.5 oz) cooked jasmine rice with 200 g (7 oz) sautéed green beans and shredded carrots.",
				ingredients: [
					g("Ground Chicken", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Garlic", 5, "produce"),
					g("Chili Flakes", 1, "spice"),
					g("Soy Sauce", 16, "pantry"),
					g("Fish Sauce", 6, "pantry"),
					g("Lime", 15, "produce"),
					g("Fresh Basil", 10, "produce"),
					g("Jasmine Rice", 240, "grain"),
					g("Green Beans", 100, "produce"),
					g("Carrots", 100, "produce")
				]
			},
			{
				day: "Fri",
				title: "Garlic-Butter Shrimp with Napa Cabbage, Mushrooms & Rice Noodles",
				steps: "Sear 255–285 g (9–10 oz) peeled shrimp/scallops in 14 g (0.5 oz) butter and minced garlic (2 mins/side). Toss 180 g (6.3 oz) shredded Napa cabbage and sliced mushrooms in the same pan for 3 mins with a splash of soy sauce; serve with 260 g (9.2 oz) cooked rice noodles.",
				ingredients: [
					g("Shrimp", 270, "protein"),
					g("Butter", 14, "pantry"),
					g("Garlic", 5, "produce"),
					g("Napa Cabbage", 90, "produce"),
					g("Mushrooms", 90, "produce"),
					g("Soy Sauce", 10, "pantry"),
					g("Rice Noodles", 260, "grain")
				]
			},
			{
				day: "Sat",
				title: "Bison Burger Bowl with Potatoes, Brussels Sprouts & Pickled Ginger",
				steps: "Air-fry 285 g (10 oz) cubed potatoes (15 mins at 400°F) and roast 235 g (8.3 oz) Brussels sprouts. Pan-sear 255–285 g (9–10 oz) lean bison/beef patty seasoned with garlic and salt, slice over potatoes, and top with 30 g (1 oz) pickled ginger and a drizzle of sesame oil.",
				ingredients: [
					g("Potatoes", 285, "produce"),
					g("Brussels Sprouts", 235, "produce"),
					g("Ground Bison", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Pickled Ginger", 30, "pantry"),
					g("Sesame Oil", 5, "pantry")
				]
			}
		]
	},
	{
		id: 4,
		theme: "Bold Spices & Comfort",
		recipes: [
			{
				day: "Mon",
				title: "Cumin-Paprika Chicken with Peppers, Onions, Black Beans & Rice",
				steps: "Rub 255–285 g (9–10 oz) chicken breast with 2 g (0.07 oz) cumin, 2 g (0.07 oz) smoked paprika, garlic powder, and salt; sear in 14 g (0.5 oz) olive oil (5 mins/side). Roast 225 g (8 oz) sliced peppers/onions; serve with 240 g (8.5 oz) cooked rice mixed with 85 g (3 oz) rinsed black beans and lime juice.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Cumin", 2, "spice"),
					g("Smoked Paprika", 2, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce"),
					g("White Rice", 240, "grain"),
					g("Black Beans", 85, "pantry"),
					g("Lime", 15, "produce")
				]
			},
			{
				day: "Tue",
				title: "Blackened Cajun Salmon with Yukon Gold Potatoes & Collard Greens",
				steps: "Coat 255–285 g (9–10 oz) salmon in Cajun seasoning and salt; sear in a hot skillet with 7 g (0.25 oz) oil (3–4 mins/side). Roast 285 g (10 oz) cubed Yukon gold potatoes in remaining 7 g (0.25 oz) oil; sauté 280 g (9.9 oz) collard greens or spinach with garlic.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Cajun Seasoning", 3, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Yukon Gold Potatoes", 285, "produce"),
					g("Collard Greens", 280, "produce"),
					g("Garlic", 5, "produce")
				]
			},
			{
				day: "Wed",
				title: "Sirloin Steak Fajitas with Zucchini, Bell Peppers, Onions & Tortillas",
				steps: "Slice 255–285 g (9–10 oz) sirloin and 250 g (8.8 oz) zucchini, bell peppers, and onions into strips. Sear on high heat in 14 g (0.5 oz) olive oil with chili powder, cumin, and salt (5–6 mins); serve in 3–4 warm corn/flour tortillas (~110–130 g / 4–4.5 oz total).",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Zucchini", 90, "produce"),
					g("Bell Peppers", 90, "produce"),
					g("Onions", 70, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Chili Powder", 2, "spice"),
					g("Cumin", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Tortillas", 120, "grain")
				]
			},
			{
				day: "Thu",
				title: "Chili-Lime Turkey with White Beans, Baby Spinach & Quinoa",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 14 g (0.5 oz) olive oil with chili powder, cumin, and garlic (6 mins). Stir in 90 g (3.2 oz) canned cannellini beans, 15 g (0.5 oz) lime juice, and 60 g (2.1 oz) baby spinach until wilted; serve over 275 g (9.7 oz) cooked quinoa or 290 g (10.2 oz) brown rice.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Chili Powder", 2, "spice"),
					g("Cumin", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Cannellini Beans", 90, "pantry"),
					g("Lime", 15, "produce"),
					g("Baby Spinach", 60, "produce"),
					g("Quinoa", 275, "grain")
				]
			},
			{
				day: "Fri",
				title: "Baked Halibut with Pico de Gallo, Asparagus & Jasmine Rice",
				steps: "Season 255–285 g (9–10 oz) halibut/mahi-mahi with cumin, olive oil, and salt; bake at 400°F for 12 mins alongside 200 g (7 oz) trimmed asparagus. Top fish with 120 g (4.2 oz) fresh pico de gallo/salsa and serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Halibut", 270, "protein"),
					g("Cumin", 2, "spice"),
					g("Olive Oil", 10, "pantry"),
					g("Salt", 2, "spice"),
					g("Asparagus", 200, "produce"),
					g("Pico de Gallo", 120, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Sat",
				title: "Grilled Tri-Tip with Carrots, Green Beans & Pasta",
				steps: "Season 255–285 g (9–10 oz) steak or lamb chops with rosemary, garlic, and salt; grill or pan-sear in 14 g (0.5 oz) olive oil (4 mins/side). Roast 210 g (7.4 oz) carrot coins and green beans; serve with 210 g (7.4 oz) cooked pasta or 315 g (11.1 oz) mashed potatoes.",
				ingredients: [
					g("Tri-Tip Steak", 270, "protein"),
					g("Rosemary", 1, "spice"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Carrots", 105, "produce"),
					g("Green Beans", 105, "produce"),
					g("Pasta", 210, "grain")
				]
			}
		]
	},
	{
		id: 5,
		theme: "New England Coastal & Comfort",
		recipes: [
			{
				day: "Mon",
				title: "Maple-Mustard Chicken with Butternut Squash & Farro",
				steps: "Whisk 15 g (0.5 oz) Dijon mustard, 7 g (0.25 oz) maple syrup, and 7 g (0.25 oz) olive oil; brush on 255–285 g (9–10 oz) chicken breast and bake at 400°F for 18–20 mins alongside 300 g (10.6 oz) cubed butternut/delicata squash tossed in remaining 7 g (0.25 oz) oil. Serve with 250 g (8.8 oz) cooked farro.",
				ingredients: [
					g("Dijon Mustard", 15, "pantry"),
					g("Maple Syrup", 7, "pantry"),
					g("Olive Oil", 14, "pantry"),
					g("Chicken Breast", 270, "protein"),
					g("Butternut Squash", 300, "produce"),
					g("Farro", 250, "grain")
				]
			},
			{
				day: "Tue",
				title: "Baked Lemon-Panko Haddock with Baby Red Potatoes & Green Beans",
				steps: "Top 255–285 g (9–10 oz) haddock fillet with 14 g (0.5 oz) melted butter, lemon juice, salt, and 15 g (0.5 oz) panko breadcrumbs; bake at 400°F for 14 mins alongside 285 g (10 oz) roasted baby red potatoes and 185 g (6.5 oz) steamed green beans.",
				ingredients: [
					g("Haddock Fillet", 270, "protein"),
					g("Butter", 14, "pantry"),
					g("Lemon", 15, "produce"),
					g("Salt", 2, "spice"),
					g("Panko Breadcrumbs", 15, "pantry"),
					g("Baby Red Potatoes", 285, "produce"),
					g("Green Beans", 185, "produce")
				]
			},
			{
				day: "Wed",
				title: "Lean Roast Beef with Mashed Yukon Gold Potatoes & Carrots",
				steps: "Boil 285 g (10 oz) peeled Yukon gold potatoes (15 mins) and mash with 14 g (0.5 oz) butter, 30 g (1 oz) milk, and salt. Warm 200–225 g (7–8 oz) sliced roast beef in a splash of beef broth; serve with 230 g (8.1 oz) roasted carrot coins.",
				ingredients: [
					g("Yukon Gold Potatoes", 285, "produce"),
					g("Butter", 14, "pantry"),
					g("Milk", 30, "pantry"),
					g("Salt", 2, "spice"),
					g("Roast Beef", 212, "protein"),
					g("Beef Broth", 30, "pantry"),
					g("Carrots", 230, "produce")
				]
			},
			{
				day: "Thu",
				title: "Chicken & White Bean Skillet with Kale & Brown Rice",
				steps: "Sear 255–285 g (9–10 oz) diced chicken breast in 14 g (0.5 oz) olive oil with rosemary and garlic (6 mins). Add 90 g (3.2 oz) white beans, 60 g (2.1 oz) chicken broth, and 195 g (6.9 oz) chopped kale; simmer 4 mins and serve over 290 g (10.2 oz) cooked brown rice.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Rosemary", 1, "spice"),
					g("Garlic", 5, "produce"),
					g("White Beans", 90, "pantry"),
					g("Chicken Broth", 60, "pantry"),
					g("Kale", 195, "produce"),
					g("Brown Rice", 290, "grain")
				]
			},
			{
				day: "Fri",
				title: "Garlic-Oil Sea Scallops with Linguine & Baby Spinach",
				steps: "Pat 255–285 g (9–10 oz) scallops dry, salt well, and sear in 7 g (0.25 oz) olive oil (90 sec/side). Toss 210 g (7.4 oz) hot cooked linguine with remaining 7 g (0.25 oz) olive oil, minced garlic, red pepper flakes, and 90 g (3.2 oz) baby spinach until wilted.",
				ingredients: [
					g("Sea Scallops", 270, "protein"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Linguine", 210, "grain"),
					g("Garlic", 5, "produce"),
					g("Red Pepper Flakes", 1, "spice"),
					g("Baby Spinach", 90, "produce")
				]
			},
			{
				day: "Sat",
				title: "Cider-Glazed Pork Chops with Brussels Sprouts & Quinoa",
				steps: "Sear 255–285 g (9–10 oz) boneless pork chops in 7 g (0.25 oz) oil (4 mins/side); deglaze pan with 60 g (2.1 oz) apple cider and 5 g (0.2 oz) Dijon mustard until glossy. Roast 235 g (8.3 oz) Brussels sprouts in remaining 7 g (0.25 oz) oil; serve with 275 g (9.7 oz) cooked quinoa.",
				ingredients: [
					g("Pork Chops", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Apple Cider", 60, "pantry"),
					g("Dijon Mustard", 5, "pantry"),
					g("Brussels Sprouts", 235, "produce"),
					g("Quinoa", 275, "grain")
				]
			}
		]
	},
	{
		id: 6,
		theme: "Tex-Mex & Southwest",
		recipes: [
			{
				day: "Mon",
				title: "Cilantro-Lime Chicken with Spanish Rice, Zucchini & Corn",
				steps: "Sear 255–285 g (9–10 oz) chicken breast seasoned with cumin and chili powder in 14 g (0.5 oz) olive oil. Toss 240 g (8.5 oz) warm cooked rice with 30 g (1 oz) salsa, lime juice, and chopped cilantro; serve with 250 g (8.8 oz) roasted zucchini and corn.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Cumin", 2, "spice"),
					g("Chili Powder", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("White Rice", 240, "grain"),
					g("Salsa", 30, "pantry"),
					g("Lime", 15, "produce"),
					g("Cilantro", 10, "produce"),
					g("Zucchini", 150, "produce"),
					g("Corn", 100, "produce")
				]
			},
			{
				day: "Tue",
				title: "Chipotle-Lime Wild Salmon with Bell Peppers, Onions & Jasmine Rice",
				steps: "Rub 255–285 g (9–10 oz) salmon with 1.5 g (0.05 oz) chipotle chili powder, garlic, salt, and 7 g (0.25 oz) olive oil; bake at 400°F for 12 mins. Sauté 225 g (8 oz) sliced bell peppers and onions in remaining 7 g (0.25 oz) oil; serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Chipotle Chili Powder", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Wed",
				title: "Lean Beef Taco Bowl with Rice, Black Beans, Tomatoes & Avocado",
				steps: "Brown 255–285 g (9–10 oz) lean ground beef with taco seasoning and salt (7 mins). Layer over 250 g (8.8 oz) cooked rice and black beans, topped with 180 g (6.3 oz) halved grape tomatoes and diced bell peppers, plus 35–40 g (1.3 oz) avocado.",
				ingredients: [
					g("Ground Beef", 270, "protein"),
					g("Taco Seasoning", 4, "spice"),
					g("Salt", 2, "spice"),
					g("White Rice", 160, "grain"),
					g("Black Beans", 90, "pantry"),
					g("Grape Tomatoes", 90, "produce"),
					g("Bell Peppers", 90, "produce"),
					g("Avocado", 38, "produce")
				]
			},
			{
				day: "Thu",
				title: "Turkey Enchilada Skillet with Cauliflower & Corn Tortillas",
				steps: "Brown 255–285 g (9–10 oz) ground turkey with cumin and oregano; stir in 120 g (4.2 oz) red enchilada sauce and 185 g (6.5 oz) steamed cauliflower florets. Simmer 5 mins and serve with 3–4 warm corn tortillas (~100–120 g / 3.5–4.2 oz total).",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Cumin", 2, "spice"),
					g("Oregano", 1, "spice"),
					g("Enchilada Sauce", 120, "pantry"),
					g("Cauliflower", 185, "produce"),
					g("Corn Tortillas", 110, "grain")
				]
			},
			{
				day: "Fri",
				title: "Pan-Seared Mahi-Mahi with Green Beans & Quinoa",
				steps: "Season 255–285 g (9–10 oz) mahi-mahi with garlic powder, paprika, and salt; sear in 14 g (0.5 oz) olive oil (3–4 mins/side) with a squeeze of lime. Serve with 275 g (9.7 oz) cooked quinoa and 185 g (6.5 oz) sautéed green beans.",
				ingredients: [
					g("Mahi-Mahi", 270, "protein"),
					g("Garlic Powder", 1, "spice"),
					g("Paprika", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Lime", 15, "produce"),
					g("Quinoa", 275, "grain"),
					g("Green Beans", 185, "produce")
				]
			},
			{
				day: "Sat",
				title: "Carne Asada Flank Steak with Sweet Potatoes & Asparagus",
				steps: "Marinate 255–285 g (9–10 oz) flank steak in lime juice, minced garlic, cumin, and 14 g (0.5 oz) olive oil for 15 mins; sear on high heat (4 mins/side) and slice thin. Serve with 285 g (10 oz) roasted sweet potato cubes and 200 g (7 oz) asparagus.",
				ingredients: [
					g("Flank Steak", 270, "protein"),
					g("Lime", 20, "produce"),
					g("Garlic", 5, "produce"),
					g("Cumin", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Sweet Potatoes", 285, "produce"),
					g("Asparagus", 200, "produce")
				]
			}
		]
	},
	{
		id: 7,
		theme: "Greek & Aegean",
		recipes: [
			{
				day: "Mon",
				title: "Oregano-Garlic Chicken with Zucchini, Red Onion & Lemon Rice",
				steps: "Sear 255–285 g (9–10 oz) chicken thighs in 14 g (0.5 oz) olive oil with dried oregano, garlic, and lemon juice. Roast 250 g (8.8 oz) sliced zucchini and red onion at 425°F (15 mins); serve with 240 g (8.5 oz) cooked lemon-herb rice.",
				ingredients: [
					g("Chicken Thighs", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Oregano", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Lemon", 15, "produce"),
					g("Zucchini", 160, "produce"),
					g("Red Onion", 90, "produce"),
					g("White Rice", 240, "grain")
				]
			},
			{
				day: "Tue",
				title: "Grilled Arctic Char with Swiss Chard & Orzo",
				steps: "Season 255–285 g (9–10 oz) Arctic char/salmon with salt, pepper, and 7 g (0.25 oz) olive oil; pan-sear or broil (10–12 mins). Sauté 260 g (9.2 oz) Swiss chard in remaining 7 g (0.25 oz) oil and garlic; serve with 210 g (7.4 oz) cooked orzo.",
				ingredients: [
					g("Arctic Char", 270, "protein"),
					g("Salt", 2, "spice"),
					g("Black Pepper", 1, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Swiss Chard", 260, "produce"),
					g("Garlic", 5, "produce"),
					g("Orzo", 210, "grain")
				]
			},
			{
				day: "Wed",
				title: "Lean Beef Souvlaki with Bell Peppers & Whole-Wheat Pitas",
				steps: "Cube 255–285 g (9–10 oz) sirloin steak, toss with 14 g (0.5 oz) olive oil, oregano, lemon juice, and salt, and sear in a hot skillet (5 mins) alongside 225 g (8 oz) sliced bell peppers. Serve with 2 warm whole-wheat pitas (~120–130 g / 4.2–4.5 oz total).",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Oregano", 2, "spice"),
					g("Lemon", 15, "produce"),
					g("Salt", 2, "spice"),
					g("Bell Peppers", 225, "produce"),
					g("Whole-Wheat Pitas", 125, "grain")
				]
			},
			{
				day: "Thu",
				title: "Greek Turkey with Baby Spinach, Cherry Tomatoes & Couscous",
				steps: "Brown 255–285 g (9–10 oz) ground turkey with garlic, oregano, and salt (6 mins); fold in 60 g (2.1 oz) baby spinach and 150 g (5.3 oz) halved cherry tomatoes until wilted. Serve over 235 g (8.3 oz) cooked couscous.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Oregano", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Baby Spinach", 60, "produce"),
					g("Cherry Tomatoes", 150, "produce"),
					g("Couscous", 235, "grain")
				]
			},
			{
				day: "Fri",
				title: "Baked Sea Bass with Fingerling Potatoes & Asparagus",
				steps: "Roast 285 g (10 oz) halved fingerling potatoes and 200 g (7 oz) trimmed asparagus with 14 g (0.5 oz) olive oil and salt at 425°F for 15 mins; add 255–285 g (9–10 oz) seasoned sea bass/cod fillet to the pan for the final 12 mins.",
				ingredients: [
					g("Fingerling Potatoes", 285, "produce"),
					g("Asparagus", 200, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Salt", 2, "spice"),
					g("Sea Bass", 270, "protein")
				]
			},
			{
				day: "Sat",
				title: "Herb-Crusted Pork with Broccoli & Farro",
				steps: "Rub 255–285 g (9–10 oz) pork tenderloin with thyme, rosemary, garlic, and salt; sear in 14 g (0.5 oz) olive oil (4 mins/side) and rest. Roast 230 g (8.1 oz) broccoli florets at 425°F (15 mins); serve with 250 g (8.8 oz) cooked farro.",
				ingredients: [
					g("Pork Tenderloin", 270, "protein"),
					g("Thyme", 1, "spice"),
					g("Rosemary", 1, "spice"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Broccoli", 230, "produce"),
					g("Farro", 250, "grain")
				]
			}
		]
	},
	{
		id: 8,
		theme: "Japanese & Korean Inspired",
		recipes: [
			{
				day: "Mon",
				title: "Sesame-Ginger Chicken Thighs with Sugar Snap Peas & Jasmine Rice",
				steps: "Sear 255–285 g (9–10 oz) chicken thighs in 7 g (0.25 oz) sesame/olive oil with grated ginger and garlic (5 mins/side); glaze with 16 g (0.55 oz) soy sauce and 7 g (0.25 oz) honey. Stir-fry 150 g (5.3 oz) sugar snap peas in remaining 7 g (0.25 oz) oil; serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Chicken Thighs", 270, "protein"),
					g("Sesame Oil", 14, "pantry"),
					g("Ginger", 8, "produce"),
					g("Garlic", 5, "produce"),
					g("Soy Sauce", 16, "pantry"),
					g("Honey", 7, "pantry"),
					g("Sugar Snap Peas", 150, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Tue",
				title: "Teriyaki Wild Salmon with Baby Bok Choy & Sushi Rice",
				steps: "Pan-sear 255–285 g (9–10 oz) salmon in 7 g (0.25 oz) oil (4 mins/side), then pour 36 g (1.3 oz) teriyaki sauce into the pan for 1 min to glaze. Steam 255 g (9 oz) baby bok choy; serve with 250 g (8.8 oz) cooked sushi rice.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Teriyaki Sauce", 36, "pantry"),
					g("Baby Bok Choy", 255, "produce"),
					g("Sushi Rice", 250, "grain")
				]
			},
			{
				day: "Wed",
				title: "Korean Bulgogi Lean Beef with Carrots, Spinach & White Rice",
				steps: "Thinly slice 255–285 g (9–10 oz) sirloin/flank steak; stir-fry on high heat in 14 g (0.5 oz) sesame oil with 16 g (0.55 oz) soy sauce, 5 g (0.18 oz) brown sugar/honey, garlic, and ginger (4 mins). Serve over 240 g (8.5 oz) cooked white rice with 230 g (8.1 oz) sautéed carrot coins and spinach.",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Sesame Oil", 14, "pantry"),
					g("Soy Sauce", 16, "pantry"),
					g("Brown Sugar", 5, "pantry"),
					g("Garlic", 5, "produce"),
					g("Ginger", 8, "produce"),
					g("White Rice", 240, "grain"),
					g("Carrots", 115, "produce"),
					g("Spinach", 115, "produce")
				]
			},
			{
				day: "Thu",
				title: "Ground Chicken Ginger Noodle Bowl with Broccoli & Udon",
				steps: "Brown 255–285 g (9–10 oz) ground chicken with minced ginger, garlic, and 16 g (0.55 oz) soy sauce (6 mins). Toss with 260 g (9.2 oz) cooked udon or rice noodles and 230 g (8.1 oz) steamed broccoli florets.",
				ingredients: [
					g("Ground Chicken", 270, "protein"),
					g("Ginger", 8, "produce"),
					g("Garlic", 5, "produce"),
					g("Soy Sauce", 16, "pantry"),
					g("Udon Noodles", 260, "grain"),
					g("Broccoli", 230, "produce")
				]
			},
			{
				day: "Fri",
				title: "Miso-Butter Baked Cod with Shiitake, Edamame & Brown Rice",
				steps: "Mix 14 g (0.5 oz) softened butter with 6 g (0.2 oz) white miso paste; spread over 255–285 g (9–10 oz) cod and bake at 400°F for 13 mins. Sauté 180 g (6.3 oz) shiitake mushrooms and shelled edamame; serve with 290 g (10.2 oz) cooked brown rice.",
				ingredients: [
					g("Butter", 14, "pantry"),
					g("White Miso Paste", 6, "pantry"),
					g("Cod Fillet", 270, "protein"),
					g("Shiitake Mushrooms", 90, "produce"),
					g("Edamame", 90, "produce"),
					g("Brown Rice", 290, "grain")
				]
			},
			{
				day: "Sat",
				title: "Grilled Sirloin Strip with Baby Potatoes & Green Beans",
				steps: "Sear 255–285 g (9–10 oz) sirloin strip steak in 7 g (0.25 oz) oil (4 mins/side). Roast 285 g (10 oz) baby potatoes in remaining 7 g (0.25 oz) oil; steam 185 g (6.5 oz) green beans and season generously with sea salt.",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Baby Potatoes", 285, "produce"),
					g("Green Beans", 185, "produce"),
					g("Salt", 3, "spice")
				]
			}
		]
	},
	{
		id: 9,
		theme: "Italian Trattoria",
		recipes: [
			{
				day: "Mon",
				title: "Chicken Piccata with Linguine & Spinach",
				steps: "Sear 255–285 g (9–10 oz) thin chicken breast cutlets in 7 g (0.25 oz) olive oil (3 mins/side). Add 60 g (2.1 oz) chicken broth, 15 g (0.5 oz) lemon juice, 9 g (0.3 oz) capers, and 7 g (0.25 oz) butter for a quick pan sauce; serve over 210 g (7.4 oz) cooked linguine and 270 g (9.5 oz) sautéed spinach.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Chicken Broth", 60, "pantry"),
					g("Lemon", 15, "produce"),
					g("Capers", 9, "pantry"),
					g("Butter", 7, "pantry"),
					g("Linguine", 210, "grain"),
					g("Spinach", 270, "produce")
				]
			},
			{
				day: "Tue",
				title: "Tuscan Garlic Salmon with Sun-Dried Tomatoes, White Beans, Zucchini & Farro",
				steps: "Sear 255–285 g (9–10 oz) salmon in 7 g (0.25 oz) olive oil (4 mins/side). In the same pan, warm 14 g (0.5 oz) chopped sun-dried tomatoes, garlic, 90 g (3.2 oz) white beans, and 180 g (6.3 oz) sliced zucchini for 4 mins; serve with 250 g (8.8 oz) cooked farro.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Sun-Dried Tomatoes", 14, "pantry"),
					g("Garlic", 5, "produce"),
					g("White Beans", 90, "pantry"),
					g("Zucchini", 180, "produce"),
					g("Farro", 250, "grain")
				]
			},
			{
				day: "Wed",
				title: "Lean Beef Bolognese with Rigatoni & Roasted Broccoli",
				steps: "Brown 255–285 g (9–10 oz) lean ground beef in 7 g (0.25 oz) olive oil with garlic and Italian herbs (7 mins); simmer with 125 g (4.4 oz) marinara sauce for 5 mins. Serve over 210 g (7.4 oz) cooked rigatoni with 230 g (8.1 oz) roasted broccoli tossed in remaining 7 g (0.25 oz) oil.",
				ingredients: [
					g("Ground Beef", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Garlic", 5, "produce"),
					g("Italian Seasoning", 2, "spice"),
					g("Marinara Sauce", 125, "pantry"),
					g("Rigatoni", 210, "grain"),
					g("Broccoli", 230, "produce")
				]
			},
			{
				day: "Thu",
				title: "Italian Turkey Sausage with Bell Peppers, Onions & Polenta",
				steps: "Slice 255–285 g (9–10 oz) lean Italian turkey sausage links; sear in 14 g (0.5 oz) olive oil with 225 g (8 oz) sliced bell peppers and onions (8 mins). Serve over 360 g (12.7 oz) cooked polenta or 290 g (10.2 oz) brown rice.",
				ingredients: [
					g("Turkey Sausage", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce"),
					g("Polenta", 360, "grain")
				]
			},
			{
				day: "Fri",
				title: "Garlic-Herb Shrimp Scampi with Angel Hair Pasta & Asparagus",
				steps: "Sauté 255–285 g (9–10 oz) shrimp in 7 g (0.25 oz) olive oil, 7 g (0.25 oz) butter, minced garlic, and red pepper flakes (3 mins) with a squeeze of lemon. Toss with 210 g (7.4 oz) cooked angel hair pasta and 200 g (7 oz) roasted asparagus.",
				ingredients: [
					g("Shrimp", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Butter", 7, "pantry"),
					g("Garlic", 5, "produce"),
					g("Red Pepper Flakes", 1, "spice"),
					g("Lemon", 15, "produce"),
					g("Angel Hair Pasta", 210, "grain"),
					g("Asparagus", 200, "produce")
				]
			},
			{
				day: "Sat",
				title: "Balsamic Flank Steak with Rosemary Potatoes & Brussels Sprouts",
				steps: "Roast 285 g (10 oz) baby potatoes and 235 g (8.3 oz) Brussels sprouts with 7 g (0.25 oz) olive oil and rosemary at 425°F (20 mins). Sear 255–285 g (9–10 oz) flank steak in remaining 7 g (0.25 oz) oil (4 mins/side), slice, and drizzle with 16 g (0.55 oz) balsamic glaze.",
				ingredients: [
					g("Baby Potatoes", 285, "produce"),
					g("Brussels Sprouts", 235, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Rosemary", 1, "spice"),
					g("Flank Steak", 270, "protein"),
					g("Balsamic Glaze", 16, "pantry")
				]
			}
		]
	},
	{
		id: 10,
		theme: "Moroccan & Warm Spiced",
		recipes: [
			{
				day: "Mon",
				title: "Ras el Hanout Chicken with Carrots, Chickpeas & Couscous",
				steps: "Rub 255–285 g (9–10 oz) chicken breast with 3 g (0.1 oz) Ras el Hanout (or cumin/cinnamon/turmeric) and salt; sear in 7 g (0.25 oz) olive oil. Roast 150 g (5.3 oz) carrot coins and 85 g (3 oz) canned chickpeas in remaining 7 g (0.25 oz) oil at 425°F (18 mins); serve over 235 g (8.3 oz) cooked couscous.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Ras el Hanout", 3, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Carrots", 150, "produce"),
					g("Chickpeas", 85, "pantry"),
					g("Couscous", 235, "grain")
				]
			},
			{
				day: "Tue",
				title: "Harissa-Glazed Wild Salmon with Kale & Quinoa",
				steps: "Brush 255–285 g (9–10 oz) salmon with 16 g (0.55 oz) harissa paste and 7 g (0.25 oz) olive oil; bake at 400°F for 12 mins. Sauté 195 g (6.9 oz) kale with garlic in remaining 7 g (0.25 oz) oil; serve with 275 g (9.7 oz) cooked quinoa.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Harissa Paste", 16, "pantry"),
					g("Olive Oil", 14, "pantry"),
					g("Kale", 195, "produce"),
					g("Garlic", 5, "produce"),
					g("Quinoa", 275, "grain")
				]
			},
			{
				day: "Wed",
				title: "Cumin-Spiced Sirloin with Turmeric Cauliflower & Jasmine Rice",
				steps: "Season 255–285 g (9–10 oz) sirloin steak with 2 g (0.07 oz) cumin, coriander, and salt; sear in 7 g (0.25 oz) oil. Roast 185 g (6.5 oz) cauliflower florets tossed in remaining 7 g (0.25 oz) oil and turmeric at 425°F (18 mins); serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Cumin", 2, "spice"),
					g("Coriander", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Cauliflower", 185, "produce"),
					g("Turmeric", 1, "spice"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Thu",
				title: "Turkey & Apricot Skillet with Farro & Green Beans",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 14 g (0.5 oz) olive oil with cinnamon, cumin, garlic, and 25 g (0.9 oz / 3 dried) chopped apricots (7 mins). Serve over 250 g (8.8 oz) cooked farro alongside 185 g (6.5 oz) steamed green beans.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Cinnamon", 1, "spice"),
					g("Cumin", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Dried Apricots", 25, "pantry"),
					g("Farro", 250, "grain"),
					g("Green Beans", 185, "produce")
				]
			},
			{
				day: "Fri",
				title: "Lemon-Coriander Haddock with Zucchini & Brown Rice",
				steps: "Season 255–285 g (9–10 oz) haddock/tilapia with ground coriander, lemon zest, salt, and 7 g (0.25 oz) olive oil; bake at 400°F for 12–14 mins alongside 270 g (9.5 oz) sliced zucchini tossed in remaining 7 g (0.25 oz) oil. Serve with 290 g (10.2 oz) cooked brown rice.",
				ingredients: [
					g("Haddock Fillet", 270, "protein"),
					g("Coriander", 2, "spice"),
					g("Lemon", 15, "produce"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Zucchini", 270, "produce"),
					g("Brown Rice", 290, "grain")
				]
			},
			{
				day: "Sat",
				title: "Spiced Pork Tenderloin with Sweet Potatoes & Spinach",
				steps: "Roast 285 g (10 oz) cubed sweet potatoes at 425°F (20 mins). Sear 255–285 g (9–10 oz) pork tenderloin medallions rubbed with smoked paprika, cumin, and salt in 14 g (0.5 oz) olive oil; wilt 90 g (3.2 oz) spinach in the pan.",
				ingredients: [
					g("Sweet Potatoes", 285, "produce"),
					g("Pork Tenderloin", 270, "protein"),
					g("Smoked Paprika", 2, "spice"),
					g("Cumin", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Spinach", 90, "produce")
				]
			}
		]
	},
	{
		id: 11,
		theme: "Grill & Smokehouse",
		recipes: [
			{
				day: "Mon",
				title: "BBQ-Rubbed Chicken with Baked Potato & Green Beans",
				steps: "Pierce a 285 g (10 oz) russet/sweet potato and microwave 7–8 mins until tender (or bake at 425°F for 40 mins); top with 7 g (0.25 oz) butter and salt. Grill or pan-sear 255–285 g (9–10 oz) chicken breast rubbed with BBQ spice in 7 g (0.25 oz) oil; serve with 185 g (6.5 oz) green beans.",
				ingredients: [
					g("Russet Potato", 285, "produce"),
					g("Butter", 7, "pantry"),
					g("Salt", 2, "spice"),
					g("Chicken Breast", 270, "protein"),
					g("BBQ Spice", 3, "spice"),
					g("Olive Oil", 7, "pantry"),
					g("Green Beans", 185, "produce")
				]
			},
			{
				day: "Tue",
				title: "Broiled Salmon with Asparagus & Wild Rice",
				steps: "Season 255–285 g (9–10 oz) salmon with garlic powder, smoked paprika, 7 g (0.25 oz) olive oil, and salt; broil on high for 8–10 mins. Roast 200 g (7 oz) asparagus in remaining 7 g (0.25 oz) oil; serve with 245 g (8.6 oz) cooked wild rice blend.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Garlic Powder", 1, "spice"),
					g("Smoked Paprika", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Salt", 2, "spice"),
					g("Asparagus", 200, "produce"),
					g("Wild Rice", 245, "grain")
				]
			},
			{
				day: "Wed",
				title: "Grilled Sirloin with Zucchini, Corn & Jasmine Rice",
				steps: "Grill or sear 255–285 g (9–10 oz) sirloin steak (4 mins/side) alongside 270 g (9.5 oz) halved zucchini brushed with 14 g (0.5 oz) olive oil. Serve with 240 g (8.5 oz) cooked jasmine rice mixed with 80 g (2.8 oz) sweet corn kernels and sea salt.",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Zucchini", 270, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Jasmine Rice", 240, "grain"),
					g("Corn", 80, "produce"),
					g("Salt", 2, "spice")
				]
			},
			{
				day: "Thu",
				title: "Smoked Paprika Turkey Burgers with Potato Wedges & Broccoli",
				steps: "Mix 255–285 g (9–10 oz) ground turkey with 2 g (0.07 oz) smoked paprika, garlic powder, and salt; form 2 patties and sear in 14 g (0.5 oz) olive oil (4 mins/side). Serve on 2 burger buns (~100 g / 3.5 oz) or with 285 g (10 oz) potato wedges and 230 g (8.1 oz) steamed broccoli.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Smoked Paprika", 2, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Potato Wedges", 285, "produce"),
					g("Broccoli", 230, "produce")
				]
			},
			{
				day: "Fri",
				title: "Garlic-Lime Shrimp Skewers with Bell Peppers, Onion & Jasmine Rice",
				steps: "Toss 255–285 g (9–10 oz) peeled shrimp and 225 g (8 oz) bell pepper chunks and onion wedges in 14 g (0.5 oz) olive oil, lime juice, garlic, and salt; grill or broil 5–6 mins until pink. Serve over 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Shrimp", 270, "protein"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Lime", 15, "produce"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Sat",
				title: "Lean Pork Roast with Warm Cabbage & Mashed Potatoes",
				steps: "Sear 255–285 g (9–10 oz) pork loin slices in 7 g (0.25 oz) butter/olive oil (4 mins/side). Sauté 225 g (8 oz) shredded green cabbage with remaining 7 g (0.25 oz) oil, apple cider vinegar, and salt until tender; serve with 315 g (11.1 oz) mashed potatoes.",
				ingredients: [
					g("Pork Loin", 270, "protein"),
					g("Butter", 7, "pantry"),
					g("Olive Oil", 7, "pantry"),
					g("Green Cabbage", 225, "produce"),
					g("Apple Cider Vinegar", 10, "pantry"),
					g("Salt", 2, "spice"),
					g("Mashed Potatoes", 315, "produce")
				]
			}
		]
	},
	{
		id: 12,
		theme: "Thai & Southeast Asian",
		recipes: [
			{
				day: "Mon",
				title: "Thai Peanut-Lime Chicken with Broccoli & Jasmine Rice",
				steps: "Sear 255–285 g (9–10 oz) diced chicken breast in 7 g (0.25 oz) oil (6 mins). Whisk 16 g (0.55 oz) peanut butter, 5 g (0.18 oz) soy sauce, 15 g (0.5 oz) lime juice, and 30 g (1 oz) warm water; toss with chicken and 230 g (8.1 oz) steamed broccoli over 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Peanut Butter", 16, "pantry"),
					g("Soy Sauce", 5, "pantry"),
					g("Lime", 15, "produce"),
					g("Broccoli", 230, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Tue",
				title: "Lemongrass-Garlic Wild Salmon with Baby Bok Choy & Rice Noodles",
				steps: "Top 255–285 g (9–10 oz) salmon with 15 g (0.5 oz) lemongrass paste, minced garlic, and 7 g (0.25 oz) sesame/olive oil; bake at 400°F for 12 mins. Stir-fry 255 g (9 oz) baby bok choy in remaining 7 g (0.25 oz) oil; serve with 260 g (9.2 oz) cooked rice noodles.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Lemongrass Paste", 15, "pantry"),
					g("Garlic", 5, "produce"),
					g("Sesame Oil", 14, "pantry"),
					g("Baby Bok Choy", 255, "produce"),
					g("Rice Noodles", 260, "grain")
				]
			},
			{
				day: "Wed",
				title: "Thai Basil Lean Beef with Green Beans, Bell Pepper & Jasmine Rice",
				steps: "Sear 255–285 g (9–10 oz) thinly sliced sirloin in 14 g (0.5 oz) oil with garlic and chili (3 mins); add 200 g (7 oz) green beans and bell pepper strips for 4 mins, then toss with 16 g (0.55 oz) soy sauce and fresh basil. Serve over 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Garlic", 5, "produce"),
					g("Chili Flakes", 1, "spice"),
					g("Green Beans", 100, "produce"),
					g("Bell Peppers", 100, "produce"),
					g("Soy Sauce", 16, "pantry"),
					g("Fresh Basil", 10, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Thu",
				title: "Red Curry Ground Turkey with Baby Spinach & Brown Rice",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 7 g (0.25 oz) oil (6 mins); stir in 16 g (0.55 oz) Thai red curry paste, 60 g (2.1 oz) light coconut milk, and 60 g (2.1 oz) baby spinach until wilted. Serve over 290 g (10.2 oz) cooked brown rice.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Thai Red Curry Paste", 16, "pantry"),
					g("Coconut Milk", 60, "pantry"),
					g("Baby Spinach", 60, "produce"),
					g("Brown Rice", 290, "grain")
				]
			},
			{
				day: "Fri",
				title: "Chili-Garlic Seared Scallops with Snow Peas & Jasmine Rice",
				steps: "Sear 255–285 g (9–10 oz) scallops or shrimp in 14 g (0.5 oz) oil with minced garlic and chili-garlic sauce (2 mins/side). Stir-fry 150 g (5.3 oz) snow peas in the same pan for 2 mins; serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Sea Scallops", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Garlic", 5, "produce"),
					g("Chili-Garlic Sauce", 10, "pantry"),
					g("Snow Peas", 150, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Sat",
				title: "Lime & Ginger Pork Tenderloin with Jasmine Rice & Carrots",
				steps: "Sear 255–285 g (9–10 oz) pork tenderloin medallions in 14 g (0.5 oz) oil with grated ginger and garlic (3–4 mins/side); finish with 15 g (0.5 oz) lime juice and a splash of soy sauce. Serve with 240 g (8.5 oz) cooked jasmine rice and 230 g (8.1 oz) roasted carrot coins.",
				ingredients: [
					g("Pork Tenderloin", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Ginger", 8, "produce"),
					g("Garlic", 5, "produce"),
					g("Lime", 15, "produce"),
					g("Soy Sauce", 10, "pantry"),
					g("Jasmine Rice", 240, "grain"),
					g("Carrots", 230, "produce")
				]
			}
		]
	},
	{
		id: 13,
		theme: "Indian & South Asian Spiced",
		recipes: [
			{
				day: "Mon",
				title: "Tandoori-Spiced Chicken with Cauliflower & Basmati Rice",
				steps: "Toss 255–285 g (9–10 oz) chicken breast and 185 g (6.5 oz) cauliflower florets with 14 g (0.5 oz) olive oil, 3 g (0.1 oz) tandoori masala (or cumin, paprika, turmeric & ginger), and salt; roast at 425°F for 18–20 mins. Serve with 240 g (8.5 oz) cooked basmati rice.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Cauliflower", 185, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Tandoori Masala", 3, "spice"),
					g("Salt", 2, "spice"),
					g("Basmati Rice", 240, "grain")
				]
			},
			{
				day: "Tue",
				title: "Turmeric-Ginger Wild Salmon with Saag Spinach & Basmati Rice",
				steps: "Rub 255–285 g (9–10 oz) salmon with 1.5 g (0.05 oz) turmeric, grated ginger, garlic, salt, and 7 g (0.25 oz) olive oil; pan-sear (4 mins/side). Wilt 90 g (3.2 oz) baby spinach with cumin seeds and remaining 7 g (0.25 oz) oil; serve with 240 g (8.5 oz) cooked basmati rice.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Turmeric", 2, "spice"),
					g("Ginger", 8, "produce"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Baby Spinach", 90, "produce"),
					g("Cumin", 1, "spice"),
					g("Basmati Rice", 240, "grain")
				]
			},
			{
				day: "Wed",
				title: "Garam Masala Lean Sirloin with Green Beans & Naan",
				steps: "Slice 255–285 g (9–10 oz) sirloin into strips; sear in 14 g (0.5 oz) oil with 3 g (0.1 oz) garam masala, garlic, and salt (4 mins) alongside 185 g (6.5 oz) trimmed green beans. Serve with 2 warm whole-wheat naan or pitas (~120–140 g / 4.2–5 oz total).",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Garam Masala", 3, "spice"),
					g("Garlic", 5, "produce"),
					g("Salt", 2, "spice"),
					g("Green Beans", 185, "produce"),
					g("Naan", 130, "grain")
				]
			},
			{
				day: "Thu",
				title: "Curry Ground Turkey with Sweet Peas, Zucchini & Brown Rice",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 14 g (0.5 oz) olive oil with 3 g (0.1 oz) curry powder, minced ginger, and garlic (6 mins); stir in 75 g (2.6 oz) green peas and 135 g (4.8 oz) diced zucchini for 4 mins. Serve over 290 g (10.2 oz) cooked brown rice.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Curry Powder", 3, "spice"),
					g("Ginger", 8, "produce"),
					g("Garlic", 5, "produce"),
					g("Green Peas", 75, "produce"),
					g("Zucchini", 135, "produce"),
					g("Brown Rice", 290, "grain")
				]
			},
			{
				day: "Fri",
				title: "Coconut-Lime Seared Shrimp with Broccoli & Jasmine Rice",
				steps: "Sear 255–285 g (9–10 oz) peeled shrimp in 7 g (0.25 oz) oil with garlic and chili flakes (2 mins/side); splash with 60 g (2.1 oz) light coconut milk and 15 g (0.5 oz) lime juice. Serve over 240 g (8.5 oz) cooked jasmine rice with 230 g (8.1 oz) steamed broccoli florets.",
				ingredients: [
					g("Shrimp", 270, "protein"),
					g("Olive Oil", 7, "pantry"),
					g("Garlic", 5, "produce"),
					g("Chili Flakes", 1, "spice"),
					g("Coconut Milk", 60, "pantry"),
					g("Lime", 15, "produce"),
					g("Jasmine Rice", 240, "grain"),
					g("Broccoli", 230, "produce")
				]
			},
			{
				day: "Sat",
				title: "Spiced Pork Tenderloin with Potatoes & Carrots",
				steps: "Roast 285 g (10 oz) cubed potatoes tossed in 7 g (0.25 oz) oil, cumin, and salt at 425°F (20 mins). Sear 255–285 g (9–10 oz) pork tenderloin medallions rubbed with coriander, paprika, and garlic in remaining 7 g (0.25 oz) oil; serve with 230 g (8.1 oz) roasted carrot coins.",
				ingredients: [
					g("Potatoes", 285, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Cumin", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Pork Tenderloin", 270, "protein"),
					g("Coriander", 1, "spice"),
					g("Paprika", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Carrots", 230, "produce")
				]
			}
		]
	},
	{
		id: 14,
		theme: "Peruvian & South American",
		recipes: [
			{
				day: "Mon",
				title: "Peruvian Herb-Garlic Chicken with Jasmine Rice, Green Beans & Cilantro",
				steps: "Rub 255–285 g (9–10 oz) chicken thighs with 2 g (0.07 oz) cumin, 2 g (0.07 oz) smoked paprika, garlic powder, lime juice, and salt; sear in 14 g (0.5 oz) olive oil (5–6 mins/side). Serve with 240 g (8.5 oz) cooked jasmine rice, 185 g (6.5 oz) sautéed green beans, and fresh cilantro.",
				ingredients: [
					g("Chicken Thighs", 270, "protein"),
					g("Cumin", 2, "spice"),
					g("Smoked Paprika", 2, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Lime", 15, "produce"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Jasmine Rice", 240, "grain"),
					g("Green Beans", 185, "produce"),
					g("Cilantro", 10, "produce")
				]
			},
			{
				day: "Tue",
				title: "Cilantro-Lime Wild Salmon with Zucchini & Quinoa",
				steps: "Season 255–285 g (9–10 oz) salmon with garlic, cumin, salt, and 7 g (0.25 oz) olive oil; bake at 400°F for 12 mins. Roast 270 g (9.5 oz) sliced zucchini in remaining 7 g (0.25 oz) oil; top salmon with fresh cilantro and lime juice and serve with 275 g (9.7 oz) cooked quinoa.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Cumin", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Zucchini", 270, "produce"),
					g("Cilantro", 10, "produce"),
					g("Lime", 15, "produce"),
					g("Quinoa", 275, "grain")
				]
			},
			{
				day: "Wed",
				title: "Lean Sirloin Lomo Saltado with Potato Wedges, Red Onion, Tomatoes & Rice",
				steps: "Air-fry or roast 285 g (10 oz) potato wedges at 425°F (20 mins). Sear 255–285 g (9–10 oz) sirloin strips on high heat in 14 g (0.5 oz) oil with 225 g (8 oz) red onion wedges and halved grape tomatoes, 16 g (0.55 oz) soy sauce, and 5 g (0.18 oz) red wine vinegar (4 mins); serve with 120 g (4.2 oz) rice + potatoes.",
				ingredients: [
					g("Potato Wedges", 285, "produce"),
					g("Sirloin Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Red Onion", 125, "produce"),
					g("Grape Tomatoes", 100, "produce"),
					g("Soy Sauce", 16, "pantry"),
					g("Red Wine Vinegar", 5, "pantry"),
					g("White Rice", 120, "grain")
				]
			},
			{
				day: "Thu",
				title: "South American Turkey with Black Beans, Bell Peppers & Brown Rice",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 14 g (0.5 oz) olive oil with cumin, oregano, and garlic (6 mins); fold in 85 g (3 oz) black beans and 150 g (5.3 oz) diced bell peppers for 4 mins. Serve over 290 g (10.2 oz) cooked brown rice with a squeeze of lime.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Cumin", 2, "spice"),
					g("Oregano", 1, "spice"),
					g("Garlic", 5, "produce"),
					g("Black Beans", 85, "pantry"),
					g("Bell Peppers", 150, "produce"),
					g("Brown Rice", 290, "grain"),
					g("Lime", 15, "produce")
				]
			},
			{
				day: "Fri",
				title: "Garlic-Citrus Baked Halibut with Sweet Potatoes & Asparagus",
				steps: "Roast 285 g (10 oz) cubed sweet potatoes in 7 g (0.25 oz) olive oil at 425°F (20 mins). Season 255–285 g (9–10 oz) halibut/mahi-mahi with garlic, lime zest, salt, and remaining 7 g (0.25 oz) oil; bake at 400°F for 12 mins alongside 200 g (7 oz) trimmed asparagus.",
				ingredients: [
					g("Sweet Potatoes", 285, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Halibut", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Lime", 15, "produce"),
					g("Salt", 2, "spice"),
					g("Asparagus", 200, "produce")
				]
			},
			{
				day: "Sat",
				title: "Chimichurri Flank Steak with White Rice & Brussels Sprouts",
				steps: "Sear 255–285 g (9–10 oz) flank steak in 7 g (0.25 oz) oil (4 mins/side) and slice thin. Toss chopped parsley, cilantro, garlic, red wine vinegar, and remaining 7 g (0.25 oz) olive oil to spoon over steak; serve with 240 g (8.5 oz) cooked white rice and 235 g (8.3 oz) roasted Brussels sprouts.",
				ingredients: [
					g("Flank Steak", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Parsley", 10, "produce"),
					g("Cilantro", 10, "produce"),
					g("Garlic", 5, "produce"),
					g("Red Wine Vinegar", 10, "pantry"),
					g("White Rice", 240, "grain"),
					g("Brussels Sprouts", 235, "produce")
				]
			}
		]
	},
	{
		id: 15,
		theme: "Cajun & Creole",
		recipes: [
			{
				day: "Mon",
				title: "Blackened Chicken with Dirty Brown Rice, Peppers, Celery & Green Beans",
				steps: "Coat 255–285 g (9–10 oz) chicken breast in Cajun seasoning and salt; sear in 7 g (0.25 oz) olive oil (5 mins/side). Sauté 150 g (5.3 oz) diced bell peppers, celery, and onions in remaining 7 g (0.25 oz) oil for 4 mins, then toss with 290 g (10.2 oz) cooked brown rice and 120 g (4.2 oz) steamed green beans.",
				ingredients: [
					g("Chicken Breast", 270, "protein"),
					g("Cajun Seasoning", 3, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Bell Peppers", 50, "produce"),
					g("Celery", 50, "produce"),
					g("Onions", 50, "produce"),
					g("Brown Rice", 290, "grain"),
					g("Green Beans", 120, "produce")
				]
			},
			{
				day: "Tue",
				title: "Creole-Spiced Wild Salmon with Collard Greens & Jasmine Rice",
				steps: "Rub 255–285 g (9–10 oz) salmon with Creole seasoning, garlic powder, and salt; pan-sear in 7 g (0.25 oz) olive oil (4 mins/side). Sauté 280 g (9.9 oz) chopped collard greens or spinach with minced garlic in remaining 7 g (0.25 oz) oil; serve with 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Salmon Fillet", 270, "protein"),
					g("Creole Seasoning", 3, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Collard Greens", 280, "produce"),
					g("Garlic", 5, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Wed",
				title: "Cajun Sirloin with Skillet Yukon Potatoes & Zucchini",
				steps: "Dice 285 g (10 oz) Yukon gold potatoes and pan-roast in 7 g (0.25 oz) oil until golden (15 mins). Sear 255–285 g (9–10 oz) sirloin steak seasoned with black pepper, paprika, and garlic in remaining 7 g (0.25 oz) oil (4 mins/side); serve with 270 g (9.5 oz) roasted zucchini.",
				ingredients: [
					g("Yukon Gold Potatoes", 285, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Sirloin Steak", 270, "protein"),
					g("Black Pepper", 2, "spice"),
					g("Paprika", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Zucchini", 270, "produce")
				]
			},
			{
				day: "Thu",
				title: "Cajun Ground Turkey with Rigatoni & Cauliflower",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 14 g (0.5 oz) olive oil with 3 g (0.1 oz) Cajun spice and garlic (6 mins); toss with 210 g (7.4 oz) cooked rigatoni pasta, 185 g (6.5 oz) roasted cauliflower florets, and 60 g (2.1 oz) chicken broth.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Cajun Seasoning", 3, "spice"),
					g("Garlic", 5, "produce"),
					g("Rigatoni", 210, "grain"),
					g("Cauliflower", 185, "produce"),
					g("Chicken Broth", 60, "pantry")
				]
			},
			{
				day: "Fri",
				title: "Blackened Shrimp with Garlic Rice & Baby Spinach",
				steps: "Toss 255–285 g (9–10 oz) peeled shrimp in Cajun seasoning and salt; sear in 14 g (0.5 oz) butter/olive oil with minced garlic (2 mins/side) and a squeeze of lemon. Serve over 240 g (8.5 oz) cooked white rice with 270 g (9.5 oz) sautéed baby spinach.",
				ingredients: [
					g("Shrimp", 270, "protein"),
					g("Cajun Seasoning", 3, "spice"),
					g("Salt", 2, "spice"),
					g("Butter", 7, "pantry"),
					g("Olive Oil", 7, "pantry"),
					g("Garlic", 5, "produce"),
					g("Lemon", 15, "produce"),
					g("White Rice", 240, "grain"),
					g("Baby Spinach", 270, "produce")
				]
			},
			{
				day: "Sat",
				title: "Smoky Spice-Rubbed Pork Tenderloin with Sweet Potatoes & Asparagus",
				steps: "Rub 255–285 g (9–10 oz) pork tenderloin medallions with smoked paprika, cayenne, thyme, and salt; sear in 14 g (0.5 oz) olive oil (3–4 mins/side). Roast 285 g (10 oz) sweet potato cubes and 200 g (7 oz) asparagus spears at 425°F (20 mins).",
				ingredients: [
					g("Pork Tenderloin", 270, "protein"),
					g("Smoked Paprika", 2, "spice"),
					g("Cayenne", 1, "spice"),
					g("Thyme", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Sweet Potatoes", 285, "produce"),
					g("Asparagus", 200, "produce")
				]
			}
		]
	},
	{
		id: 16,
		theme: "Spanish & Iberian",
		recipes: [
			{
				day: "Mon",
				title: "Smoked Paprika Chicken with Saffron Rice, Peppers & Onions",
				steps: "Rub 255–285 g (9–10 oz) chicken thighs with 2 g (0.07 oz) smoked paprika, garlic powder, and salt; sear in 7 g (0.25 oz) olive oil (5–6 mins/side). Warm 240 g (8.5 oz) cooked rice with a pinch of turmeric/saffron and remaining 7 g (0.25 oz) oil; serve with 225 g (8 oz) roasted peppers and onions.",
				ingredients: [
					g("Chicken Thighs", 270, "protein"),
					g("Smoked Paprika", 2, "spice"),
					g("Garlic Powder", 1, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("White Rice", 240, "grain"),
					g("Saffron", .2, "spice"),
					g("Bell Peppers", 125, "produce"),
					g("Onions", 100, "produce")
				]
			},
			{
				day: "Tue",
				title: "Baked Cod with Spanish Patatas Bravas & Spinach",
				steps: "Cube 285 g (10 oz) baby potatoes and roast with 7 g (0.25 oz) olive oil, smoked paprika, and salt at 425°F (20 mins). Top 255–285 g (9–10 oz) cod fillet with garlic, parsley, lemon, and remaining 7 g (0.25 oz) oil; bake at 400°F for 12 mins alongside 270 g (9.5 oz) wilted spinach.",
				ingredients: [
					g("Baby Potatoes", 285, "produce"),
					g("Olive Oil", 14, "pantry"),
					g("Smoked Paprika", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Cod Fillet", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Parsley", 8, "produce"),
					g("Lemon", 15, "produce"),
					g("Spinach", 270, "produce")
				]
			},
			{
				day: "Wed",
				title: "Garlic-Herb Sirloin with Orzo & Green Beans",
				steps: "Pat 255–285 g (9–10 oz) sirloin dry, rub with minced garlic, oregano, and salt, and sear in 14 g (0.5 oz) olive oil (4 mins/side). Toss 210 g (7.4 oz) cooked orzo with pan drippings and serve alongside 185 g (6.5 oz) steamed green beans.",
				ingredients: [
					g("Sirloin Steak", 270, "protein"),
					g("Garlic", 5, "produce"),
					g("Oregano", 2, "spice"),
					g("Salt", 2, "spice"),
					g("Olive Oil", 14, "pantry"),
					g("Orzo", 210, "grain"),
					g("Green Beans", 185, "produce")
				]
			},
			{
				day: "Thu",
				title: "Spanish Turkey with Chickpeas, Zucchini & Jasmine Rice",
				steps: "Brown 255–285 g (9–10 oz) ground turkey in 14 g (0.5 oz) olive oil with smoked paprika, cumin, and garlic (6 mins); stir in 85 g (3 oz) canned chickpeas and 180 g (6.3 oz) diced zucchini for 4 mins. Serve over 240 g (8.5 oz) cooked jasmine rice.",
				ingredients: [
					g("Ground Turkey", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Smoked Paprika", 2, "spice"),
					g("Cumin", 2, "spice"),
					g("Garlic", 5, "produce"),
					g("Chickpeas", 85, "pantry"),
					g("Zucchini", 180, "produce"),
					g("Jasmine Rice", 240, "grain")
				]
			},
			{
				day: "Fri",
				title: "Spanish Garlic Shrimp with Rice & Roasted Broccoli",
				steps: "Sauté 255–285 g (9–10 oz) peeled shrimp in 14 g (0.5 oz) olive oil with 16 g (0.55 oz / 4 cloves) sliced garlic, red pepper flakes, and smoked paprika (2 mins/side) with a splash of lemon juice. Serve with 240 g (8.5 oz) cooked rice (or crusty sourdough) and 230 g (8.1 oz) roasted broccoli.",
				ingredients: [
					g("Shrimp", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Garlic", 16, "produce"),
					g("Red Pepper Flakes", 1, "spice"),
					g("Smoked Paprika", 1, "spice"),
					g("Lemon", 15, "produce"),
					g("White Rice", 240, "grain"),
					g("Broccoli", 230, "produce")
				]
			},
			{
				day: "Sat",
				title: "Sherry-Garlic Pork Tenderloin with Carrots & Quinoa",
				steps: "Sear 255–285 g (9–10 oz) pork tenderloin medallions in 7 g (0.25 oz) olive oil (3–4 mins/side); deglaze pan with 15 g (0.5 oz) sherry or red wine vinegar and garlic. Roast 230 g (8.1 oz) carrot coins in remaining 7 g (0.25 oz) oil at 425°F (18 mins); serve with 275 g (9.7 oz) cooked quinoa.",
				ingredients: [
					g("Pork Tenderloin", 270, "protein"),
					g("Olive Oil", 14, "pantry"),
					g("Sherry Vinegar", 15, "pantry"),
					g("Garlic", 5, "produce"),
					g("Carrots", 230, "produce"),
					g("Quinoa", 275, "grain")
				]
			}
		]
	}
].map((week) => ({
	...week,
	recipes: week.recipes.map((recipe) => ({
		...recipe,
		baseSteps: recipe.steps
	}))
}));
var ALL_RECIPES = WEEKS.flatMap((w) => w.recipes.map((r) => ({
	...r,
	weekId: w.id,
	theme: w.theme
})));
var WHEEL_COLORS = [
	"#e23d3d",
	"#ef6a2f",
	"#f0a202",
	"#d6c31a",
	"#8fbf2f",
	"#3dae4a",
	"#1aa37a",
	"#14b8a6",
	"#2a9dcf",
	"#3b6fe0",
	"#5b4de0",
	"#7a3fd4",
	"#b23bb8",
	"#d63a86",
	"#e23d63",
	"#c4532a"
];
function fmt(n) {
	const r = Math.round(n * 10) / 10;
	return Number.isInteger(r) ? String(r) : r.toFixed(1);
}
var STORAGE_KEY = "ride-fuel-v1";
var DEFAULT_STATE = {
	weekId: 1,
	mult: 1,
	mode: "week",
	scope: "all",
	spun: [],
	checks: {},
	minimized: {},
	spotlight: null
};
var CAT_LABEL = {
	protein: "Proteins",
	produce: "Produce",
	grain: "Grains & Starches",
	pantry: "Pantry & Oils",
	spice: "Spices & Seasonings"
};
var CAT_ORDER = [
	"protein",
	"produce",
	"grain",
	"pantry",
	"spice"
];
function loadState() {
	if (typeof window === "undefined") return DEFAULT_STATE;
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return DEFAULT_STATE;
		const parsed = JSON.parse(raw);
		return {
			...DEFAULT_STATE,
			...parsed
		};
	} catch {
		return DEFAULT_STATE;
	}
}
function polar(cx, cy, r, deg) {
	const rad = (deg - 90) * Math.PI / 180;
	return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}
function wedge(i, n, r) {
	const a0 = 360 / n * i;
	const a1 = 360 / n * (i + 1);
	const [x0, y0] = polar(160, 160, r, a0);
	const [x1, y1] = polar(160, 160, r, a1);
	return `M 160 160 L ${x0} ${y0} A ${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1} Z`;
}
function scaleText(steps, mult) {
	if (mult === 1) return steps;
	return steps.replace(/(\d+(?:\.\d+)?)\s*g\b/g, (_, n) => `${fmt(Number(n) * mult)} g`).replace(/(\d+(?:\.\d+)?)(?:–(\d+(?:\.\d+)?))?\s*oz\b/g, (_, a, b) => {
		const left = fmt(Number(a) * mult);
		if (!b) return `${left} oz`;
		return `${left}–${fmt(Number(b) * mult)} oz`;
	});
}
function Home() {
	const [state, setState] = (0, import_react.useState)(DEFAULT_STATE);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	const [spinning, setSpinning] = (0, import_react.useState)(false);
	const [rotation, setRotation] = (0, import_react.useState)(0);
	const [result, setResult] = (0, import_react.useState)(null);
	const rotRef = (0, import_react.useRef)(0);
	(0, import_react.useEffect)(() => {
		const saved = loadState();
		setState(saved);
		setHydrated(true);
	}, []);
	(0, import_react.useEffect)(() => {
		if (!hydrated) return;
		localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
	}, [state, hydrated]);
	const week = WEEKS[state.weekId - 1] ?? WEEKS[0];
	const segment = 360 / WEEKS.length;
	const shop = (0, import_react.useMemo)(() => {
		const map = /* @__PURE__ */ new Map();
		for (const recipe of week.recipes) for (const ing of recipe.ingredients) {
			const key = `${ing.cat}|${ing.name}`;
			const prev = map.get(key);
			if (prev) {
				prev.g += ing.g;
				prev.oz += ing.oz;
			} else map.set(key, {
				...ing,
				key
			});
		}
		const groups = CAT_ORDER.map((cat) => ({
			cat,
			label: CAT_LABEL[cat],
			items: [...map.values()].filter((i) => i.cat === cat).sort((a, b) => a.name.localeCompare(b.name))
		})).filter((g) => g.items.length > 0);
		return {
			groups,
			total: groups.reduce((n, g) => n + g.items.length, 0),
			checked: groups.reduce((n, g) => n + g.items.filter((i) => state.checks[`${state.weekId}|${state.mult}|${i.key}`]).length, 0)
		};
	}, [
		week,
		state.checks,
		state.weekId,
		state.mult
	]);
	function patch(partial) {
		setState((s) => ({
			...s,
			...partial
		}));
	}
	function spin() {
		if (spinning) return;
		setSpinning(true);
		const idx = Math.floor(Math.random() * WEEKS.length);
		const chosen = WEEKS[idx];
		const jitter = (Math.random() - .5) * (segment * .55);
		const current = rotRef.current;
		const normalized = (current % 360 + 360) % 360;
		let delta = (360 - (idx * segment + segment / 2) + jitter + 360) % 360 - normalized;
		if (delta < 0) delta += 360;
		const next = current + 360 * (5 + Math.floor(Math.random() * 2)) + delta;
		rotRef.current = next;
		setRotation(next);
		window.setTimeout(() => {
			const spun = state.spun.includes(chosen.id) ? state.spun : [...state.spun, chosen.id];
			if (state.mode === "week") {
				setState((s) => ({
					...s,
					weekId: chosen.id,
					spun,
					spotlight: null
				}));
				setResult(chosen.theme);
			} else {
				const pool = state.scope === "category" ? ALL_RECIPES.filter((r) => r.weekId === (state.weekId || chosen.id)) : ALL_RECIPES;
				const pick = pool[Math.floor(Math.random() * pool.length)];
				const weekId = state.scope === "category" ? state.weekId : pick.weekId;
				setState((s) => ({
					...s,
					weekId,
					spun: s.spun.includes(weekId) ? s.spun : [...s.spun, weekId],
					spotlight: `${weekId}-${pick.day}`
				}));
				setResult(pick.title);
			}
			setSpinning(false);
		}, 4200);
	}
	function pickDinner() {
		const pool = state.scope === "category" ? ALL_RECIPES.filter((r) => r.weekId === state.weekId) : ALL_RECIPES;
		const pick = pool[Math.floor(Math.random() * pool.length)];
		setState((s) => ({
			...s,
			weekId: pick.weekId,
			spotlight: `${pick.weekId}-${pick.day}`,
			spun: s.spun.includes(pick.weekId) ? s.spun : [...s.spun, pick.weekId]
		}));
		setResult(pick.title);
		document.getElementById(`card-${pick.weekId}-${pick.day}`)?.scrollIntoView({
			behavior: "smooth",
			block: "center"
		});
	}
	function checkKey(itemKey) {
		return `${state.weekId}|${state.mult}|${itemKey}`;
	}
	const dinnerMacros = {
		kcal: 930 * state.mult,
		p: 48 * state.mult,
		c: 130 * state.mult
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "mx-auto min-h-screen w-full max-w-lg px-4 pb-16 pt-5",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "mb-5",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-xs font-semibold tracking-[0.18em] text-primary uppercase",
						children: "100–200 miles / week"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "font-display text-4xl leading-none text-fg",
						children: "Ride Fuel"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "mt-2 text-sm leading-relaxed text-muted",
						children: [
							"Daily target ",
							fmt(DAILY_KCAL),
							" kcal · ",
							fmt(138),
							" g protein · ",
							fmt(318),
							" g carbs ·",
							" ",
							fmt(60),
							" g fat · ",
							fmt(41),
							" g fiber, plus on-bike fuel. Dinner formula at 1x is ~930 kcal, 48 g protein, 130 g carbs."
						]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "rounded-2xl border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => patch({
								mode: "week",
								spotlight: null
							}),
							className: `min-h-11 rounded-xl px-3 text-sm font-semibold ${state.mode === "week" ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg"}`,
							children: "Weekly spin"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => patch({ mode: "dinner" }),
							className: `min-h-11 rounded-xl px-3 text-sm font-semibold ${state.mode === "dinner" ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg"}`,
							children: "Single dinner"
						})]
					}),
					state.mode === "dinner" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-3 grid grid-cols-2 gap-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => patch({ scope: "all" }),
							className: `min-h-11 rounded-xl px-3 text-sm font-semibold ${state.scope === "all" ? "bg-fg text-bg" : "bg-surface-2 text-muted"}`,
							children: "All 96 recipes"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: () => patch({ scope: "category" }),
							className: `min-h-11 rounded-xl px-3 text-sm font-semibold ${state.scope === "category" ? "bg-fg text-bg" : "bg-surface-2 text-muted"}`,
							children: "This category"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "relative mx-auto mb-4 aspect-square w-full max-w-[340px]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "absolute top-0 left-1/2 z-10 -translate-x-1/2",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "h-0 w-0 border-x-[10px] border-t-[16px] border-x-transparent border-t-fg" })
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("svg", {
							viewBox: "0 0 320 320",
							className: "spin-disc h-full w-full drop-shadow-lg",
							style: {
								transform: `rotate(${rotation}deg)`,
								transition: spinning ? "transform 4.1s cubic-bezier(0.12, 0.7, 0.12, 1)" : "none"
							},
							"aria-hidden": true,
							children: [
								WEEKS.map((w, i) => {
									const mid = i * segment + segment / 2;
									const [lx, ly] = polar(160, 160, 108, mid);
									return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("g", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", {
										d: wedge(i, 16, 152),
										fill: WHEEL_COLORS[i],
										stroke: "#1a1612",
										strokeWidth: "1.5"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("text", {
										x: lx,
										y: ly,
										fill: "#1a1612",
										fontSize: "13",
										fontWeight: "700",
										textAnchor: "middle",
										dominantBaseline: "middle",
										transform: `rotate(${mid}, ${lx}, ${ly})`,
										children: w.id
									})] }, w.id);
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "160",
									cy: "160",
									r: "28",
									fill: "#1a1612"
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("circle", {
									cx: "160",
									cy: "160",
									r: "22",
									fill: "#e07a3d"
								})
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: spin,
						disabled: spinning,
						className: "min-h-12 w-full rounded-xl bg-primary text-base font-bold text-primary-fg disabled:opacity-60",
						children: spinning ? "Spinning…" : state.mode === "week" ? "Spin a category" : "Spin for a dinner"
					}),
					state.mode === "dinner" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						type: "button",
						onClick: pickDinner,
						className: "mt-2 min-h-11 w-full rounded-xl bg-surface-2 text-sm font-semibold text-fg",
						children: "Pick without the wheel"
					}),
					result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-sm font-semibold text-fg",
						children: result
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4 flex items-center justify-between gap-3 text-xs text-muted",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
							"Spun ",
							state.spun.length,
							" / 16 categories"
						] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-lg px-3 font-semibold text-fg underline decoration-border underline-offset-4",
							onClick: () => patch({ spun: [] }),
							children: "Reset spun"
						})]
					}),
					result && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-center text-sm font-semibold text-fg",
						children: result
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ol", {
						className: "mt-4 grid grid-cols-1 gap-1.5",
						children: WEEKS.map((w) => {
							const active = state.weekId === w.id;
							const spun = state.spun.includes(w.id);
							return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "button",
								onClick: () => patch({
									weekId: w.id,
									spotlight: null
								}),
								className: `flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-left text-sm font-semibold ${active ? "text-bg" : "bg-surface-2 text-fg"}`,
								style: active ? { background: WHEEL_COLORS[w.id - 1] } : void 0,
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "grid size-7 shrink-0 place-items-center rounded-full text-xs font-bold text-bg",
										style: {
											background: active ? "#1a1612" : WHEEL_COLORS[w.id - 1],
											color: active ? "#f4efe6" : "#1a1612"
										},
										children: w.id
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "flex-1",
										children: w.theme
									}),
									spun && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: `text-xs ${active ? "text-bg" : "text-done"}`,
										children: "Spun"
									})
								]
							}) }, w.id);
						})
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 rounded-2xl border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-end justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-xs font-semibold tracking-[0.16em] text-primary uppercase",
							children: ["Category ", week.id]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl leading-tight text-fg",
							children: week.theme
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-right text-xs text-muted",
							children: [
								"Dinner ",
								fmt(dinnerMacros.kcal),
								" kcal",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								fmt(dinnerMacros.p),
								" g P · ",
								fmt(dinnerMacros.c),
								" g C"
							]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-2 text-sm text-muted",
						children: "Portion multiplier scales every gram and ounce, plus dinner macros."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 grid grid-cols-4 gap-2",
						children: [
							1,
							2,
							3,
							4
						].map((n) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
							type: "button",
							onClick: () => patch({ mult: n }),
							className: `min-h-11 rounded-xl text-sm font-bold ${state.mult === n ? "bg-primary text-primary-fg" : "bg-surface-2 text-fg"}`,
							children: [n, "x"]
						}, n))
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-4 space-y-3",
				children: [week.recipes.map((recipe) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(RecipeCard, {
					recipe,
					weekId: week.id,
					mult: state.mult,
					minimized: !!state.minimized[`${week.id}-${recipe.day}`],
					spotlight: state.spotlight === `${week.id}-${recipe.day}`,
					onToggle: () => setState((s) => {
						const key = `${week.id}-${recipe.day}`;
						return {
							...s,
							minimized: {
								...s.minimized,
								[key]: !s.minimized[key]
							}
						};
					})
				}, recipe.day)), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
					className: "rounded-2xl border border-dashed border-border bg-surface-2 p-4",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "text-xs font-semibold tracking-[0.16em] text-primary uppercase",
							children: "Sunday"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "font-display text-xl text-fg",
							children: "Open Recipe Night"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm leading-relaxed text-muted",
							children: "Your choice of dinner recipe. Keep Sunday daytime oats, smoothie, and hummus plate on plan."
						})
					]
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "mt-5 rounded-2xl border border-border bg-surface p-4",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-start justify-between gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
							className: "font-display text-2xl text-fg",
							children: "Shopping list"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "text-sm text-muted",
							children: [
								week.theme,
								" · ",
								state.mult,
								"x · ",
								shop.checked,
								"/",
								shop.total,
								" checked"
							]
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							type: "button",
							className: "min-h-11 rounded-xl bg-surface-2 px-3 text-sm font-semibold text-fg",
							onClick: () => {
								setState((s) => {
									const checks = { ...s.checks };
									const prefix = `${s.weekId}|${s.mult}|`;
									for (const key of Object.keys(checks)) if (key.startsWith(prefix)) delete checks[key];
									return {
										...s,
										checks
									};
								});
							},
							children: "Reset checks"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-3 h-1.5 overflow-hidden rounded-full bg-surface-2",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "h-full bg-done",
							style: { width: shop.total ? `${shop.checked / shop.total * 100}%` : "0%" }
						})
					}),
					shop.groups.map((group) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-xs font-bold tracking-[0.14em] text-primary uppercase",
							children: group.label
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-1",
							children: group.items.map((item) => {
								const id = checkKey(item.key);
								const on = !!state.checks[id];
								return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("li", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
									className: "flex min-h-11 items-center gap-3 border-b border-border py-2",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: on,
											onChange: () => setState((s) => ({
												...s,
												checks: {
													...s.checks,
													[id]: !s.checks[id]
												}
											})),
											className: "size-5 accent-[var(--color-done)]"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
											className: `flex-1 text-sm ${on ? "text-muted line-through" : "text-fg"}`,
											children: item.name
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
											className: `text-xs tabular-nums ${on ? "text-muted line-through" : "text-muted"}`,
											children: [
												fmt(item.g * state.mult),
												" g · ",
												fmt(item.oz * state.mult),
												" oz"
											]
										})
									]
								}) }, item.key);
							})
						})]
					}, group.cat))
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-center text-xs leading-relaxed text-muted",
				children: "Informational only. For medical advice or diagnosis, consult a professional. Companion ride schedule, Sunday prep, hummus, and full shopping lists live in File 1."
			})
		]
	});
}
function RecipeCard({ recipe, weekId, mult, minimized, spotlight, onToggle }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		id: `card-${weekId}-${recipe.day}`,
		className: `rounded-2xl border bg-surface p-4 ${spotlight ? "border-primary" : "border-border"}`,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-start justify-between gap-3",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-xs font-semibold tracking-[0.16em] text-primary uppercase",
				children: recipe.day
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: `font-display text-xl leading-snug text-fg ${minimized ? "text-base" : ""}`,
				children: recipe.title
			})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
				type: "button",
				onClick: onToggle,
				className: "min-h-11 shrink-0 rounded-xl bg-surface-2 px-3 text-xs font-bold text-fg",
				children: minimized ? "Expand" : "Done / Minimize"
			})]
		}), !minimized && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-3 text-sm leading-relaxed text-fg",
			children: scaleText(recipe.baseSteps, mult)
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
			className: "mt-3 space-y-1",
			children: recipe.ingredients.map((ing) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
				className: "flex justify-between gap-3 text-sm",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-fg",
					children: ing.name
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "shrink-0 text-muted tabular-nums",
					children: [
						fmt(ing.g * mult),
						" g · ",
						fmt(ing.oz * mult),
						" oz"
					]
				})]
			}, ing.name))
		})] })]
	});
}
//#endregion
export { Home as component };
