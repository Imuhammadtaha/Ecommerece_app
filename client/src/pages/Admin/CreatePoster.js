import React, { useEffect, useState } from 'react';
import Layout from '../../components/Layout/Layout';
import AdminMenu from '../../components/Layout/AdminMenu';
import { toast } from 'react-toastify';
import axios from 'axios';

const CreatePoster = () => {
  const [photo, setPhoto] = useState(null); // Initialize photo state as null
  const [banners, setBanners] = useState([]); // State to store existing banners
  const [img, setImg] = useState(null);

  const handleImageChange = (e) => {
    // Display the uploaded image instantly
    setImg(URL.createObjectURL(e.target.files[0]));
    // Store the selected image in the 'photo' state
    setPhoto(e.target.files[0]);
  };

  useEffect(() => {
    const fetchBanners = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/v1/product/get-banner');
        if (data?.success) {
          setBanners(data.banner);
        }
      } catch (error) {
        console.error(error);
        toast.error('Something went wrong while fetching banners');
      }
    };

    fetchBanners();
  }, []);

  const CreateProduct = async (e) => {
    e.preventDefault();
    try {
      const formData = new FormData();
      formData.append('photo', photo);
      const { data } = await axios.post('http://localhost:5000/api/v1/product/create-banner', formData);
      if (data?.success) {
        toast.success('Poster Created Successfully');
        // Reload the page to fetch the updated banners
        window.location.reload();
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Something went wrong in creating Product');
    }
  };

  const deleteBanner = async (id) => {
    try {
      const { data } = await axios.delete(`http://localhost:5000/api/v1/product/delete-banner/${id}`);
      if (data?.success) {
        toast.success('Banner deleted successfully');
        // Remove the deleted banner from the state
        setBanners((prevBanners) => prevBanners.filter((banner) => banner._id !== id));
      } else {
        toast.error(data?.message);
      }
    } catch (error) {
      console.error(error);
      toast.error('Error deleting banner');
    }
  };

  return (
    <Layout>
      <div className="container-fluid m-3 p-3">
        <div className="row">
          <div className="col-md-3">
            <AdminMenu />
          </div>
          <div className="col-md-9">
            <h1 className="cate">Create Poster</h1>
            <div className="mb-3">
              <label className="btn btn-outline-secondary col-md-12 cate">
                Upload Photo
                <input
                  type="file"
                  name="photo"
                  accept="image/*"
                  onChange={handleImageChange}
                  hidden
                />
              </label>
            </div>

            <div>
              <h3 className='cate'>REVIEW YOUR IMAGE</h3>
              {img && <img src={img} alt="" className='w-100' />}
            </div>

            <button type="submit" onClick={CreateProduct} className="btn cart mt-5">
              Set Poster
            </button>
            {banners.length > 0 && (
              <div className="mb-3">
                <h2 className='my-5 cate'>Existing Banners</h2>
                <div className="container d-block">
                {banners.map((banner) => (
                  <div key={banner._id}>
                    <img
                      src={`data:image/jpeg;base64,${btoa(
                        new Uint8Array(banner.photo.data.data).reduce(
                          (data, byte) => data + String.fromCharCode(byte),
                          ''
                        )
                      )}`}
                      alt="Banner"
                      height="300px"
                      className="img img-responsive"
                    />
                    <button
                      type="button"
                      onClick={() => deleteBanner(banner._id)}
                      className="btn btn-danger mt-2 mb-3 d-block"
                    >
                      Delete Banner
                    </button>
                  </div>
                ))}

                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default CreatePoster;
