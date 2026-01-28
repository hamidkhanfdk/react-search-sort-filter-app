import React from 'react'
import { useForm } from 'react-hook-form'

export default function SearchProduct() {

  const { register, handleSubmit } = useForm();

  const collectFormData = (data) => {
    console.log(data);
  };

  return (
    <div>
      <form onSubmit={handleSubmit(collectFormData)}>
        <div className="mb-3 d-flex">
          <input 
            type="text"
            className="form-control"
            placeholder="Enter Product Name"
            {...register("productName", { 
              required: "Product name is required" 
            })}
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>
    </div>
  )
}
