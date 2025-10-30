import React from 'react'
import WishCard from '../components/WishCard/WishCard'
import { useSelector } from 'react-redux'

function Wishlist() {
    const { items } = useSelector((state) => state.wishlist)

    console.log(items);

    return (
        <div>
            <div className='wishlist'>
                {
                    items?.map((item) => (
                        <WishCard key={item.id} card={item} />
                    ))
                }
            </div>
        </div>
    )
}

export default Wishlist
