import React, {useEffect} from 'react'
import Banner from '../components/Banner/Banner'
import ProductList from '../components/ProductList/ProductList'
import { useSelector, useDispatch } from 'react-redux'
import { getProduct } from '../redux/Thunk/thunk'

function Home() {
  const {product, loading, error} = useSelector((state)=> state.products)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getProduct())
  },[])

  console.log(product);
  
  return (
    <div>
      <Banner/>
      <ProductList list={product} />
    </div>
  )
}

export default Home
