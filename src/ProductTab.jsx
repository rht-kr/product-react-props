import Product from "./Product";

function ProductTab () {
    // Array props using list in each element or array 
    // let features1 = [<ol><li>"smooth"</li> <li> "fastCharging"</li>  <li>"45watt" </li></ol>]
    // let features2 = [<ol><li>"fastcharging"</li>  <li>"6000mh"</li> <li>"anmoledDisplay"</li></ol>]

       let features1 = ["smooth", "fastCharging", "45watt" ]
    let features2 = ["fastcharging", "6000mh", "anmoledDisplay"]
    return(
      <>
      <Product title="mobile" price={5000}  features={features1} features2={features2} />
      <Product  title="laptop" price={10000} features={features1} features2={features2} />
      <Product  title="tab" price={15000} features={features1} features2={features2} />
      <Product title="computer" price={300000} features={features1} features2={features2} />
      </>
    );
}

export default ProductTab;