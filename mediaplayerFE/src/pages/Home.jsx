
import Add from '../components/Add'
import View from '../components/View'
import Category from '../components/Category'
import { Link } from 'react-router-dom'
import { useState } from 'react';
//
import { ToastContainer } from 'react-toastify';


function Home() {
    
    const [uploadVideoStatus, setUploadVideoStatus] = useState({});
    
    return (
        <>
            {/* first section */}
            <div className='container d-flex align-items-center mt-5 justify-content-between'>
                <Add setUploadVideoStatus={setUploadVideoStatus} />

                <Link
                    to={'/watch'}
                    className='btn btn-watch-history d-inline-flex align-items-center  gap-2 px-3 py-2 fw-semibold'

                >
                    <span>Watch History</span>
                    <i className="fa-solid fa-clock"></i>
                </Link>
            </div>

            {/* second section */}
            <div className='container-fluid mt-5 w-100 mb-5'>
                <div className='row'>

                    <div className='col-md-9 textStyle'>
                        <View uploadVideoStatus={uploadVideoStatus} />
                    </div>

                    <div className='col-md-3 textStyle'>
                        <Category />
                    </div>

                </div>
            </div>

            <ToastContainer
                position="top-center"
                autoClose={3000}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="colored"
            />


        </>
    )
}

export default Home