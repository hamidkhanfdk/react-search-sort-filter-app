import { hasFormSubmit } from '@testing-library/user-event/dist/utils'
import React from 'react'

export default function SearchProduct() {

  return (
    <div>
    
    <form onSubmit={onFormSubmit(collectFormData)}>
            <d className="mb-3 d flex">
                <input type="text" className="form-control" placeholder='Enter Product Name'/>
                {...register("productName", {required:true, message:"username is required"})}
                </d>
            <button type="submit" className="btn btn-primary">Submit</button>
    </form>
    </div>
  )
}
