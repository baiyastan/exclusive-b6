import React from 'react'
import "./Card.scss"
import wish from "../../assets/svg/wish.svg"
import { useDispatch } from 'react-redux'
import { addWish } from '../../redux/Slice/wishSlice'

function Card({data}) {
  const dispatch = useDispatch()
  return (
    <div className='cart'>
      <div className='cart-image'>
        <img className='item-image' src={data.thumbnail} alt="" />
        <button>Add To Cart</button>
        <div className='discount'>-40%</div>
        <div className='icons'>
          <div className='icon'>
            <img onClick={() => dispatch(addWish(data))} src={wish} alt="" />
          </div>
          <div className='icon'>
            <img src="" alt="" />
          </div>
        </div>
      </div>
      <div className='cart-content'>
        <h2>title</h2>
        <div className='prices'>
          <span className='new-price'>120</span>
          <span className='old-price'>160</span>
        </div>
        <div className='rating'></div>
      </div>
    </div>
  )
}

export default Card
