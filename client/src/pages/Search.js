import React from 'react'
import Layout from '../components/Layout/Layout'
import { useSearch } from '../context/search'
import { useNavigate } from 'react-router-dom'

const Search = () => {
  const navigate = useNavigate();
    const [values, setValues] = useSearch();

  return (
    <Layout title={'Search Results'}>
        <div className="container">
            <div className="text-center">
                <h1 className='cate'>Search Results</h1>
                <h6 className='cate'>{values?.results.length < 1 ? "No Product Found" : `Found ${values?.results.length}`}</h6>
                <div className="d-flex flex-wrap ps-4">
            {values?.results.map((p) => (
                
                  <div className="card m-2" style={{ width: "20rem" }}>
                    <img
                      src={`http://localhost:5000/api/v1/product/product-photo/${p._id}`}
                      className="card-img-top"
                      alt={p.name}
                    />
                    <div className="card-body">
                      <h5 className="card-title kam">{p.name}</h5>
                      
                      <p className="card-text cate">{p.price}</p>
                      <button className="btn  ms-1 detail"
                      onClick={() => navigate(`/product/${p.slug}`)}
                      >View</button>
                      
                    </div>
                  </div>
                
              ))}
            </div>

            </div>
        </div>

      
    </Layout>
  )
}

export default Search
