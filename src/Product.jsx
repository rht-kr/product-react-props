import "./Product.css"

function Product ({title, price, features, features2}) {
    const list1= features.map((firstFeature) => 
       <li>{firstFeature}</li>);
    const list2 = features2.map((secFeature) => 
        <li>{secFeature}</li>
    ) ;
    return(
       <div className="Product">
       <h1>{title}</h1>
       <h2>price: {price}</h2>
       <h3>{list1}</h3>
       <h4>{list2}</h4>

       </div>
    );
}

export default Product;