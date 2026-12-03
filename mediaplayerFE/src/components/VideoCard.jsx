
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';

function VideoCard({ displayVideo }) {
    return (
        <>
            <Card style={{ width: '17rem' }} bg="white" text="dark" >
                <Card.Img variant="top" src={displayVideo.thumbnailUrl} />
                <Card.Body>
                    <div className='d-flex justify-content-between'>
                        <Card.Title>{displayVideo.caption}</Card.Title>
                        <Button variant="danger"><i className="fa-solid fa-trash"></i></Button>
                    </div>

                </Card.Body>
            </Card>
        </>
    )
}

export default VideoCard
