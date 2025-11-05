import { NextResponse } from 'next/server';

const DOC_ID = '151GenFYBsUXWVLgS6OEDNuUHvH6V9cIvxQt50BWx_ZQ';

interface Recipe {
  id: string;
  name: string;
  description: string;
  prepTime: string;
  cookTime: string;
  servings: number;
  difficulty: "Easy" | "Medium" | "Hard";
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

function parseRecipesFromText(text: string): Recipe[] {
  const recipes: Recipe[] = [];
  
  // Clean up the text
  const cleanedText = text
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    .replace(/\n{3,}/g, '\n\n');
  
  const lines = cleanedText.split('\n').map(line => line.trim()).filter(line => line.length > 0);
  
  let currentRecipe: Partial<Recipe> | null = null;
  let inProcedure = false;
  let recipeCounter = 0;
  
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const lowerLine = line.toLowerCase();
    
    // Skip empty lines
    if (line.length < 2) continue;
    
    // Detect recipe start - look for "Recipe X:" pattern
    const recipeMatch = line.match(/^Recipe\s+\d+:\s*(.+)$/i);
    if (recipeMatch) {
      // Save previous recipe if exists
      if (currentRecipe && currentRecipe.name) {
        if (currentRecipe.ingredients?.length || currentRecipe.instructions?.length) {
          recipes.push({
            id: currentRecipe.id || recipeCounter.toString(),
            name: currentRecipe.name,
            description: currentRecipe.description || currentRecipe.name,
            prepTime: currentRecipe.prepTime || '30 min',
            cookTime: currentRecipe.cookTime || '60 days',
            servings: currentRecipe.servings || 10,
            difficulty: currentRecipe.difficulty || 'Medium',
            ingredients: currentRecipe.ingredients || [],
            instructions: currentRecipe.instructions || [],
            tags: currentRecipe.tags || []
          });
        }
      }
      
      // Start new recipe
      recipeCounter++;
      const recipeName = recipeMatch[1].trim();
      currentRecipe = {
        id: recipeCounter.toString(),
        name: recipeName,
        description: recipeName,
        prepTime: '30 min',
        cookTime: '60 days',
        servings: 10, // Default based on "10 Kilos"
        difficulty: 'Hard' as const,
        ingredients: [],
        instructions: [],
        tags: []
      };
      inProcedure = false;
      continue;
    }
    
    if (!currentRecipe) {
      // Skip content before first recipe
      continue;
    }
    
    // Detect procedure section
    if (lowerLine.includes('procedure:')) {
      inProcedure = true;
      continue;
    }
    
    // If we're in procedure, collect instructions
    if (inProcedure) {
      // Check if we hit a new recipe
      const nextRecipeMatch = line.match(/^Recipe\s+\d+:/i);
      if (nextRecipeMatch) {
        // Process will be handled in next iteration
        continue;
      }
      
      // Skip section headers that are just labels
      if (lowerLine.includes('procedure:') || lowerLine.length < 5) {
        continue;
      }
      
      // Collect instruction lines
      const instruction = line
        .replace(/^\d+[.)]\s*/, '')
        .replace(/^[-•*]\s*/, '')
        .trim();
      
      if (instruction && instruction.length > 10) {
        if (!currentRecipe.instructions) {
          currentRecipe.instructions = [];
        }
        currentRecipe.instructions.push(instruction);
      }
      continue;
    }
    
    // Before procedure, collect ingredients
    // Look for ingredient-like lines (containing measurements, units, etc.)
    const hasMeasurement = /(\d+\s*(?:gram|kg|kilo|ml|liter|bottle|jar|teaspoon|tbsp|cup|gram|grams|kilograms|kilograms))/i.test(line);
    const hasIngredient = /(pork|salt|pepper|wine|garlic|paprika|chili|pimento|fennel|fat|meat)/i.test(line);
    
    if (hasMeasurement || hasIngredient) {
      // Skip if it's clearly a header
      if (lowerLine.includes('recipe') || lowerLine.includes('procedure') || 
          lowerLine.includes('ingredients:')) {
        continue;
      }
      
      // Extract ingredient
      const ingredient = line
        .replace(/^[-•*]\s*/, '')
        .replace(/^\d+[.)]\s*/, '')
        .trim();
      
