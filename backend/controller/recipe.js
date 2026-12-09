const Recipes = require('../model/recipe');

const getRecipes = async (req,res) =>{
    const recipes = await Recipes.find()
    res.json({recipes})
}

const getRecipe = async (req,res) =>{
    const recipe = await Recipes.findById(req.params.id)
    res.json({recipe})
}

const addRecipe = async (req,res) =>{
    const {title, description, ingredients, instructions, time, coverImage} = req.body
    if (!title || !description || !ingredients || !instructions) {
        return res.status(400).json({message: "Please provide all required fields"})
    }

    const newRecipe = await Recipes.create({
        title, description, ingredients, instructions,time,coverImage
    })

    return res.json({message: "Recipe added successfully", recipe: newRecipe})
}

const editRecipe = async (req,res) =>{
    const {title, description, ingredients, instructions, time, coverImage} = req.body
    let recipe = await Recipes.findById(req.params.id)
    try {
    if (recipe) {
        await Recipes.findByIdAndUpdate(req.params.id, {new: true})
        res.json({title, description, ingredients, instructions, time, coverImage})
    }  
    } catch (error) {
        res.status(404).json({message: "Error updating recipe"})
    }
}

const deleteRecipe = (req,res) =>{
    Recipes.findByIdAndDelete(req.params.id)
    .then(() => {
        res.json({message: "Recipe deleted successfully"})
    })
    .catch((err) => {
        res.status(404).json({message: "Error deleting recipe"})
    })
}

module.exports = {getRecipes, getRecipe, addRecipe,  editRecipe, deleteRecipe}