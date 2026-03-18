import { useEffect, useState } from "react";
import api from "../api"; // Импортируем файл для axios
import { Link } from "react-router-dom"; // Для перехода по маршрутам

function Home() {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        api.get("/products").then((res) => {
            setProducts(res.data); // Получаем список товаров с API
        });
    }, []);

    return (
        <div>
            <h1>Товары</h1>
            {products.map((item) => (
                <div key={item.id}>
                    <h3>{item.title}</h3>
                    <p>{item.price} $</p>
                    <Link to={`/product/${item.id}`}>Подробнее</Link>
                </div>
            ))}
        </div>
    );
}

export default Home;