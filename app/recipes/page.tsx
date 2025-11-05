"use client";

import DashboardLayout from "@/components/DashboardLayout";
import { 
  BookOpen, 
  Clock, 
  Users, 
  ChefHat, 
  Search,
  Filter,
  Beef,
  Circle,
  ListChecks,
  RefreshCw
} from "lucide-react";
import { useState, useEffect } from "react";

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

// Mock recipes - will be replaced with actual data from Google Docs
const mockRecipes: Recipe[] = [
  {
    id: "1",
    name: "Classic Italian Salami",
    description: "Traditional Italian-style salami with perfect balance of spices and curing time",
    prepTime: "30 min",
    cookTime: "60 days",
    servings: 50,
    difficulty: "Medium",
    ingredients: [
      "5 lbs pork shoulder",
      "2 lbs pork fat",
      "3 tbsp salt",
      "1 tbsp black pepper",
      "2 tsp fennel seeds",
      "1 tsp red pepper flakes",
      "1 cup red wine"
    ],
    instructions: [
      "Grind meat and fat to desired consistency",
      "Mix all ingredients thoroughly",
      "Stuff into casings",
      "Hang to cure for 60 days",
      "Store in cool, dry place"
    ],
    tags: ["Italian", "Classic", "Traditional"]
  },
  {
    id: "2",
    name: "Spicy Chorizo Salami",
    description: "A bold and fiery salami with Spanish influences and rich paprika flavor",
    prepTime: "45 min",
    cookTime: "45 days",
    servings: 40,
    difficulty: "Hard",
    ingredients: [
      "4 lbs pork shoulder",
      "1.5 lbs pork fat",
      "3 tbsp salt",
      "2 tbsp smoked paprika",
      "1 tbsp cayenne pepper",
      "1 tsp garlic powder",
      "1/2 cup white wine"
    ],
    instructions: [
      "Prepare meat mixture",
      "Add spices and seasonings",
      "Mix until well combined",
      "Stuff and tie casings",
      "Cure for 45 days minimum"
    ],
    tags: ["Spicy", "Spanish", "Bold"]
  },
  {
    id: "3",
    name: "Herb-Infused Salami",
    description: "Delicate salami with fresh herbs and aromatic notes",
    prepTime: "25 min",
    cookTime: "50 days",
    servings: 45,
    difficulty: "Easy",
    ingredients: [
      "4.5 lbs pork",
      "1.5 lbs fat",
      "2.5 tbsp salt",
      "2 tbsp fresh rosemary",
      "1 tbsp fresh thyme",
      "1 tbsp garlic",
      "3/4 cup white wine"
    ],
    instructions: [
      "Chop herbs finely",
      "Combine with meat and spices",
      "Mix thoroughly",
      "Stuff into natural casings",
      "Cure for 50 days"
    ],
    tags: ["Herbs", "Aromatic", "Delicate"]
  }
];

