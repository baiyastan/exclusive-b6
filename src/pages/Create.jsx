import React, {useState} from 'react'
import axios from 'axios'

const API = "https://65ab6a1efcd1c9dcffc659a4.mockapi.io/api/v1/service"

function Create() {
    const [title, setTitle] = useState("")
    const [image, setImage] = useState("")
    const [price, setPrice] = useState(0)

    async function createProduct() {
        const payload = {
            title: title,
            image: image,
            price: price,
        }
        try {
            const res = await axios.post(API, payload)
            console.log(res);
            if(res.status == 201) {
                alert("Ok")
                setTitle("")
                setImage("")
                setPrice(0)
            }
            
        } catch (error) {
            console.log(error);
            
        }
    }


  return (
    <div>
      Create

      <input 
        type="text" 
        value={title} 
        onChange={(e) => setTitle(e.target.value)} />
      <input 
        type="url" 
        value={image}
        onChange={(e) => setImage(e.target.value)} />
      <input 
        type="number" 
        value={price}
        onChange={(e) => setPrice(e.target.value)}
         />
      <button onClick={createProduct}>Send</button>
    </div>
  )
}

export default Create
