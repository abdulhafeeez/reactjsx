import product from '../product.js'



function Image() {
    return (
        <div>
            <img src={product.image} alt="Product Image" />
        </div>
    )
    
}

export default Image;