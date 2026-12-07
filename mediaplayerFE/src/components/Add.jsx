import { uploadVideo } from "../services/allApi";
import { commonApi } from "../services/commonApi";
import { useState } from 'react';
//
import { ToastContainer, toast } from 'react-toastify';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';


function Add({ setUploadVideoStatus }) {


    const [show, setShow] = useState(false);

    const [videoDetails, setVideoDetails] = useState({
        caption: '',
        thumbnailUrl: '',
        embededLink: ''
    })

    const handleClose = () => {

        setShow(false);
        setVideoDetails({
            caption: '',
            thumbnailUrl: '',
            embededLink: ''
        })
    }

    const handleShow = () => setShow(true);

    // Link Filtering
    const setEmbebedLink = (data) => {

        const link = `https://www.youtube.com/embed/${data.slice(-11)}`
        console.log(link)
        setVideoDetails({ ...videoDetails, embededLink: link })
    }

    const handleUpload = async () => {
        const result = await uploadVideo(videoDetails);

        console.log('Video Details:', videoDetails)
        console.log('Upload Result:', result)

        if (result.status === 201) {
            setUploadVideoStatus(result)
            toast.success("Successfully Uploaded")
            handleClose();
        }
        else {
            toast.error("Something went wrong")
        }
    };


    return (
        <>
            <div className='d-flex align-items-center'>

                <button className='btn btn-upload' onClick={handleShow}

                     >
                    <h6 className='textStyle'>UPLOAD NEW VIDEO</h6>
                    <i className="fa-solid fa-cloud-arrow-up textStyle fs-5"></i>
                </button>
           
            </div>

            <Modal
                show={show}
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
                contentClassName="bg-dark text-light"
            >

                <Modal.Header closeButton>
                    <Modal.Title><i className="fa-solid fa-film text-warning me-3"></i>UPLOAD VIDEO</Modal.Title>
                </Modal.Header>

                <Modal.Body>

                    <Form className='border border-secondary p-3 rounded' >

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Control type="email" placeholder="VIDEO TITLE" autoFocus
                                onChange={(e) => setVideoDetails({ ...videoDetails, caption: e.target.value })}
                            />

                        </Form.Group>

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Control type="email" placeholder="VIDEO THUMBNAIL" 
                                onChange={(e) => setVideoDetails({ ...videoDetails, thumbnailUrl: e.target.value })}
                            />

                        </Form.Group>

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Control type="email" placeholder="VIDEO LINK"

                                onChange={(e) => {
                                    setEmbebedLink(e.target.value)
                                }}
                            />

                        </Form.Group>

                    </Form>

                </Modal.Body>

                <Modal.Footer>

                    <Button variant="secondary" onClick={handleClose}>
                        Cancel
                    </Button>

                    <Button variant="primary" onClick={handleUpload}
                        disabled={videoDetails.caption === '' || videoDetails.thumbnailUrl === '' || videoDetails.embededLink === ''}
                    >
                        Upload to Playlist
                    </Button>

                </Modal.Footer>
            </Modal>

        </>
    )
}

export default Add
