import React from "react";
import { useState } from "react";
import axios from "axios";
export default function InputForm({ setIsOpen }) {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isSignUp, setIsSignUp] = useState(false);
    const [error, setError] = useState("");

    const handleOnSubmit = async (e) => {
        e.preventDefault();
        let endpoint = isSignUp ? "signUp" : "login";
        await axios.post(`http://localhost:5000/user/${endpoint}`, { email, password })
            .then((res) => {
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("user", JSON.stringify(res.data.user));
                setIsOpen();
            })
            .catch(err => {
                console.log(err.response?.status);
                console.log(err.response?.data);

                setError(
                    err.response?.data?.error ||
                    err.response?.data?.message ||
                    err.message
                );
            });

            };
        return (

            <>
                <form className="input-form" action="" onSubmit={handleOnSubmit}>
                    <div className="form-control">
                        <label>Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />            </div>
                    <div className="form-control">
                        <label>Password</label>
                        <input type="password" className="input" value={password} onChange={(e) => setPassword(e.target.value)} required></input>
                    </div>
                    <button type="submit">{(isSignUp) ? "Sign UP" : "Login"}</button>
                    <br />
                    {(error != "") && <h6 className="error">{error}</h6>}
                    <p onClick={() => setIsSignUp(pre => !pre)}>{(isSignUp) ? "Already have an account?" : "Create new Account"}</p>

                </form>
            </>
        )

    
}   