import {useState} from "react";

function SearchForm(props) {
    const [username, setUsername] = useState('');

    const {fetchArchives} = props;

    async function onSubmit(e) {
        e.preventDefault();
        await fetchArchives(username);
    }

    return (
        <form className="SearchForm" onSubmit={onSubmit}>
            <input className="SearchForm__input"
                   type="text"
                   placeholder="Username"
                   value={username}
                   onChange={(e) => setUsername(e.target.value)}
                   required />
            <button type="submit">Search</button>
        </form>
    )
}

export default SearchForm
