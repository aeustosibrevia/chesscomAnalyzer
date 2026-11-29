import {type SubmitEvent, useState} from "react";

interface SearchFormProps {
    setUsername: (username: string) => void,
    fetchArchives: (username: string) => Promise<void>,
}

function SearchForm(props: SearchFormProps) {
    const [usernameInput, setUsernameInput] = useState('');
    const {fetchArchives, setUsername} = props;

    async function onSubmit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault();
        await fetchArchives(usernameInput);
        setUsername(usernameInput);
    }

    return (
        <form className="SearchForm" onSubmit={onSubmit}>
            <input className="SearchForm__input"
                   type="text"
                   placeholder="Username"
                   value={usernameInput}
                   onChange={(e) => setUsernameInput(e.target.value)}
                   required />
            <button type="submit">Search</button>
        </form>
    )
}

export default SearchForm
