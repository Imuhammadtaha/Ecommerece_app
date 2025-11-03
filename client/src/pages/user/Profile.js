import React,{useState, useEffect} from 'react'
import Layout from '../../components/Layout/Layout'
import UserMenu from '../../components/Layout/UserMenu'
import { useAuth } from '../../context/auth'
import { toast } from 'react-toastify';
import { BsArrowRightShort } from "react-icons/bs";
import axios from 'axios';


const Profile = () => {
  // Context
  const [auth,setAuth] = useAuth();
  
  // state
  const [name, setname] = useState("");
  const [email, setemail] = useState("");
  const [phone, setphone] = useState("");
  const [password, setpassword] = useState("");
  const [address, setaddress] = useState("");


  //Get user data initially
  useEffect(() => {
    const {email, name, phone, address} = auth?.user;
    setname(name);
    setphone(phone)
    setaddress(address)
    setemail(email)

  },[auth?.user]);

    //form function
    const handleSubmit = async (e) => {
      e.preventDefault();
      
  
      try {
        const { data } = await axios.put(
          `${process.env.REACT_APP_API}/api/v1/auth/profile`,
          { name, email, password, phone, address }
        );
        if (data?.error) {
          toast.error(data?.error)
          
        }else{
          setAuth({...auth, user: data?.updatedUser});
          let ls = localStorage.getItem('auth');
          ls = JSON.parse(ls);
          ls.user = data.updatedUser;
          localStorage.setItem("auth", JSON.stringify(ls));
          toast.success("Profile Updated Successfully");
        }
      } catch (error) {
        console.error(error);
        toast.error("Internal Server Error");
      }
    };


  return (
    <Layout title={'Your Profile - MERN Ecommerece'}>
      <div className="container-fluid p-1">
        <div className="row d-flex">
            <div className="col-md-3">
                <UserMenu/>
            </div>
            <div className="col-md-9">
            <div className="register">
          <div className="container">
            <div className="container innerCon">
              <div className="row">
                
                
                <div className="col-md-6">
                  <h3 className="px-5 pt-5" style={{ overflowY: "hidden" }}>
                    Update Profile
                  </h3>
                  <form className="p-5" onSubmit={handleSubmit}>
                    <div className="mb-3">
                      <label htmlFor="name" className="form-label">
                        Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={name}
                        onChange={(e) => setname(e.target.value)}
                        className="form-control "
                        placeholder="Enter your name"
                        id="name"
                        aria-describedby=""
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label">
                        Email address
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={email}
                        onChange={(e) => setemail(e.target.value)}
                        className="form-control"
                        placeholder="Enter your email"
                        id="email"
                        aria-describedby="emailHelp"
                        disabled
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label">
                        Password
                      </label>
                      <input
                        type="password"
                        name="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setpassword(e.target.value)}
                        className="form-control"
                        id="password"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="phone" className="form-label">
                        Phone No
                      </label>
                      <input
                        placeholder="Enter your phone no"
                        type="number"
                        name="phone"
                        inputMode="numeric"
                        pattern="[0-9]"
                        value={phone}
                        onChange={(e) => setphone(e.target.value)}
                        className="form-control"
                        id="phone"
                      />
                    </div>

                    <div className="mb-3">
                      <label htmlFor="address" className="form-label">
                        Address
                      </label>
                      <input
                        placeholder="Enter your address"
                        type="text"
                        name="address"
                        value={address}
                        onChange={(e) => setaddress(e.target.value)}
                        className="form-control"
                        id="address"
                      />
                    </div>

                    {/* <div className="mb-3">
                      <label htmlFor="answer" className="form-label">
                        Question
                      </label>
                      <input
                        placeholder="Enter your Top secret"
                        type="text"
                        name="address"
                        value={answer}
                        onChange={(e) => setanswer(e.target.value)}
                        className="form-control"
                        id="answer"
                        required
                      />
                    </div> */}

                    <button
                      type="submit"
                      className="submit btn my-5"
                      style={{ alignItems: "center" }}
                    >
                      UPDATE
                      <BsArrowRightShort />
                    </button>
                  </form>
                </div>
              </div>
            </div>
          </div>
        </div>
            </div>
        </div>
      </div>
    </Layout>
  )
}

export default Profile
