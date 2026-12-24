import React from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import "../../src/index.css"


export default function AddFoodRecipe() {

    React.useEffect(() => {
        console.log("AddFoodRecipe component mounted");
    }, []);
    const [recipeData, setRecipeData] = React.useState({
        title: "",
        description: "",
        time: "",
        ingredients: "",
        instructions: "",
        coverImage: ""
    });
    const navigate = useNavigate();
    const onhandleChange = (e) => {
        let value = e.target.name === "ingredients"
            ? e.target.value.split(",")
            : e.target.value;

        setRecipeData(pre => ({
            ...pre,
            [e.target.name]: value
        }));
    };

    const onHandleSubmit = async (e) => {

        e.preventDefault();
        console.log(recipeData)
        try {
            await axios.post("http://localhost:5000/recipe", recipeData)
                .then(() => navigate("/")); // Make sure to pass a valid route path
        } catch (error) {
            console.error("Failed to submit recipe:", error);
        }
    }; 


    return (

        <>
            <div className="add-recipe-container">
                <h1>Add Your Recipe</h1>
                <form className="add-recipe-form" onSubmit={onHandleSubmit}>

                    <div className="form-control">
                        <label >Title:</label>
                        <input type="text" className="input" id="title" name="title" required onChange={onhandleChange} />
                    </div>
                    <div className="form-control">
    <label>Description:</label>
    <textarea
        className="input"
        id="description"
        name="description"
        placeholder="Write a short description of your recipe"
        required
        onChange={onhandleChange}
    />
</div>

                    <div className="form-control">
                        <label >Time:</label>
                        <input type="text" className="input" id="time" name="time" required onChange={onhandleChange} />
                    </div>


                    <div className="form-control">
                        <label >Ingrediants:</label>
                        <input
                            type="text"
                            className="input"
                            id="ingredients"
                            name="ingredients"
                            placeholder="Enter ingredients separated by commas"
                            required
                            onChange={onhandleChange}
                        />                    </div>

                    <div className="form-control">
                        <label >Instructions:</label>
                        <input type="text" className="input" id="instructions" name="instructions" required onChange={onhandleChange} />
                    </div>
                    <div className="form-control">
                        <label >Recipe Image:</label>
                        <input type="file" className="input" id="recipeImage" required={false} name="recipeImage" onChange={onhandleChange} />
                    </div>

                    <button type="submit" className="input">Submit</button>


                </form>

                <button
    type="button"
    onClick={() => alert("Button is working!")}
>
    Test Alert
</button>
            </div>
        </>
    )
}
