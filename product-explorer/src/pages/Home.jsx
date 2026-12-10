import { useState, useEffect } from "react";
import useDebounce from "../hooks/useDebounce";
import ProductCard from "../components/ProductCard";
import SearchFilter from "../components/SearchFilter";
import Loader from "../components/Loader";
import ErrorMessage from "../components/ErrorMessage";

const API = "https://dummyjson.com";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");

  // Value used for filtering updates only 500ms after the user stops typing
  const debouncedSearch = useDebounce(search, 500);

  // Fetch all products + category list once
  useEffect(() => {
    async function loadData() {
      try {
        const [pRes, cRes] = await Promise.all([
          fetch(`${API}/products?limit=0`),
          fetch(`${API}/products/category-list`),
        ]);
        if (!pRes.ok || !cRes.ok) throw new Error("Failed to fetch data");
        const pData = await pRes.json();
        setProducts(pData.products);
        setCategories(await cRes.json());
      } catch (err) {
        setError(err.message || "Something went wrong");
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const filtered = products.filter(
    (p) =>
      p.title.toLowerCase().includes(debouncedSearch.toLowerCase()) &&
      (category === "" || p.category === category)
  );

  return (
    <>
      <SearchFilter
        search={search}
        onSearch={setSearch}
        categories={categories}
        category={category}
        onCategory={setCategory}
      />

      {loading && <Loader />}
      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <>
          <p className="text-muted">{filtered.length} products found</p>
          <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-3">
            {filtered.map((p) => (
              <div className="col" key={p.id}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
          {filtered.length === 0 && <p className="text-center mt-4">No products match your search.</p>}
        </>
      )}
    </>
  );
}
