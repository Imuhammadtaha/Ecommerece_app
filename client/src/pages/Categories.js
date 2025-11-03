import React, {useState, useEffect} from 'react';
import { Link } from 'react-router-dom';
import useCategory from '../hooks/useCategory';
import Layout from '../components/Layout/Layout';

const Categories = () => {
    const categories = useCategory();
  return (
    <Layout title={'All Categories'}>
        <img src="/images/b1.jpg" alt="" className="w-100" />

        <div className="container">
            <div className="row border-danger">
                {categories?.map((c)=>(
                    <div className="col-md-4" key={c._id}>

                        <Link to={`/category/${c.slug}`} className='btn mt-5'>
                            
                             <h1 className='kam'>
                                 {c.name}
                                
                                </h1>  
                        
                        </Link>

                    </div>
                ))}
            </div>
        </div>
      
    </Layout>
  )
}

export default Categories