export default function RecipesPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [expandedRecipe, setExpandedRecipe] = useState<string | null>(null);
  const [recipes, setRecipes] = useState<Recipe[]>(mockRecipes);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch recipes from API
  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await fetch('/api/recipes');
        const data = await response.json();
        
        if (response.ok && data.recipes && data.recipes.length > 0) {
          setRecipes(data.recipes);
        } else {
          // If no recipes but no error, use mock data
          if (data.error) {
            setError(data.message || data.error);
            // Still use mock recipes as fallback
            setRecipes(mockRecipes);
          } else {
            setRecipes(mockRecipes);
          }
        }
      } catch (error) {
        console.error('Error fetching recipes:', error);
        setError('Failed to connect to recipe server');
        // Keep using mock recipes on error
        setRecipes(mockRecipes);
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, []);

  const filteredRecipes = recipes.filter((recipe) => {
    const matchesSearch = recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      recipe.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDifficulty = selectedDifficulty === "all" || recipe.difficulty === selectedDifficulty;
    return matchesSearch && matchesDifficulty;
  });

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-800 border-green-300";
      case "Medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-300";
      case "Hard":
        return "bg-red-100 text-red-800 border-red-300";
      default:
        return "bg-gray-100 text-gray-800 border-gray-300";
    }
  };

  return (
    <DashboardLayout>
      <div className="py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-50 rounded-lg">
                <BookOpen className="h-8 w-8 text-red-600" />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Recipes</h1>
                <p className="text-gray-600 mt-1">
                  Discover and master the art of salami making
                </p>
              </div>
            </div>
            <button
              onClick={async () => {
                setLoading(true);
                setError(null);
                try {
                  const response = await fetch('/api/recipes');
                  const data = await response.json();
                  
                  if (response.ok && data.recipes && data.recipes.length > 0) {
                    setRecipes(data.recipes);
                  } else {
                    if (data.error) {
                      setError(data.message || data.error);
                    }
                  }
                } catch (error) {
                  console.error('Error refreshing recipes:', error);
                  setError('Failed to refresh recipes');
                } finally {
                  setLoading(false);
                }
              }}
              disabled={loading}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-colors disabled:opacity-50"
            >
              <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
              Refresh
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mb-6 rounded">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm text-yellow-700">
                  <strong>Note:</strong> {error}
                </p>
                <p className="text-sm text-yellow-600 mt-1">
                  To connect your Google Docs, go to <strong>File → Share → Publish to web</strong> and publish the document.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search recipes by name, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              >
                <option value="all">All Difficulties</option>
                <option value="Easy">Easy</option>
                <option value="Medium">Medium</option>
                <option value="Hard">Hard</option>
              </select>
            </div>
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <RefreshCw className="h-12 w-12 text-red-600 mx-auto mb-4 animate-spin" />
            <p className="text-gray-600">Loading recipes...</p>
          </div>
        )}

        {/* Recipe Cards Grid */}
        {!loading && (
          <>
            {filteredRecipes.length === 0 ? (
              <div className="bg-white rounded-lg shadow p-12 text-center">
                <ChefHat className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">No recipes found matching your criteria</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredRecipes.map((recipe) => (
              <div
                key={recipe.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100"
              >
                {/* Recipe Header */}
                <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-2">{recipe.name}</h3>
                      <p className="text-red-100 text-sm">{recipe.description}</p>
                    </div>
                    <ChefHat className="h-8 w-8 text-red-200 flex-shrink-0 ml-2" />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-red-100">
                    <span className={`px-2 py-1 rounded border ${getDifficultyColor(recipe.difficulty)} text-white border-white/30`}>
                      {recipe.difficulty}
                    </span>
                  </div>
                </div>

                {/* Recipe Info */}
                <div className="p-6">
                  <div className="grid grid-cols-3 gap-4 mb-4 pb-4 border-b border-gray-200">
                    <div className="text-center">
                      <Clock className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Prep</p>
                      <p className="text-sm font-semibold text-gray-900">{recipe.prepTime}</p>
                    </div>
                    <div className="text-center">
                      <Clock className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Cure Time</p>
                      <p className="text-sm font-semibold text-gray-900">{recipe.cookTime}</p>
                    </div>
                    <div className="text-center">
                      <Users className="h-5 w-5 text-gray-400 mx-auto mb-1" />
                      <p className="text-xs text-gray-500">Serves</p>
                      <p className="text-sm font-semibold text-gray-900">{recipe.servings}</p>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {recipe.tags.map((tag, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-700 text-xs rounded-full border border-gray-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Expand/Collapse Button */}
                  <button
                    onClick={() => setExpandedRecipe(expandedRecipe === recipe.id ? null : recipe.id)}
                    className="w-full py-2 px-4 bg-red-50 hover:bg-red-100 text-red-700 rounded-lg font-medium transition-colors flex items-center justify-center gap-2"
                  >
                    {expandedRecipe === recipe.id ? "Hide Details" : "View Full Recipe"}
                  </button>
                </div>

                {/* Expanded Content */}
                {expandedRecipe === recipe.id && (
                  <div className="border-t border-gray-200 p-6 bg-gray-50 space-y-6">
                    {/* Ingredients */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <Beef className="h-5 w-5 text-red-600" />
                        <h4 className="font-semibold text-gray-900">Ingredients</h4>
                      </div>
                      <ul className="space-y-2">
                        {recipe.ingredients.map((ingredient, index) => (
                          <li key={index} className="flex items-start gap-2 text-sm text-gray-700">
                            <Circle className="h-3 w-3 text-red-500 mt-1.5 flex-shrink-0 fill-current" />
                            <span>{ingredient}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Instructions */}
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <ListChecks className="h-5 w-5 text-red-600" />
                        <h4 className="font-semibold text-gray-900">Instructions</h4>
                      </div>
                      <ol className="space-y-3">
                        {recipe.instructions.map((instruction, index) => (
                          <li key={index} className="flex gap-3 text-sm text-gray-700">
                            <span className="flex-shrink-0 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold">
                              {index + 1}
                            </span>
                            <span className="flex-1">{instruction}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                )}
              </div>
            ))}
              </div>
            )}
          </>
        )}

        {/* Recipe Count */}
        <div className="mt-6 text-center text-gray-500 text-sm">
          Showing {filteredRecipes.length} of {recipes.length} recipes
        </div>
      </div>
    </DashboardLayout>
  );
}
