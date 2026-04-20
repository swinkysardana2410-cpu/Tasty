// Recipe database organized by category.
// diet: "veg" | "non-veg" | "vegan"

const DATABASE = {
  recipe: {
    soup: {
      title: "Soups for Every Occasion",
      blurb: `Who says soups are only for when you're sick? We've got the perfect soup recipes for every occasion. Whip up our flavor-packed <span class="recipe-highlight">Taco Soup</span> for a refreshing punch. Need a delicious soup to start off a fancy dinner party? Test out our favorite, a cheesy <span class="recipe-highlight">Broccoli Cheddar</span>! The hardest part? Picking out which soup to try. Try 'em out and choose your favorite.`,
      tiles: [
        { name: "Taco Soup", desc: "Bold, hearty, and spiced just right.", img: "https://www.themealdb.com/images/media/meals/uuqvwu1504629254.jpg", time: "35 min", difficulty: "Easy", rating: 4.7, diet: "non-veg" },
        { name: "Broccoli Cheddar", desc: "Creamy, cheesy comfort in a bowl.", img: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg", time: "40 min", difficulty: "Easy", rating: 4.9, diet: "veg" },
        { name: "Tomato Soup", desc: "Classic, silky, pairs with grilled cheese.", img: "https://www.themealdb.com/images/media/meals/vptqpw1511639685.jpg", time: "30 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Chicken Noodle", desc: "The original feel-good bowl.", img: "https://www.themealdb.com/images/media/meals/58oia61564916529.jpg", time: "50 min", difficulty: "Medium", rating: 4.8, diet: "non-veg" }
      ]
    },
    pasta: {
      title: "Pasta Night, Every Night",
      blurb: `Twirl your way into dinner bliss. Our classic <span class="recipe-highlight">Spaghetti Bolognese</span> is a weeknight hero, and if you're craving something creamy, <span class="recipe-highlight">Fettuccine Alfredo</span> will ruin restaurants for you forever. Feeling fancy? Our <span class="recipe-highlight">Lasagne</span> stacks up to any nonna's. Boil, twirl, devour.`,
      tiles: [
        { name: "Spaghetti Bolognese", desc: "Rich, meaty, timeless.", img: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg", time: "45 min", difficulty: "Easy", rating: 4.8, diet: "non-veg" },
        { name: "Fettuccine Alfredo", desc: "Pure creamy indulgence.", img: "https://www.themealdb.com/images/media/meals/uquqtu1511178042.jpg", time: "25 min", difficulty: "Easy", rating: 4.7, diet: "veg" },
        { name: "Lasagne", desc: "Layered love in every bite.", img: "https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg", time: "90 min", difficulty: "Medium", rating: 4.9, diet: "non-veg" },
        { name: "Pad See Ew", desc: "A Thai pasta twist worth trying.", img: "https://www.themealdb.com/images/media/meals/uuuspp1511297945.jpg", time: "30 min", difficulty: "Medium", rating: 4.6, diet: "non-veg" }
      ]
    },
    salad: {
      title: "Salads That Don't Feel Like Salads",
      blurb: `Forget sad desk lunches. A crunchy <span class="recipe-highlight">Greek Salad</span> transports you straight to Santorini, while our <span class="recipe-highlight">Chickpea Fajita</span> bowls pack a punch. Toss, drizzle, done — healthy never tasted this good.`,
      tiles: [
        { name: "Greek Salad", desc: "Feta, olives, sunshine in a bowl.", img: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg", time: "15 min", difficulty: "Easy", rating: 4.7, diet: "veg" },
        { name: "KFC Chicken Salad", desc: "Crunchy, savory, satisfying.", img: "https://www.themealdb.com/images/media/meals/xqrpuv1511815755.jpg", time: "25 min", difficulty: "Easy", rating: 4.5, diet: "non-veg" },
        { name: "Chickpea Fajita", desc: "Protein-packed and zesty.", img: "https://www.themealdb.com/images/media/meals/tvtxpq1511464705.jpg", time: "20 min", difficulty: "Easy", rating: 4.6, diet: "vegan" }
      ]
    },
    dessert: {
      title: "Sweet Treats Worth the Calories",
      blurb: `Life's short — eat dessert first. Sink your teeth into a gooey <span class="recipe-highlight">Chocolate Gateau</span>, or go classic with warm <span class="recipe-highlight">Apple Frangipan Tart</span>. For the chocolate fanatics, our <span class="recipe-highlight">Chocolate Avocado Mousse</span> is a sneaky healthy win. Preheat that oven.`,
      tiles: [
        { name: "Chocolate Gateau", desc: "Decadent, rich, utterly gooey.", img: "https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg", time: "60 min", difficulty: "Medium", rating: 4.9, diet: "veg" },
        { name: "Apple Frangipan Tart", desc: "Buttery, fruity, French charm.", img: "https://www.themealdb.com/images/media/meals/wxywrq1468235067.jpg", time: "75 min", difficulty: "Hard", rating: 4.8, diet: "veg" },
        { name: "Chocolate Avocado Mousse", desc: "Secretly healthy, totally dreamy.", img: "https://www.themealdb.com/images/media/meals/uttuxy1511382180.jpg", time: "15 min", difficulty: "Easy", rating: 4.5, diet: "vegan" },
        { name: "Banana Pancakes", desc: "Fluffy breakfast-dessert hybrid.", img: "https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg", time: "20 min", difficulty: "Easy", rating: 4.7, diet: "veg" }
      ]
    },
    breakfast: {
      title: "Mornings, Upgraded",
      blurb: `Skip the sad cereal. Stack up fluffy <span class="recipe-highlight">Banana Pancakes</span> drizzled with maple, or whip up a savory <span class="recipe-highlight">Breakfast Potatoes</span> skillet. Weekend brunch calls for our showstopping <span class="recipe-highlight">Full English Breakfast</span>. Rise and dine.`,
      tiles: [
        { name: "Banana Pancakes", desc: "Golden, fluffy, maple-kissed.", img: "https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg", time: "20 min", difficulty: "Easy", rating: 4.8, diet: "veg" },
        { name: "Breakfast Potatoes", desc: "Crispy edges, herby, addictive.", img: "https://www.themealdb.com/images/media/meals/1550441882.jpg", time: "30 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Full English Breakfast", desc: "The ultimate weekend spread.", img: "https://www.themealdb.com/images/media/meals/utxryw1511741139.jpg", time: "45 min", difficulty: "Medium", rating: 4.7, diet: "non-veg" }
      ]
    },
    chicken: {
      title: "Chicken Dinners Done Right",
      blurb: `From weeknight quick to dinner-party impressive, chicken is the MVP. Try <span class="recipe-highlight">Brown Stew Chicken</span> for Caribbean flair, keep it cozy with <span class="recipe-highlight">Chicken Alfredo Primavera</span>, or spice things up with <span class="recipe-highlight">Chicken Handi</span>.`,
      tiles: [
        { name: "Brown Stew Chicken", desc: "Caribbean warmth in a bowl.", img: "https://www.themealdb.com/images/media/meals/sypxpx1515365095.jpg", time: "60 min", difficulty: "Medium", rating: 4.8, diet: "non-veg" },
        { name: "Chicken Alfredo Primavera", desc: "Creamy pasta, tender chicken.", img: "https://www.themealdb.com/images/media/meals/syqypv1486981727.jpg", time: "35 min", difficulty: "Easy", rating: 4.7, diet: "non-veg" },
        { name: "Chicken Handi", desc: "Aromatic, spiced, unforgettable.", img: "https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg", time: "50 min", difficulty: "Medium", rating: 4.9, diet: "non-veg" }
      ]
    }
  },

  plan: {
    "weeknight dinners": {
      title: "5-Day Weeknight Dinner Plan",
      blurb: `No more 6pm "what's for dinner" panic. Monday kicks off with quick <span class="recipe-highlight">Spaghetti Bolognese</span>, Tuesday's a breezy <span class="recipe-highlight">Greek Salad</span>, Wednesday cozies up with <span class="recipe-highlight">Broccoli Cheddar Soup</span>, Thursday spices it up with <span class="recipe-highlight">Brown Stew Chicken</span>, and Friday earns a sweet <span class="recipe-highlight">Chocolate Gateau</span>. Weeknights, reclaimed.`,
      tiles: [
        { name: "Mon — Spaghetti Bolognese", desc: "Weeknight win.", img: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg", time: "45 min", difficulty: "Easy", rating: 4.8, diet: "non-veg" },
        { name: "Tue — Greek Salad", desc: "Light, fresh, fast.", img: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg", time: "15 min", difficulty: "Easy", rating: 4.7, diet: "veg" },
        { name: "Wed — Broccoli Cheddar Soup", desc: "Cozy midweek hug.", img: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg", time: "40 min", difficulty: "Easy", rating: 4.9, diet: "veg" },
        { name: "Thu — Brown Stew Chicken", desc: "Spice up the week.", img: "https://www.themealdb.com/images/media/meals/sypxpx1515365095.jpg", time: "60 min", difficulty: "Medium", rating: 4.8, diet: "non-veg" },
        { name: "Fri — Chocolate Gateau", desc: "You made it — celebrate.", img: "https://www.themealdb.com/images/media/meals/tqtywx1468317395.jpg", time: "60 min", difficulty: "Medium", rating: 4.9, diet: "veg" }
      ]
    },
    "meal prep": {
      title: "Sunday Meal Prep Plan",
      blurb: `Prep once, eat all week. Batch a big pot of <span class="recipe-highlight">Taco Soup</span> (freezer-friendly!), roast sheet pans of <span class="recipe-highlight">Breakfast Potatoes</span>, and portion <span class="recipe-highlight">Chickpea Fajita</span> bowls. Your future self will thank you.`,
      tiles: [
        { name: "Taco Soup (big batch)", desc: "Freezes beautifully.", img: "https://www.themealdb.com/images/media/meals/uuqvwu1504629254.jpg", time: "45 min", difficulty: "Easy", rating: 4.7, diet: "non-veg" },
        { name: "Breakfast Potatoes", desc: "Reheat in 5 minutes.", img: "https://www.themealdb.com/images/media/meals/1550441882.jpg", time: "30 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Chickpea Fajita Bowls", desc: "Portion and stack.", img: "https://www.themealdb.com/images/media/meals/tvtxpq1511464705.jpg", time: "25 min", difficulty: "Easy", rating: 4.6, diet: "vegan" }
      ]
    },
    "weekend brunch": {
      title: "Weekend Brunch, Leveled Up",
      blurb: `Lazy mornings deserve better than cereal. Stack fluffy <span class="recipe-highlight">Banana Pancakes</span> with maple and berries, plate up our showstopping <span class="recipe-highlight">Full English Breakfast</span>, and round it out with crispy <span class="recipe-highlight">Breakfast Potatoes</span>. Pour the coffee — brunch is served.`,
      tiles: [
        { name: "Banana Pancakes", desc: "Fluffy, maple-kissed weekend staple.", img: "https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg", time: "20 min", difficulty: "Easy", rating: 4.8, diet: "veg" },
        { name: "Full English Breakfast", desc: "The ultimate showstopping spread.", img: "https://www.themealdb.com/images/media/meals/utxryw1511741139.jpg", time: "45 min", difficulty: "Medium", rating: 4.7, diet: "non-veg" },
        { name: "Breakfast Potatoes", desc: "Crispy edges, herby, addictive.", img: "https://www.themealdb.com/images/media/meals/1550441882.jpg", time: "30 min", difficulty: "Easy", rating: 4.6, diet: "vegan" }
      ]
    },
    "kids breakfast": {
      title: "School-Morning Breakfasts",
      blurb: `Fuel up tiny humans without the chaos. Flip quick <span class="recipe-highlight">Banana Pancakes</span> (freeze extras for tomorrow), crisp up <span class="recipe-highlight">Breakfast Potatoes</span> on a sheet pan, and sneak in <span class="recipe-highlight">Chocolate Avocado Mousse</span> as a secret-healthy treat. Kid-approved, parent-sane.`,
      tiles: [
        { name: "Banana Pancakes", desc: "15-min, freezer-friendly, kid-approved.", img: "https://www.themealdb.com/images/media/meals/sywswr1511383814.jpg", time: "15 min", difficulty: "Easy", rating: 4.8, diet: "veg" },
        { name: "Breakfast Potatoes", desc: "Crispy bites they'll devour.", img: "https://www.themealdb.com/images/media/meals/1550441882.jpg", time: "25 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Chocolate Avocado Mousse", desc: "Secretly healthy chocolate breakfast.", img: "https://www.themealdb.com/images/media/meals/uttuxy1511382180.jpg", time: "15 min", difficulty: "Easy", rating: 4.5, diet: "vegan" }
      ]
    },
    "lunch bowls": {
      title: "5-Day Lunch Bowl Rotation",
      blurb: `Desk lunches, reinvented. Monday's vibrant <span class="recipe-highlight">Chickpea Fajita</span> packs protein and zing, Tuesday's <span class="recipe-highlight">Greek Salad</span> transports you to Santorini, Wednesday warms up with <span class="recipe-highlight">Broccoli Cheddar Soup</span>, Thursday indulges in <span class="recipe-highlight">Chicken Alfredo Primavera</span>, and Friday cozies up to <span class="recipe-highlight">Tomato Soup</span>. Lunchtime, solved.`,
      tiles: [
        { name: "Mon — Chickpea Fajita", desc: "Protein-packed, zesty, vegan.", img: "https://www.themealdb.com/images/media/meals/tvtxpq1511464705.jpg", time: "20 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Tue — Greek Salad", desc: "Feta, olives, pure sunshine.", img: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg", time: "15 min", difficulty: "Easy", rating: 4.7, diet: "veg" },
        { name: "Wed — Broccoli Cheddar Soup", desc: "Cheesy midweek comfort.", img: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg", time: "40 min", difficulty: "Easy", rating: 4.9, diet: "veg" },
        { name: "Thu — Chicken Alfredo Primavera", desc: "Creamy, hearty, satisfying.", img: "https://www.themealdb.com/images/media/meals/syqypv1486981727.jpg", time: "35 min", difficulty: "Easy", rating: 4.7, diet: "non-veg" },
        { name: "Fri — Tomato Soup", desc: "Silky, classic, pairs with toast.", img: "https://www.themealdb.com/images/media/meals/vptqpw1511639685.jpg", time: "30 min", difficulty: "Easy", rating: 4.6, diet: "vegan" }
      ]
    },
    "lunch meal prep": {
      title: "Sunday Lunch Meal Prep",
      blurb: `One Sunday, five lunches sorted. Big-batch <span class="recipe-highlight">Chickpea Fajita</span> bowls (portion and stack), simmer a pot of <span class="recipe-highlight">Broccoli Cheddar Soup</span> (freezes great), and keep a tub of <span class="recipe-highlight">Chicken Handi</span> ready to reheat. Your 1pm self will high-five you.`,
      tiles: [
        { name: "Chickpea Fajita Bowls", desc: "Portion, stack, grab-and-go.", img: "https://www.themealdb.com/images/media/meals/tvtxpq1511464705.jpg", time: "25 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Broccoli Cheddar Soup", desc: "Freezes beautifully.", img: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg", time: "40 min", difficulty: "Easy", rating: 4.9, diet: "veg" },
        { name: "Chicken Handi", desc: "Reheats like a dream.", img: "https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg", time: "50 min", difficulty: "Medium", rating: 4.9, diet: "non-veg" },
        { name: "Greek Salad", desc: "Pre-chop, dress fresh daily.", img: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg", time: "15 min", difficulty: "Easy", rating: 4.7, diet: "veg" }
      ]
    }
  },

  ingredient: {
    chicken: {
      title: "Cooking with Chicken",
      blurb: `Chicken: the ultimate blank canvas. Go bold with <span class="recipe-highlight">Brown Stew Chicken</span>, comforting with <span class="recipe-highlight">Chicken Alfredo Primavera</span>, or aromatic with <span class="recipe-highlight">Chicken Handi</span>. One bird, endless dinners.`,
      tiles: [
        { name: "Brown Stew Chicken", desc: "Bold Caribbean flavors.", img: "https://www.themealdb.com/images/media/meals/sypxpx1515365095.jpg", time: "60 min", difficulty: "Medium", rating: 4.8, diet: "non-veg" },
        { name: "Chicken Alfredo Primavera", desc: "Creamy comfort classic.", img: "https://www.themealdb.com/images/media/meals/syqypv1486981727.jpg", time: "35 min", difficulty: "Easy", rating: 4.7, diet: "non-veg" },
        { name: "Chicken Handi", desc: "Rich, spiced, aromatic.", img: "https://www.themealdb.com/images/media/meals/wyxwsp1486979827.jpg", time: "50 min", difficulty: "Medium", rating: 4.9, diet: "non-veg" }
      ]
    },
    tomato: {
      title: "Tomato: The Kitchen Superstar",
      blurb: `Juicy, acidic, and endlessly versatile. Simmer it into silky <span class="recipe-highlight">Tomato Soup</span>, toss it into a vibrant <span class="recipe-highlight">Greek Salad</span>, or let it star in <span class="recipe-highlight">Spaghetti Bolognese</span>. Summer's gift to every kitchen.`,
      tiles: [
        { name: "Tomato Soup", desc: "Silky, classic, comforting.", img: "https://www.themealdb.com/images/media/meals/vptqpw1511639685.jpg", time: "30 min", difficulty: "Easy", rating: 4.6, diet: "vegan" },
        { name: "Greek Salad", desc: "Fresh tomatoes shine here.", img: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg", time: "15 min", difficulty: "Easy", rating: 4.7, diet: "veg" },
        { name: "Spaghetti Bolognese", desc: "Slow-simmered tomato magic.", img: "https://www.themealdb.com/images/media/meals/sutysw1468247559.jpg", time: "45 min", difficulty: "Easy", rating: 4.8, diet: "non-veg" }
      ]
    },
    cheese: {
      title: "Say Cheese!",
      blurb: `Melt it, shred it, wedge it. Dive into cheesy <span class="recipe-highlight">Broccoli Cheddar Soup</span>, stretch mozzarella in <span class="recipe-highlight">Lasagne</span>, or crumble feta over a crisp <span class="recipe-highlight">Greek Salad</span>. There's no such thing as too much cheese.`,
      tiles: [
        { name: "Broccoli Cheddar Soup", desc: "Cheesy, creamy, iconic.", img: "https://www.themealdb.com/images/media/meals/tkxquw1628771028.jpg", time: "40 min", difficulty: "Easy", rating: 4.9, diet: "veg" },
        { name: "Lasagne", desc: "Layers of mozzarella bliss.", img: "https://www.themealdb.com/images/media/meals/wtsvxx1511296896.jpg", time: "90 min", difficulty: "Medium", rating: 4.9, diet: "non-veg" },
        { name: "Greek Salad", desc: "Feta makes it feast.", img: "https://www.themealdb.com/images/media/meals/ysxwuq1487323065.jpg", time: "15 min", difficulty: "Easy", rating: 4.7, diet: "veg" }
      ]
    }
  }
};
