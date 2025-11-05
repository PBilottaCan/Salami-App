/**
 * Utility to parse recipes from Google Docs
 * 
 * To use this:
 * 1. Open your Google Doc
 * 2. Go to File > Share > Publish to web
 * 3. Copy the published URL
 * 4. Use that URL with this function
 */

interface ParsedRecipe {
  name: string;
  description?: string;
  prepTime?: string;
  cookTime?: string;
  servings?: number;
  difficulty?: string;
  ingredients: string[];
  instructions: string[];
  tags: string[];
}

export async function parseGoogleDocsRecipes(docUrl: string): Promise<ParsedRecipe[]> {
  try {
    // Convert edit URL to published/export URL
    // If the doc is published, use the published URL
    // Otherwise, we'll need to use Google Docs API
    
    // For published docs, you can use the export format
    const exportUrl = docUrl.replace('/edit', '/export?format=txt');
    
    const response = await fetch(exportUrl);
    const text = await response.text();
    
    // Parse the text content
    // This is a basic parser - you may need to adjust based on your doc structure
    const recipes = parseRecipesFromText(text);
    
    return recipes;
  } catch (error) {
    console.error('Error parsing Google Docs:', error);
    throw error;
  }
}

function parseRecipesFromText(text: string): ParsedRecipe[] {
  const recipes: ParsedRecipe[] = [];
  
  // Split by recipe sections (adjust based on your document structure)
  // Common patterns: "Recipe Name:", "## Recipe Name", etc.
  const recipeSections = text.split(/(?=^[A-Z][^:]+:)/m);
  
  recipeSections.forEach((section, index) => {
    if (section.trim().length === 0) return;
    
    const lines = section.split('\n').filter(line => line.trim());
    
    if (lines.length === 0) return;
    
    // Extract recipe name (first line or line with "Recipe:" pattern)
    const nameLine = lines.find(line => 
      line.includes('Recipe:') || 
      line.includes('Name:') ||
      /^[A-Z][^:]+$/.test(line)
    );
    
    const name = nameLine 
      ? nameLine.replace(/Recipe:|Name:/g, '').trim()
      : lines[0].trim();
    
    // Extract ingredients (lines with bullet points or "Ingredients:" section)
    const ingredients: string[] = [];
    const instructions: string[] = [];
    let inIngredients = false;
    let inInstructions = false;
    
    lines.forEach(line => {
      const lowerLine = line.toLowerCase();
      
      if (lowerLine.includes('ingredient')) {
        inIngredients = true;
        inInstructions = false;
        return;
      }
      
      if (lowerLine.includes('instruction') || lowerLine.includes('step') || lowerLine.includes('method')) {
        inIngredients = false;
        inInstructions = true;
        return;
      }
      
      if (line.trim().match(/^[-•*]\s/) || line.trim().match(/^\d+[.)]\s/)) {
        const content = line.replace(/^[-•*\d.)]\s*/, '').trim();
        if (inIngredients && content) {
          ingredients.push(content);
        } else if (inInstructions && content) {
          instructions.push(content);
        }
      }
    });
    
    // Extract metadata
    const description = lines.find(line => 
      line.toLowerCase().includes('description') ||
      (line.length > 50 && !line.includes(':'))
    )?.replace(/Description:/g, '').trim();
    
    const prepTime = lines.find(line => 
      line.toLowerCase().includes('prep') || 
      line.toLowerCase().includes('preparation')
    )?.match(/\d+\s*(min|hour|day|week)/i)?.[0];
    
    const cookTime = lines.find(line => 
      line.toLowerCase().includes('cure') || 
      line.toLowerCase().includes('cook') ||
      line.toLowerCase().includes('aging')
    )?.match(/\d+\s*(min|hour|day|week)/i)?.[0];
    
    const servings = lines.find(line => 
      line.toLowerCase().includes('serving') || 
      line.toLowerCase().includes('yield')
    )?.match(/\d+/)?.[0];
    
    const difficulty = lines.find(line => 
      line.toLowerCase().includes('difficulty') || 
      line.toLowerCase().includes('level')
    )?.match(/(easy|medium|hard)/i)?.[0];
    
    if (name && (ingredients.length > 0 || instructions.length > 0)) {
      recipes.push({
        name,
        description,
        prepTime,
        cookTime,
        servings: servings ? parseInt(servings) : undefined,
        difficulty: difficulty?.toLowerCase(),
        ingredients,
        instructions,
        tags: [] // Extract tags if available
      });
    }
  });
  
  return recipes;
}

/**
 * Alternative: Use Google Docs API (requires authentication)
 * This requires setting up OAuth and API credentials
 */
export async function fetchGoogleDocsViaAPI(docId: string, apiKey?: string) {
  // This would require Google Docs API setup
  // const url = `https://docs.googleapis.com/v1/documents/${docId}?key=${apiKey}`;
  // const response = await fetch(url);
  // return response.json();
  throw new Error('Google Docs API integration requires authentication setup');
}

