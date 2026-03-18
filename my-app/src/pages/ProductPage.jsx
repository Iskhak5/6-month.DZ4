import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api"; // Импортируем файл для axios

function ProductPage() {
    const { id } = useParams(); // Получаем id продукта из URL
    const [product, setProduct] = useState(null);

    useEffect(() => {
        api.get(`/products/${id}`).then((res) => {
            setProduct(res.data); // Получаем данные товара по id
        });
    }, [id]);

    if (!product) return <h2>Загрузка...</h2>; // Пока данные загружаются

    return (
        <div>
            <h1>{product.title}</h1>
            <img src={product.image} alt={product.title} width={200} />
            <p>Цена: {product.price} $</p>
        </div>
    );
}

export default ProductPage;