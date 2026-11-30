import ProductRow from "./ProductRow";


export default function ProductTable({ products }) {
    return (
        <table>
            <thead>
                <th>Tên</th>
                <th>SKU</th>
                <th>Danh mục</th>
                <th>Giá</th>
                <th>Tồn kho</th>
                <th>Trạng thái</th>
                <th>Thao tác</th>
            </thead>
            <tbody>
                {console.log(products)}
                {products.map((data) => (
                    <ProductRow key={data.id} product={data} />
                ))}
            </tbody>

        </table>
    );
}