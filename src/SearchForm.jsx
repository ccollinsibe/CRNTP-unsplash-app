import { useGlobalContext } from "./Context";

const SearchForm = () => {
    const { setSearchTerm } = useGlobalContext();
    const handleSubmit = (e) => {
        e.preventDefault();
        const searchValue = e.target.elements.search.value 
        if(!searchValue) return;
        setSearchTerm(searchValue);
    }
  return (
    <section>
      <h1 className="title">unsplash Images</h1>
      <form className="search-form" onSubmit={handleSubmit}>
        <input
          className="form-input search-input"
          name="search"
          placeholder="Cats"
        />
        <button type="submit" className="bt">
          Search
        </button>
      </form>
    </section>
  );
};

export default SearchForm;
