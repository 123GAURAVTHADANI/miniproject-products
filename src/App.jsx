import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  // state : productList
  const [productList, setProductList] = useState([]);
  const [productListError, setProductListError] = useState(null);

  // function in FC;
  // pagination ; useContext
  useEffect(() => {
    axios
      .get("https://dummyjson.com/products")
      .then((res) => setProductList(res.data.products))
      .catch((error) => {
        setProductListError(error);
      });
  }, []);

  //  2 mins guys
  const handleDelete = (event, index) => {
    productList.splice(index, 1);
    setProductList([...productList]);
  };
  // filter,splice, slice + spread
  const handleFilter = (event) => {
    // home
    // productList.filter((item) => item.title.includes(event.target.value));
  };

  return (
    <div>
      <form>
        <input placeholder="Search Product" onChange={handleFilter} />
      </form>
      <table border={1}>
        <thead>
          <tr>
            <th>Product Image</th>
            <th>Product Id</th>
            <th>Product Title</th>
            <th>Product Action</th>
          </tr>
        </thead>
        <tbody>
          {productList.map((item, index) => {
            return (
              <tr key={item.id + index}>
                <td>
                  <img
                    style={{ width: "100px", height: "100px" }}
                    src={item.images[0]}
                  />
                </td>
                <td>{item.id}</td>
                <td>{item.title}</td>
                <td>
                  <button onClick={(event) => handleDelete(event, index)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {productListError && <h3>Something went Wrong</h3>}
    </div>
  );
}

export default App;
