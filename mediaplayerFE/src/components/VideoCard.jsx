
import { addToHistory } from "../services/allApi";
import { deleteVideo } from "../services/allApi";
import { useState } from 'react';
//
import { toast } from 'react-toastify';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Card from 'react-bootstrap/Card';

                  // displayVideo = 'item' prop from view.jsx => {caption, thumbnailUrl, embededLink, id}
function VideoCard({ displayVideo, setDeleteVideoStatus }) {

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);

    const handleShow = async () => {
        setShow(true);
        const { caption, embededLink } = displayVideo;
                                   // Date & Time Formatting
        const today = new Date();                                                                console.log(today)
        
        const year = today.getFullYear();
        const month = today.getMonth() + 1 ;  // month is zero-based, so add 1 to get the correct month number
        const day = today.getDate();
        console.log(year, month, day)
        const hour = today.getHours();
        const minuntes = String(today.getMinutes()).padStart(2, '0')
        
        const timeValue = day + '-' + month + "-" + year + " " + hour + ":" + minuntes;             console.log(timeValue)
        
       
        const history = {
            caption: caption,
            embededLink: embededLink,
            timeStamp: timeValue
        }

        await addToHistory(history)
    };


    const removeVideo = async (id) => {
        const response = await deleteVideo(id);

        if (response.status === 200) {
            setDeleteVideoStatus(response)
            toast.success(`${displayVideo.caption} Deleted `)

        }

        console.log('Delete Result:', response)
    }

    const dragStarted = (e, id) => {
                                                 console.log(`video with ${id} started dragging`)
        e.dataTransfer.setData("videoId", id)
}



    return (
        <>
            <Card
                className="mb-3 shadow-sm p-1 h-90 "  // 
                bg="white" text="dark">

                <Card.Img variant="top" src={displayVideo.thumbnailUrl}
                    className="rounded"  //
                    style={{ height: '240px', objectFit: 'cover', cursor: 'pointer' }}  //

                    onClick= {handleShow}
                    
                    draggable
                    onDragStart={(e) => dragStarted(e, displayVideo.id)}
                    
                />

                <Card.Body className="px-1 pt-3 pb-0" >
                    <div className='d-flex justify-content-between align-items-center'>
                        <Card.Title> {displayVideo.caption.slice(0, 20)} </Card.Title>

                        <Button variant="danger"
                            onClick={() => removeVideo(displayVideo.id)}
                        >
                            <i className="fa-solid fa-trash"></i>
                        </Button>
                    </div>
                </Card.Body>

            </Card>

            <Modal

                show={show}            // True = Modal Open, False = Modal Close
                onHide={handleClose}
                backdrop="static"
                keyboard={false}
            >
                <Modal.Header closeButton>
                    <Modal.Title> {displayVideo.caption} </Modal.Title>
                </Modal.Header>

                <Modal.Body>
                    <iframe src={displayVideo.embededLink} width="100%" height="400px" />
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>

                </Modal.Footer>

            </Modal>
        </>
    )
}

export default VideoCard

