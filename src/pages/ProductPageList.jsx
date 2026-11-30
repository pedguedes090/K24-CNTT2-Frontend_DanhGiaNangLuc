import { Component, useEffect, useState } from "react"
import sampleProducts from "../data/sample"
import ProductTable from "../components/ProductTable"
import api from "../api/axiosClient"

export default function ProductPageList() {
    const [products, setProducts] = useState([]);
    useEffect(() => {
        api.get("/products")
            .then(async (response) => {
                const productResponse = await api.get('/products', {
                    params: { page: 1, limit: 10 },
                });
                setProducts(productResponse.data.data);
            })
            .catch((error) => {
                console.error("Error fetching products:", error);
            });
    }, []);


    return (
        <div>
            <div>
                TechZone Admin
            </div>
            <div>
                <h1>Danh sách sản phẩm</h1>
                <button>Thêm sản phẩm</button>
                <ProductTable products={products} />

            </div>
            <div>

            </div>
        </div>


    )

}