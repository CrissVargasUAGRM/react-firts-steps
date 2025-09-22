
const products = [
    {id: 1, name: 'Product 1', price: 100},
    {id: 2, name: 'Product 2', price: 200},
    {id: 3, name: 'Product 3', price: 300},
    {id: 4, name: 'Product 4', price: 400},
];

export const ArrayProductsApp = () => {

    const listItems = products.map(product => (
        <li key={product.id}>{product.name}</li>
    ));

    const listItemsPrice = products.map(product => (
        <li key={product.id}>{product.price}</li>
    ));

    return (
        <ul>
            {listItems}
        </ul>
    );
}