      if (ingredient && ingredient.length > 3) {
        if (!currentRecipe.ingredients) {
          currentRecipe.ingredients = [];
        }
        currentRecipe.ingredients.push(ingredient);
      }
      continue;
    }
    
    // Extract metadata
    if (lowerLine.includes('kilos') || lowerLine.includes('kilograms')) {
      const kiloMatch = line.match(/(\d+)\s*(?:kilos?|kilograms?)/i);
      if (kiloMatch) {
        currentRecipe.servings = parseInt(kiloMatch[1]) * 10; // Rough estimate
      }
    }
    
    // Extract difficulty hints
    if (lowerLine.includes('hot') || lowerLine.includes('piccante') || lowerLine.includes('spicy')) {
      currentRecipe.tags = currentRecipe.tags || [];
      if (!currentRecipe.tags.includes('Spicy')) {
        currentRecipe.tags.push('Spicy');
      }
    }
    
    if (lowerLine.includes('wine') || lowerLine.includes('vino')) {
      currentRecipe.tags = currentRecipe.tags || [];
      if (!currentRecipe.tags.includes('Wine')) {
        currentRecipe.tags.push('Wine');
      }
    }
    
    if (lowerLine.includes('garlic') || lowerLine.includes('aglio')) {
      currentRecipe.tags = currentRecipe.tags || [];
      if (!currentRecipe.tags.includes('Garlic')) {
        currentRecipe.tags.push('Garlic');
      }
    }
  }
  
  // Save last recipe
  if (currentRecipe && currentRecipe.name) {
    if (currentRecipe.ingredients?.length || currentRecipe.instructions?.length) {
      recipes.push({
        id: currentRecipe.id || (recipeCounter + 1).toString(),
        name: currentRecipe.name,
        description: currentRecipe.description || currentRecipe.name,
        prepTime: currentRecipe.prepTime || '30 min',
        cookTime: currentRecipe.cookTime || '60 days',
        servings: currentRecipe.servings || 10,
        difficulty: currentRecipe.difficulty || 'Medium',
        ingredients: currentRecipe.ingredients || [],
        instructions: currentRecipe.instructions || [],
        tags: currentRecipe.tags || []
      });
    }
  }
  
  return recipes;
}

