import axios from "axios"
import { formatMoney } from "../../utils/Money"
import { useState } from "react"

export function CartItemDetails({cartItem,loadCart})
{

    const [isUpdateQuantity,setIsUpdatingQuantity]=useState(false)
    const [quantity,setQuantity]=useState();

    const deleteCartItem=async()=>{
        await axios.delete(`/api/cart-items/${cartItem.productId}`)
        await loadCart();
     }

const UpdateQuantity=async()=>{
    if(isUpdateQuantity)
    {
     await axios.put(`/api/cart-items/${cartItem.productId}`,{
        quantity:Number(quantity)
     })
     await loadCart();

        setIsUpdatingQuantity(false)
    }
    else
    {
        setIsUpdatingQuantity(true)
    }
}

const UpdateQuantityInput=(event)=>{
setQuantity(event.target.value)
};


const handleQuantitykeyDown=(event)=>{
const keypressed=event.key;
if(keypressed === 'Enter')
{
    UpdateQuantity()
}
else if(keypressed === 'Escape')
{
    setQuantity(cartItem.quantity);
    setIsUpdatingQuantity(false);
}
}


    return (
        <>
        
        <img className="product-image" src={cartItem.product.image} />

<div className="cart-item-details">
  <div className="product-name">{cartItem.product.name}</div>
  <div className="product-price">
    {formatMoney(cartItem.product.priceCents)}
  </div>
  <div className="product-quantity">
    <span>
      Quantity:{
            isUpdateQuantity ?<input type="text" className="quantity-textbox"
            value={quantity} onChange={UpdateQuantityInput}
            onKeyDown={handleQuantitykeyDown}
            />
            :
            <span className="quantity-label"> {cartItem.quantity} </span>
      }
      
      
      
    </span>
    <span className="update-quantity-link link-primary"
    onClick={UpdateQuantity}
    >
      Update
    </span>
    <span className="delete-quantity-link link-primary"
    onClick={deleteCartItem}
    >
      Delete
    </span>
  </div>
</div>
        </>
    )
}