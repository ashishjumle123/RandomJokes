import { useState, useEffect } from "react";
import "./Jokes.css";

function Joker() {
    let [joke, setJokes] = useState({});
    let [loading, setLoading] = useState(true);

    const URL = "https://official-joke-api.appspot.com/jokes/random";

    const getNewjokes = async () => {
        setLoading(true);
        let response = await fetch(URL);
        let result = await response.json();
        setJokes(result);
        setLoading(false);
    };

    useEffect(() => {
        getNewjokes();
    }, []);

    return (
        <div className="joker-container">
            <h2 className="joker-title">😂 Random Joke</h2>

            {loading ? (
                <p className="joker-loading">Loading joke...</p>
            ) : (
                <>
                    <p className="joker-setup">{joke.setup}</p>
                    <p className="joker-punchline">{joke.punchline}</p>
                </>
            )}

            <button className="joker-btn" onClick={getNewjokes}>
                Get New Joke
            </button>
        </div>
    );
}

export default Joker;