// Default recipes based on the provided content
const defaultRecipes: Recipe[] = [
  {
    id: "1",
    name: "Hot Calabrese Salami Recipe (Salame piccante calabrese)",
    description: "Spicy Calabrian-style salami with hot chili flakes and paprika",
    prepTime: "30 min",
    cookTime: "60 days",
    servings: 100,
    difficulty: "Hard",
    ingredients: [
      "10 Kilos of Pork (shoulder and leg)",
      "285 grams of salt (Kosher)",
      "15 grams of salt (curing)",
      "100 grams of hot chili flakes",
      "200 grams of paprika",
      "750 ml pimento pepper sauce (1 jar)"
    ],
    instructions: [
      "Prepare the meat (Chilled): Clean and trim the pork, removing excess fat and connective tissue. Cut it into small cubes or strips, making it easier to grind. Mix in spices & salt. Chill in the freezer for 30 min once done.",
      "Grind the meat (Chilled): Use a meat grinder to grind the pork to your desired coarseness. Coarse grind. Mix meat by hand for 15 min, until stick to hand. Chill the meat again in the freezer for 30 min before stuffing.",
      "Stuff the casings: Use natural hog casings or any other appropriate salami casing. Stuff the meat mixture into the casings, ensuring there are no air pockets. Prick w needle as needed.",
      "Fermentation: Hang the stuffed casings in a controlled environment at around 75-80°F (24-27°C) and high humidity 85% rh for fermentation. This step can take several days, during which beneficial bacteria will develop and contribute to the flavor and texture. After 45 hrs - ph is at 5.3. Moved to drying after 72hrs 5.2ph",
      "Drying and aging: After fermentation, hang the salami in a cool, humid, and well-ventilated area (13°C) for aging. The length of the aging process can vary, but it's typically at least a few weeks to several months. The longer the aging, the more intense the flavor.",
      "Monitor the salami: Check the salami regularly for any signs of spoilage or mold growth. Some molds are acceptable, but others are not. Wipe off any unwanted mold."
    ],
    tags: ["Spicy", "Calabrian", "Hot", "Traditional"]
  },
  {
    id: "2",
    name: "Red wine, garlic infused salami (Vino rosso, salame all'aglio)",
    description: "Elegant salami with red wine and garlic infusion",
    prepTime: "30 min",
    cookTime: "60 days",
    servings: 100,
    difficulty: "Hard",
    ingredients: [
      "10 Kilos of Pork (shoulder and leg) - 70% meat 30% fat",
      "255 grams of salt (Kosher)",
      "15 grams of salt (curing)",
      "30 grams of black pepper",
      "1 bottle of wine (infused with garlic)",
      "100 grams of paprika",
      "5 teaspoons of fennel",
      "350 ml jar of pimento sauce (not hot)"
    ],
    instructions: [
      "Prepare the meat (Chilled): Clean and trim the pork, removing excess fat and connective tissue. Cut it into small cubes or strips, making it easier to grind. Mix in spices & salt. Chill in the freezer for 30 min once done.",
      "Grind the meat (Chilled): Use a meat grinder to grind the pork to your desired coarseness. Coarse grind. Add in garlic-infused wine and pimento sauce. Mix meat by hand for 15 min, until stick to hand. Chill the meat again in the freezer for 30 min before stuffing.",
      "Stuff the casings: Use natural hog casings or any other appropriate salami casing. Stuff the meat mixture into the casings, ensuring there are no air pockets. Prick w needle as needed.",
      "Fermentation: Hang the stuffed casings in a controlled environment at around 75-80°F (24-27°C) and high humidity 85% rh for fermentation. This step can take several days, during which beneficial bacteria will develop and contribute to the flavor and texture. After 40 hrs - ph is at 5.2. Moved to drying",
      "Drying and aging: After fermentation, hang the salami in a cool, humid, and well-ventilated area (13°C) for aging. The length of the aging process can vary, but it's typically at least a few weeks to several months. The longer the aging, the more intense the flavor.",
      "Monitor the salami: Check the salami regularly for any signs of spoilage or mold growth. Some molds are acceptable, but others are not. Wipe off any unwanted mold."
    ],
    tags: ["Wine", "Garlic", "Elegant", "Italian"]
  }
];

export async function GET() {
  try {
    // Try to fetch the published document
    const exportUrl = `https://docs.google.com/document/d/${DOC_ID}/export?format=txt`;
    
    const response = await fetch(exportUrl, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; SalamiApp/1.0)',
        'Accept': 'text/plain'
      },
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    
    if (!response.ok) {
      // If fetch fails, return default recipes
      console.warn('Could not fetch from Google Docs, using default recipes');
      return NextResponse.json({ recipes: defaultRecipes });
    }
    
    const text = await response.text();
    
    if (!text || text.length < 50) {
      // If content is too short, use defaults
      return NextResponse.json({ recipes: defaultRecipes });
    }
    
    // Parse the recipes
    const recipes = parseRecipesFromText(text);
    
    // If parsing didn't work well, use defaults
    if (recipes.length === 0) {
      console.warn('No recipes parsed, using default recipes');
      return NextResponse.json({ recipes: defaultRecipes });
    }
    
    // Merge parsed recipes with defaults (in case parsing missed some details)
    const mergedRecipes = recipes.map((parsed, index) => {
      const defaultRecipe = defaultRecipes[index];
      if (defaultRecipe) {
        return {
          ...parsed,
          // Use parsed data but fill in missing details from defaults
          ingredients: parsed.ingredients.length > 0 ? parsed.ingredients : defaultRecipe.ingredients,
          instructions: parsed.instructions.length > 0 ? parsed.instructions : defaultRecipe.instructions,
          tags: parsed.tags.length > 0 ? parsed.tags : defaultRecipe.tags,
          description: parsed.description || defaultRecipe.description
        };
      }
      return parsed;
    });
    
    return NextResponse.json({ recipes: mergedRecipes.length > 0 ? mergedRecipes : defaultRecipes });
    
  } catch (error) {
    console.error('Error fetching recipes from Google Docs:', error);
    
    // Return default recipes on error
    return NextResponse.json({ 
      recipes: defaultRecipes,
      note: 'Using default recipes. Google Docs fetch failed.'
    });
  }
}
