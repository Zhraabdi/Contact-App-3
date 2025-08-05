import styles from "./Search.module.css"; 
import { IoMdSearch } from "react-icons/io";

function Search({ searchTerm, onSearch }) {
  const handleChange = (e) => {
    onSearch(e.target.value);
  };

  return (
    <>
     <div className={styles.search}>
     <IoMdSearch  className={styles.iconSearch}/>
    <input
      type="text"
      placeholder="جستجو بر اساس نام، نام خانوادگی یا ایمیل..."
      value={searchTerm}
      onChange={handleChange}
      className={styles.input}
    />
    </div>
    </>
  );
}

export default Search;

